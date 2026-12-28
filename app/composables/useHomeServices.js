// Список услуг главной: одни и те же данные нужны сетке и окну с описанием.
export function useHomeServices() {
  const { t } = useSite()
  const names = computed(() =>
    t(
      [
        'Интернет',
        'Умный дом',
        'Безопасность',
        'IP-телевидение',
        'IP-телефония',
        'Медиапортал',
        'Co-location',
        'Монтаж',
      ],
      [
        'Internet',
        'Aqlli uy',
        'Xavfsizlik',
        'IP televideniye',
        'IP telefoniya',
        'Mediaportal',
        'Co-location',
        'Montaj',
      ],
    ),
  )
  const texts = computed(() =>
    t(
      [
        'Пять безлимитных тарифов OptiPrime от 100 до 1 000 Мбит/с. Сравните дневную и вечернюю скорость и рассчитайте цену подписки.',
        'Управляйте устройствами дома со смартфона. Уточните у оператора, какие устройства совместимы и что понадобится для установки.',
        'Камеры TP-Link Tapo позволяют наблюдать за домом со смартфона. Сравните варианты с ночным видением и уведомлениями о движении.',
        'В каталоге показана часть каналов. Количество указано в выбранном тарифе. Точный список и способ просмотра уточните у оператора.',
        'Узнайте, как подключить телефон через интернет. Сообщите оператору, сколько линий нужно и какие аппараты вы используете.',
        'Видеоклуб Optimedia входит в OptiPrime. Для просмотра может потребоваться подключение к сети провайдера.',
        'Обсудите размещение серверного оборудования с отделом для бизнеса. Для расчёта подготовьте размеры, мощность и требования к каналу.',
        'Опишите задачу оператору. Укажите адрес, число комнат и места для роутера и сетевых розеток. Стоимость зависит от объёма работ.',
      ],
      [
        '100 dan 1 000 Mbit/s gacha beshta cheksiz OptiPrime tarifi. Kunduzgi va kechki tezlikni solishtiring va obuna narxini hisoblang.',
        'Uy jihozlarini smartfon orqali boshqaring. Mos qurilmalar va o‘rnatish talablarini operatordan aniqlang.',
        'TP-Link Tapo kameralari uyingizni smartfon orqali kuzatish imkonini beradi. Tungi ko‘rish va harakat xabarnomasi funksiyalarini solishtiring.',
        'Katalogda kanallarning bir qismi ko‘rsatilgan. Kanallar soni tanlangan tarifda yozilgan. To‘liq ro‘yxatni operatordan so‘rang.',
        'Internet orqali telefon ulash uchun operatorga liniyalar soni va telefoningiz modelini ayting.',
        'Optimedia videoklubi OptiPrime tarifiga kiritilgan. Tomosha qilish uchun provayder tarmog‘iga ulanish talab qilinishi mumkin.',
        'Server joylashtirish uchun biznes bo‘limiga murojaat qiling. O‘lchami, quvvati va kanal talablarini tayyorlang.',
        'Operatorga manzil, xonalar soni, router va tarmoq rozetkalari joyini ayting. Narx ish hajmiga bog‘liq.',
      ],
    ),
  )
  const icons = ['internet', 'home', 'camera', 'television', 'phone', 'media', 'rack', 'tools']
  const links = computed(() => [
    '/internet',
    '/home',
    '/article/show/51-tapo',
    '/tv',
    '/contact?service=' + encodeURIComponent(t('IP-телефония', 'IP telefoniya')) + '#inquiry',
    '/optimedia',
    '/corporate#colocation',
    '/services?group=install#service-list',
  ])
  return computed(() =>
    icons.map((icon, i) => ({ icon, link: links.value[i], name: names.value[i], text: texts.value[i] })),
  )
}
