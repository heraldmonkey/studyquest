<script setup>
// Small illustration for each mini-game, used on reward cards.
defineProps({ game: String, size: { type: [Number, String], default: 150 } })
const L = '#6B4E71'
</script>
<template>
  <svg :width="size" :height="Number(size) * 0.7" viewBox="0 0 150 105" aria-hidden="true">
    <g :stroke="L" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <template v-if="game === 'label-peeler'">
        <rect x="38" y="14" width="64" height="16" rx="6" fill="#F7A8BE" />
        <path d="M34 34q0-4 4-4h64q4 0 4 4v56q0 10-10 10H44q-10 0-10-10z" fill="#EEF4FA" opacity=".95" />
        <rect x="44" y="46" width="50" height="34" rx="8" fill="#FFE3EE" />
        <path d="M72 46h22v34H78q-10-12-6-34z" fill="#F4D3E0" />
        <circle cx="60" cy="63" r="7" fill="#F48FA9" stroke-width="2.5" />
        <path d="M60 56l-2-4 M60 56l3-3" stroke="#6FBF73" stroke-width="2.5" />
        <path d="M90 66q16-4 22 6q4 8-4 14l-14-4z" fill="#FFE1D0" />
        <path d="M118 30l6-6 M122 40l9-2 M114 22l2-8" stroke="#FFC94D" stroke-width="4" />
      </template>
      <template v-else-if="game === 'window-wipe'">
        <rect x="30" y="10" width="90" height="84" rx="8" fill="#F3E3D6" />
        <rect x="38" y="18" width="74" height="68" rx="4" fill="#BFE6F7" />
        <circle cx="94" cy="34" r="8" fill="#FFD66B" stroke-width="2.5" />
        <path d="M38 72q18-14 36-2t38-6v22H38z" fill="#A8E3B8" stroke-width="2.5" />
        <path d="M38 18h40l-24 40H38z" fill="#CDBFB6" opacity=".75" stroke="none" />
        <rect x="58" y="44" width="40" height="8" rx="3" fill="#A98BE0" transform="rotate(-25 78 48)" />
        <path d="M84 52l14 22" stroke-width="5" transform="rotate(-25 78 48)" />
      </template>
      <template v-else-if="game === 'coin-restore'">
        <circle cx="75" cy="54" r="38" fill="#F6C343" />
        <circle cx="75" cy="54" r="28" fill="#FBD565" stroke="#D99A1E" stroke-width="2.5" />
        <path d="M37 54a38 38 0 0 1 38-38v76a38 38 0 0 1-38-38z" fill="#7E8B5E" opacity=".75" stroke="none" />
        <path d="M75 38l5 10 11 1.5-8 7.7 2 11-10-5.3-10 5.3 2-11-8-7.7 11-1.5z" fill="#FFF3C4" stroke-width="2" />
        <path d="M118 22l3 6 6 2-6 2-3 6-3-6-6-2 6-2z M24 80l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFD66B" stroke-width="2" />
      </template>
      <template v-else-if="game === 'bubble-math'">
        <circle cx="45" cy="56" r="24" fill="#DFF3FF" /><circle cx="100" cy="40" r="22" fill="#FFE3EE" /><circle cx="104" cy="84" r="16" fill="#E9DEFC" />
        <text x="45" y="64" text-anchor="middle" font-family="Fredoka" font-size="22" :fill="L" stroke="none">7</text>
        <text x="100" y="48" text-anchor="middle" font-family="Fredoka" font-size="20" :fill="L" stroke="none">3+4</text>
        <path d="M36 44q4-6 10-6" stroke="#fff" stroke-width="4" />
      </template>
      <template v-else>
        <rect x="24" y="22" width="30" height="40" rx="6" fill="#F7A8BE" transform="rotate(-10 39 42)" />
        <rect x="60" y="18" width="30" height="40" rx="6" fill="#fff" />
        <rect x="96" y="22" width="30" height="40" rx="6" fill="#A88EDB" transform="rotate(10 111 42)" />
        <text x="75" y="46" text-anchor="middle" font-size="20" stroke="none">🍓</text>
        <path d="M40 80h70" stroke="#F7C6D6" stroke-width="6" />
      </template>
    </g>
  </svg>
</template>
