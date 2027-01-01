<script setup>
const towers = [
  [285, 235, 174, 48],
  [195, 270, 120, 40],
  [374, 279, 150, 40],
  [272, 328, 210, 50],
  [115, 313, 69, 34],
  [460, 324, 85, 34],
  [194, 364, 98, 36],
  [359, 370, 68, 38],
]
</script>
<template>
  <svg class="office-scene" viewBox="0 0 570 460" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="front" x2="0.2" y2="1">
        <stop stop-color="#84aeff" />
        <stop offset="1" stop-color="#3e4cd3" />
      </linearGradient>
      <linearGradient id="side" x2="1" y2="1">
        <stop stop-color="#404ce2" />
        <stop offset="1" stop-color="#141462" />
      </linearGradient>
      <linearGradient id="roof">
        <stop stop-color="#effaff" />
        <stop offset="1" stop-color="#91d6ff" />
      </linearGradient>
    </defs>
    <path d="M8 291 284 153 561 291 284 429Z" fill="#657bec" opacity=".17" />
    <path
      v-for="i in 15"
      :key="i"
      :d="
        'M' +
        (8 + 17 * i) +
        ' ' +
        (291 - i * 8.5) +
        'l277 138 M' +
        (8 + 17 * i) +
        ' ' +
        (291 + i * 8.5) +
        'l277 -138'
      "
      stroke="#7b8dff"
      opacity=".45"
    />
    <g v-for="([x, y, h, r], i) in towers" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
      <path :d="'M0 0l-' + r + ' -' + r / 2 + 'v-' + h + 'l' + r + ' ' + r / 2 + 'Z'" fill="url(#front)" />
      <path :d="'M0 0l' + r + ' -' + r / 2 + 'v-' + h + 'l-' + r + ' ' + r / 2 + 'Z'" fill="url(#side)" />
      <path
        :d="'M0 -' + h + 'l-' + r + ' -' + r / 2 + ' ' + r + ' -' + r / 2 + ' ' + r + ' ' + r / 2 + 'Z'"
        fill="url(#roof)"
        stroke="white"
      />
      <path
        v-for="j in Math.floor(h / 10) - 1"
        :key="j"
        :d="
          'M-' +
          (r - 4) +
          ' -' +
          (r / 2 + j * 10) +
          'l' +
          (r - 8) +
          ' ' +
          (r / 2 - 4) +
          'm8 0l' +
          (r - 8) +
          ' -' +
          (r / 2 - 4)
        "
        stroke-dasharray="4 3"
        :stroke="j % 5 === i % 4 ? '#a7faff' : '#a0bcff'"
        :opacity="j % 5 === i % 4 ? 1 : 0.6"
        stroke-width="3"
      />
      <circle :cy="-h - r / 2" r="4" fill="#3f54e7" />
      <circle
        class="beacon"
        :cy="-h - r / 2"
        r="12"
        stroke="#4dbfff"
        stroke-width="2"
        :style="{ animationDelay: -i / 3 + 's' }"
      />
    </g>
    <path
      d="M115 227 Q154 38 272 93 Q390 23 460 222 M194 248 Q263 75 359 283"
      stroke="#538eff"
      stroke-width="2"
      stroke-dasharray="5 5"
    />
  </svg>
</template>
