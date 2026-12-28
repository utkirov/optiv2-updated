// Ограничение частоты заявок. Счётчики хранятся в памяти процесса: при нескольких
// экземплярах сервера дополнительно настройте лимит на прокси или в Vercel Firewall.
const WINDOW = 10 * 60_000
const PER_CLIENT = 10
const TOTAL_PER_MINUTE = 90
const MAX_CLIENTS = 10_000
const clients = new Map()
let recent = []

const isPrivate = (ip) =>
  /^(::1$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|f[cd]|fe80:)/i.test(ip.replace(/^::ffff:/i, ''))

export function clientAddress(event) {
  const socket = event.node.req.socket?.remoteAddress || ''
  // X-Forwarded-For принимаем только от своего прокси, иначе адрес легко подделать.
  if (process.env.VERCEL !== '1' && socket && !isPrivate(socket)) return socket
  const chain = (getHeader(event, 'x-forwarded-for') || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
  // Последний адрес в цепочке дописывает ближайший к серверу прокси.
  return chain.at(-1) || ''
}

function reject(event, seconds) {
  setResponseHeader(event, 'Retry-After', Math.max(1, Math.ceil(seconds)))
  throw createError({ statusCode: 429, statusMessage: 'Too many requests' })
}

export function limitRequests(event) {
  const now = Date.now()
  recent = recent.filter((time) => now - time < 60_000)
  if (recent.length >= TOTAL_PER_MINUTE) reject(event, 60 - (now - recent[0]) / 1000)
  const address = clientAddress(event)
  if (address) {
    const hits = (clients.get(address) || []).filter((time) => now - time < WINDOW)
    if (hits.length >= PER_CLIENT) reject(event, (WINDOW - (now - hits[0])) / 1000)
    hits.push(now)
    clients.delete(address)
    if (clients.size >= MAX_CLIENTS) clients.delete(clients.keys().next().value)
    clients.set(address, hits)
  }
  recent.push(now)
}

const startsWith = (bytes, ...signature) => signature.every((value, i) => bytes[i] === value)
export async function matchesFileType(file) {
  const bytes = new Uint8Array(await file.slice(0, 1024).arrayBuffer())
  const extension = file.name.split('.').pop().toLowerCase()
  if (extension === 'pdf') return Buffer.from(bytes).includes('%PDF-')
  if (extension === 'png') return startsWith(bytes, 0x89, 0x50, 0x4e, 0x47)
  if (/^jpe?g$/.test(extension)) return startsWith(bytes, 0xff, 0xd8, 0xff)
  if (extension === 'docx') return startsWith(bytes, 0x50, 0x4b)
  if (extension === 'doc')
    return startsWith(bytes, 0xd0, 0xcf, 0x11, 0xe0) || Buffer.from(bytes.slice(0, 5)).toString() === '{\\rtf'
  if (extension === 'webp')
    return (
      Buffer.from(bytes.slice(0, 4)).toString() === 'RIFF' &&
      Buffer.from(bytes.slice(8, 12)).toString() === 'WEBP'
    )
  return false
}
