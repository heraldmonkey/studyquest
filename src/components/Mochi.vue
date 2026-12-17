<script setup>
// Mochi the cat. mood: happy | read | study | cheer | peek
defineProps({ mood: { type: String, default: 'happy' }, size: { type: [Number, String], default: 160 } })
const L = '#6B4E71' // outline
const C = '#FFF8F2' // fur
const P = '#F9B6C6' // pink
</script>

<template>
  <svg :width="size" :height="mood === 'peek' ? Number(size) * 0.78 : size" :viewBox="mood === 'peek' ? '0 20 220 172' : '0 0 220 220'" class="mochi" aria-label="Mochi the cat" role="img">
    <g :stroke="L" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      <!-- tail -->
      <template v-if="mood !== 'peek'">
        <path d="M156 186 q44 -2 36 -44 q-4 -14 -16 -6" fill="none" :stroke="L" stroke-width="19" />
        <path d="M156 186 q44 -2 36 -44 q-4 -14 -16 -6" fill="none" :stroke="C" stroke-width="10" />
      </template>
      <!-- ears -->
      <path d="M50 80 L58 28 L98 56 Z" :fill="C" />
      <path d="M170 80 L162 28 L122 56 Z" :fill="C" />
      <!-- raised arms (cheer) -->
      <template v-if="mood === 'cheer'">
        <ellipse cx="44" cy="134" rx="15" ry="22" transform="rotate(-35 44 134)" :fill="C" />
        <ellipse cx="176" cy="134" rx="15" ry="22" transform="rotate(35 176 134)" :fill="C" />
      </template>
      <!-- body -->
      <ellipse v-if="mood !== 'peek'" cx="110" cy="162" rx="60" ry="46" :fill="C" />
      <ellipse v-if="mood !== 'peek'" cx="88" cy="204" rx="16" ry="9" :fill="C" />
      <ellipse v-if="mood !== 'peek'" cx="132" cy="204" rx="16" ry="9" :fill="C" />
      <!-- head -->
      <ellipse cx="110" cy="102" rx="72" ry="57" :fill="C" />
    </g>
    <!-- inner ears -->
    <path d="M62 68 L65 42 L86 56 Z" :fill="P" />
    <path d="M158 68 L155 42 L134 56 Z" :fill="P" />
    <!-- face -->
    <g fill="none" :stroke="L" stroke-width="5" stroke-linecap="round">
      <path d="M74 102 q11 -13 22 0" />
      <path d="M124 102 q11 -13 22 0" />
    </g>
    <ellipse cx="70" cy="118" rx="11" ry="7" :fill="P" opacity=".85" />
    <ellipse cx="150" cy="118" rx="11" ry="7" :fill="P" opacity=".85" />
    <path d="M100 115 q10 16 20 0 z" fill="#E86A8A" :stroke="L" stroke-width="4" stroke-linejoin="round" />

    <!-- glasses (study) -->
    <g v-if="mood === 'study'" fill="none" :stroke="L" stroke-width="4">
      <circle cx="85" cy="99" r="18" /><circle cx="135" cy="99" r="18" /><path d="M103 97 q7 -5 14 0" />
    </g>

    <!-- book (read) -->
    <g v-if="mood === 'read'" :stroke="L" stroke-width="5" stroke-linejoin="round">
      <path d="M66 140 L108 148 L108 198 L66 190 Z" fill="#F7A8BE" />
      <path d="M154 140 L112 148 L112 198 L154 190 Z" fill="#F7A8BE" />
      <path d="M128 162 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 z" fill="#FFD66B" stroke-width="2.5" />
      <ellipse cx="62" cy="168" rx="13" ry="12" :fill="C" />
      <ellipse cx="158" cy="168" rx="13" ry="12" :fill="C" />
    </g>

    <!-- open book + pencil (study) -->
    <g v-if="mood === 'study'" :stroke="L" stroke-width="5" stroke-linejoin="round">
      <path d="M58 178 q26 -12 52 0 q26 -12 52 0 l0 22 q-26 -10 -52 0 q-26 -10 -52 0 z" fill="#fff" />
      <path d="M110 178 v22" />
      <rect x="140" y="140" width="10" height="44" rx="3" transform="rotate(28 145 162)" fill="#FFD66B" />
      <ellipse cx="80" cy="172" rx="13" ry="10" :fill="C" />
      <ellipse cx="146" cy="168" rx="13" ry="10" :fill="C" />
    </g>

    <!-- medal (cheer) -->
    <g v-if="mood === 'cheer'" :stroke="L" stroke-width="4" stroke-linejoin="round">
      <path d="M78 140 L110 172 L142 140" fill="none" stroke="#F39AB4" stroke-width="10" />
      <circle cx="110" cy="176" r="17" fill="#F6C343" />
      <path d="M110 166 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#FFE49A" stroke-width="2" />
    </g>

    <!-- paws (happy / peek) -->
    <g v-if="mood === 'happy'" :stroke="L" stroke-width="5">
      <ellipse cx="88" cy="168" rx="13" ry="11" :fill="C" />
      <ellipse cx="132" cy="168" rx="13" ry="11" :fill="C" />
    </g>
    <g v-if="mood === 'peek'" :stroke="L" stroke-width="5">
      <ellipse cx="74" cy="164" rx="18" ry="13" :fill="C" />
      <ellipse cx="146" cy="164" rx="18" ry="13" :fill="C" />
    </g>
  </svg>
</template>

<style scoped>
.mochi { display: block; overflow: visible; }
</style>
