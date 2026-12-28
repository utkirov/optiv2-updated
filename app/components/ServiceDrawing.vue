<script setup>
const { id } = defineProps({ id: Number })
</script>
<template>
  <svg
    aria-hidden="true"
    class="drawing"
    viewBox="0 0 440 282"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <defs>
      <linearGradient id="case" x2=".85" y2="1">
        <stop stop-color="#fff" />
        <stop offset="1" stop-color="#a0adff" />
      </linearGradient>
      <linearGradient id="glass" x2=".4" y2="1">
        <stop stop-color="#5e79ff" />
        <stop offset=".5" stop-color="#362697" />
        <stop offset="1" stop-color="#080b35" />
      </linearGradient>
      <linearGradient id="laser">
        <stop stop-color="#9f88ff" />
        <stop offset=".5" stop-color="white" />
        <stop offset="1" stop-color="#56e6ff" />
      </linearGradient>
    </defs>
    <g v-if="id <= 2" transform="rotate(-7 220 140)">
      <path d="M180 220h80l36 28H144z" fill="url(#case)" />
      <rect x="69" y="38" width="302" height="190" rx="16" fill="url(#case)" />
      <rect x="75" y="43" width="290" height="174" rx="12" fill="url(#glass)" />
      <path
        v-for="i in 10"
        :key="i"
        :d="'M75 ' + (124 + i * 7) + 'Q156 ' + (48 + i * 6) + ' 220 140T365 ' + (74 + i * 6)"
        stroke="url(#laser)"
        opacity=".48"
      />
      <circle cx="220" cy="130" r="42" fill="white" />
      <path v-if="id === 1" d="M210 111l29 19-29 19z" fill="#393ada" />
      <path v-else d="M238 129a18 18 0 1 1-7-14l5 5m0-12v12h-12" stroke="#393ada" stroke-width="5" />
    </g>
    <g v-else-if="id === 5">
      <g stroke="url(#laser)" stroke-width="5">
        <path
          v-for="i in 4"
          :key="i"
          :d="
            'M' + (220 - 32 * i) + ' ' + (155 - i * 21) + 'q' + 32 * i + ' ' + -25 * i + ' ' + 64 * i + ' 0'
          "
          :opacity="1.1 - i * 0.14"
        />
      </g>
      <path d="M112 165V70m216 95V70" stroke="url(#case)" stroke-width="10" />
      <path d="M62 189l158-50 158 50v18l-158 50-158-50Z" fill="#8194ff" />
      <path d="M62 189l158-50 158 50-158 50Z" fill="url(#case)" />
      <circle v-for="i in 4" :key="i" :cx="227 + i * 10" :cy="246 - i * 3.2" r="2.4" fill="#daffff" />
    </g>
    <g v-else-if="id >= 7 && id <= 9">
      <path d="M60 212a160 160 0 0 1 320 0" stroke="#cad1ff" opacity=".18" stroke-width="24" />
      <path
        d="M60 212a160 160 0 0 1 320 0"
        stroke="url(#laser)"
        stroke-width="20"
        :stroke-dasharray="(id - 4) * 100 + ' 510'"
      />
      <g stroke="white">
        <path
          v-for="i in 31"
          :key="i"
          :transform="'rotate(' + (i - 1) * 6 + ' 220 212)'"
          :d="i % 5 === 1 ? 'M83 212h17' : 'M83 212h6'"
        />
      </g>
      <path :transform="'rotate(' + (id - 4) * 36 + ' 220 212)'" d="M102 212L220 204v16Z" fill="white" />
      <circle cx="220" cy="212" r="14" fill="#fff" />
      <circle cx="220" cy="212" r="6" fill="#5d4ce8" />
    </g>
    <g v-else-if="id === 10">
      <path
        d="M35 218 Q200 288 210 155T410 80"
        stroke="url(#laser)"
        stroke-dasharray="6 8"
        stroke-width="4"
      />
      <g
        v-for="n in [0, 1]"
        :key="n"
        :transform="'translate(' + (34 + n * 205) + ' ' + (108 - n * 85) + ')'"
      >
        <path d="M0 58L76 16l76 42-76 42Z" fill="#7579ee" />
        <path d="M0 58v53l76 44v-55Z" fill="url(#case)" />
        <path d="M152 58v53l-76 44v-55Z" fill="#738bff" />
        <path d="M25 64V37L71 0l48 37v27L71 90Z" fill="white" />
        <path d="M61 82V51h20v32" fill="#675ddd" />
      </g>
    </g>
    <g v-else transform="rotate(-22 220 141)">
      <path
        v-if="id === 6"
        d="M35 141h72a64 64 0 1 0 126 0 64 64 0 0 0-126 0 86 86 0 0 0 172 0h122"
        stroke="url(#case)"
        stroke-width="20"
      />
      <g v-else>
        <path d="M4 141h154M304 141h138" stroke="url(#case)" stroke-width="32" />
        <rect x="93" y="108" width="107" height="66" rx="13" fill="url(#case)" />
        <path d="M200 141h75" stroke="url(#laser)" stroke-width="7" />
        <rect
          x="260"
          y="102"
          width="96"
          height="78"
          rx="14"
          fill="url(#glass)"
          stroke="#cddaff"
          stroke-width="2"
        />
        <path
          v-for="i of 5"
          :key="i"
          :d="'M' + (95 + i * 12) + ' 116v50'"
          stroke="#8992e0"
          stroke-width="4"
        />
        <rect v-if="id === 4" x="184" y="119" width="48" height="44" rx="5" fill="#37e6cf" />
        <path v-else d="M200 119h42v44h-42" stroke="white" stroke-width="6" />
      </g>
    </g>
  </svg>
</template>
