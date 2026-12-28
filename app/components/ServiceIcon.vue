<script setup>
const props = defineProps({ name: { type: [String, Number], required: true } })
const stage = computed(() => Number(props.name) - 7)
</script>

<template>
  <svg
    class="service-icon"
    viewBox="0 0 64 64"
    width="64"
    height="64"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g v-if="name === 'internet'">
      <circle cx="32" cy="32" r="22" class="tint" />
      <path
        d="M32 10C19 20 19 44 32 54C45 44 45 20 32 10M14 21Q30 27 49 21M16 46Q29 40 48 45"
        class="link-line"
      />
      <path d="M10 32C-6 48 16 47 36 37S68 14 49 18" />
      <circle cx="48" cy="30" r="4.7" class="signal" />
    </g>
    <g v-else-if="name === 'home'">
      <path class="tint" d="M12 27V50Q12 55 17 55H47Q52 55 52 50V27" />
      <path d="M6 32 29 11Q32 8 35 11L58 32" />
      <path class="link-line" d="M21 33Q32 23 43 33M26 39Q32 34 38 39" />
      <circle class="signal" cx="32" cy="45" r="3.4" />
    </g>
    <g v-else-if="name === 'camera'">
      <path d="M12 38V55M12 48H23Q27 48 29 44L32 38" />
      <g transform="rotate(21 31 27)">
        <path d="M46 23H55V33Q55 36 52 36H46Z" class="link-line tint" />
        <path d="M10 15H56L50 23H46V35Q46 39 42 39H17Q12 39 12 34V23H8L10 15Z" class="tint" />
        <path class="link-line" d="M12 23H45" />
        <circle class="signal" cx="22" cy="31" r="3.2" />
      </g>
    </g>
    <g v-else-if="name === 'television' || name === 1 || name === 2">
      <rect class="tint" x="6" y="12" width="52" height="36" rx="5" />
      <path d="M23 55H41M32 48V55" />
      <path v-if="name === 'television'" class="link-line" d="M22 23Q15 30 22 37M42 23Q49 30 42 37" />
      <path v-else-if="name === 1" class="link-line" d="M32 21V39M23 30H41" />
      <path v-else class="link-line" d="M41 28A10 10 0 1 0 41 34M41 21V28H34" />
      <path v-if="name === 'television'" class="signal" d="M29 24 38 30 29 36Z" />
      <circle v-else class="signal" cx="50" cy="41" r="2.3" />
    </g>
    <g v-else-if="name === 'phone'">
      <path
        class="tint"
        d="M12 12 18 9Q21 8 23 12L28 23Q29 25 26 28L22 31Q26 40 35 43L39 38Q41 36 44 37L54 42Q58 44 55 49L52 54Q49 58 41 56C26 52 12 38 8 23Q6 16 12 12Z"
      />
      <path class="link-line" d="M36 10Q53 12 55 29M36 18Q45 19 47 29" />
      <circle class="signal" cx="37" cy="28" r="3.3" />
    </g>
    <g v-else-if="name === 'media'">
      <path class="link-line" d="M12 16H52M19 9H45" />
      <rect class="tint" x="6" y="23" width="52" height="32" rx="6" />
      <path class="signal" d="M27 31 40 39 27 47Z" />
    </g>
    <g v-else-if="name === 'rack'">
      <g v-for="y in [11, 35]" :key="y" :transform="'translate(0 ' + y + ')'">
        <rect class="tint" x="8" y="0" width="48" height="18" rx="4" />
        <path class="link-line" d="M17 7V11M23 7V11M29 7V11" />
        <circle cx="47" cy="9" r="2.9" :class="y === 11 ? 'signal' : 'led'" />
      </g>
    </g>
    <g v-else-if="name === 'tools'">
      <path
        class="tint"
        d="M11 45 30 26A14 14 0 0 1 47 9L37 19 45 27 55 17A14 14 0 0 1 38 34L19 53A5.7 5.7 0 0 1 11 45Z"
      />
      <path
        class="link-line"
        d="M21 16 12 10 8 14 14 23 18 23 22 27M38 44 45 37 55 47Q58 50 54 54T47 54Z"
      />
      <circle class="signal" cx="15.5" cy="48.5" r="2.2" />
    </g>
    <g v-else-if="name === 3">
      <path class="link-line" d="M19 36V43C19 58 45 58 45 43V22" />
      <path class="tint" d="M8 11H30V28L25 32V36H13V32L8 28ZM35 12H55V20H35Z" />
      <path class="link-line" d="M14 16V21M19 16V21M24 16V21" />
      <path d="M40 20V26H50V20" />
      <circle class="signal" cx="45" cy="39" r="3.5" />
    </g>
    <g v-else-if="name === 4" transform="rotate(45 32 32)">
      <path d="M28 12V5H36V12M32 48V60" />
      <path class="tint" d="M23 12H41V25H44V38H39L37 49H27L25 38H20V25H23Z" />
      <path class="link-line" d="M23 25H41M25 38H39M28 43H36" />
      <path class="signal" d="M28 30H36V33H28Z" />
    </g>
    <g v-else-if="name === 5">
      <path d="M12 36 8 14M52 36 56 14" />
      <rect class="tint" x="6" y="36" width="52" height="16" rx="5" />
      <path class="link-line" d="M19 17Q32 5 45 17M25 23Q32 17 39 23M29 44H49" />
      <circle class="led" cx="32" cy="29" r="2.6" />
      <circle class="signal" cx="15" cy="44" r="2.9" />
    </g>
    <g v-else-if="name === 6">
      <circle class="tint" cx="26" cy="30" r="19" />
      <circle class="link-line" cx="26" cy="30" r="12" />
      <circle cx="26" cy="30" r="5" />
      <path d="M26 49H50Q56 49 56 43V32" />
      <path class="link-line" d="M52 24H60V33H52Z" />
      <path class="signal" d="M55 17H57V21H55Z" />
    </g>
    <g v-else-if="stage >= 0 && stage <= 2">
      <path d="M9 46A25 25 0 1 1 55 46" class="tint" />
      <path
        d="M9 46A25 25 0 1 1 55 46"
        class="link-line"
        pathLength="100"
        :stroke-dasharray="(stage + 1) * 33.33 + ' 101'"
        stroke-width="4"
      />
      <path d="M15 31 18 32M22 21 24 24M32 18V21M42 21 40 24M49 31 46 32" />
      <path
        d="M32 38V25"
        :transform="'rotate(' + (stage - 1) * 57 + ' 32 38)'"
        stroke="var(--accent)"
        stroke-width="3.5"
      />
      <circle cx="32" cy="38" r="4" class="signal" />
      <path
        v-for="j in 3"
        :key="j"
        :d="'M' + (j * 11 + 7) + ' 51h6'"
        :class="j <= stage + 1 ? 'link-line' : ''"
        :opacity="j <= stage + 1 ? 1 : 0.25"
        stroke-width="4"
      />
    </g>
    <g v-else-if="name === 10">
      <path d="M8 23 27 13 46 23V45L27 55 8 45Z" class="tint" />
      <path d="M8 23 27 33 46 23M27 33V55" />
      <path class="link-line" d="M17 18 36 28V36" />
      <path d="M41 10H57L51 4M57 10 51 16" stroke="var(--accent)" stroke-width="3.4" />
    </g>
    <g v-else>
      <circle cx="32" cy="32" r="22" class="tint" />
      <path class="link-line" d="M21 32H43M32 21V43" />
    </g>
  </svg>
</template>

<style scoped>
svg.service-icon {
  display: block;
  width: var(--icon-size, 64px);
  height: var(--icon-size, 64px);
  color: var(--ink);
  stroke-width: 2.7;
  flex: none;
}
.tint {
  fill: var(--blue);
  fill-opacity: 0.105;
}
.link-line {
  stroke: var(--blue);
}
.led {
  fill: var(--blue);
  stroke: none;
}
.signal {
  stroke: var(--accent);
  fill: var(--accent);
  stroke-width: 1.3;
}
</style>
