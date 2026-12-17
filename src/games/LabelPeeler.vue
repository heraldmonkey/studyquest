<script setup>
// ASMR mini-game: drag to peel 3 labels off a candy jar.
import { ref, computed, onMounted } from 'vue'
import { sfx, buzz } from '../sound'

const emit = defineEmits(['progress', 'done'])
const ROUNDS = 3
const DESIGNS = [
  { bg: '#FFF4F7', ring: '#C8B2F5', emoji: '🍓', word: 'Study', candy: ['#FFD3E0', '#FFE9A8', '#FFF6EC'] },
  { bg: '#FFFBEA', ring: '#F6C343', emoji: '🍋', word: 'Focus', candy: ['#FFF1A8', '#FFFFFF', '#FFE3B8'] },
  { bg: '#F2FBF6', ring: '#8EE3C2', emoji: '🍐', word: 'Calm', candy: ['#CDEFE0', '#EAF8D8', '#FFFFFF'] },
  { bg: '#F6F0FF', ring: '#F59AB5', emoji: '🫐', word: 'Dream', candy: ['#E1D6FA', '#C9D7FF', '#FFE3EE'] },
  { bg: '#FFF3EC', ring: '#FFB38A', emoji: '🍑', word: 'Peachy', candy: ['#FFD9C2', '#FFE9A8', '#FFF6EC'] }
]
const order = [...DESIGNS].sort(() => Math.random() - 0.5).slice(0, ROUNDS)

const round = ref(0)
const p = ref(0.07) // peel amount 0..1 (starts with a lifted corner)
const flying = ref(false)
const labelEl = ref(null)
const design = computed(() => order[round.value])
const hint = ref(true)

const stars = Array.from({ length: 16 }, (_, i) => ({
  x: 60 + ((i * 53) % 210), y: 250 + ((i * 37) % 120) - (i % 3) * 20, r: (i * 29) % 360, s: 0.8 + (i % 4) * 0.12, c: i % 3
}))

let dragging = false, lastX = 0, lastSound = 0
function down(e) {
  if (flying.value) return
  dragging = true; lastX = e.clientX; hint.value = false
  e.currentTarget.setPointerCapture?.(e.pointerId)
}
function move(e) {
  if (!dragging || flying.value) return
  const W = labelEl.value.offsetWidth
  const dx = e.clientX - lastX
  lastX = e.clientX
  if (dx < 0) {
    const inc = (-dx / W) * 0.95
    p.value = Math.min(1, p.value + inc)
    const now = performance.now()
    if (now - lastSound > 28) { sfx.texture('peel', Math.min(1, inc * 25)); lastSound = now; if (Math.random() < 0.25) buzz(4) }
    emit('progress', ((round.value + p.value) / ROUNDS) * 100)
    if (p.value >= 1) finishLabel()
  }
}
function up() { dragging = false }

function finishLabel() {
  dragging = false
  flying.value = true
  sfx.pop(); buzz(20)
  setTimeout(() => {
    if (round.value + 1 >= ROUNDS) { emit('progress', 100); emit('done'); return }
    round.value++; p.value = 0.07; flying.value = false
  }, 900)
}

onMounted(() => emit('progress', 0))

// Folded-back flap: width grows with peel, capped
const flapStyle = computed(() => {
  // the lifted part curls up at the peel edge, so the rest of the label stays visible
  const fw = Math.min(p.value, 0.2) * 100
  const fold = (1 - p.value) * 100
  return { left: `${fold - 1}%`, width: `${fw}%` }
})
</script>

<template>
  <div class="peel-game">
    <div class="jar-wrap mx-auto">
      <svg viewBox="0 0 340 420" class="jar" aria-hidden="true">
        <defs>
          <linearGradient id="lid" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFB7CB" /><stop offset="1" stop-color="#F592AE" /></linearGradient>
          <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stop-color="#EAF3FB" stop-opacity=".85" /><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".4" /><stop offset="1" stop-color="#E2EDF7" stop-opacity=".85" /></linearGradient>
        </defs>
        <ellipse cx="170" cy="404" rx="140" ry="12" fill="#E8B9C6" opacity=".45" />
        <path d="M42 140 q0-44 44-44 h168 q44 0 44 44 v210 q0 46-46 46 H88 q-46 0-46-46z" fill="url(#glass)" stroke="#C9D6E6" stroke-width="4" />
        <g v-for="(s, i) in stars" :key="i" :transform="`translate(${s.x} ${s.y}) rotate(${s.r}) scale(${s.s})`">
          <path d="M0 -20 L6 -7 L20 -6 L9 3 L13 18 L0 10 L-13 18 L-9 3 L-20 -6 L-6 -7 Z" :fill="design.candy[s.c]" stroke="#E9C9B8" stroke-width="2" stroke-linejoin="round" />
        </g>
        <path d="M66 150 q-4 90 6 190" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7" fill="none" />
        <path d="M86 150 q-2 30 0 50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" fill="none" />
        <rect x="88" y="74" width="164" height="26" rx="8" fill="#F3F8FC" stroke="#C9D6E6" stroke-width="4" />
        <rect x="70" y="22" width="200" height="60" rx="20" fill="url(#lid)" stroke="#E07A98" stroke-width="4" />
        <rect x="90" y="32" width="120" height="10" rx="5" fill="#fff" opacity=".45" />
      </svg>

      <!-- label area -->
      <div ref="labelEl" class="label-zone" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
        <div class="residue" :style="{ clipPath: `inset(0 0 0 ${(1 - p) * 100}%)` }" />
        <div v-if="!flying" class="label-front" :style="{ background: design.bg, borderColor: design.ring, clipPath: `inset(-2px ${p * 100}% -2px -2px)` }">
          <div class="label-inner" :style="{ borderColor: design.ring }">
            <span class="emoji">{{ design.emoji }}</span>
            <span class="word font-display">{{ design.word }}</span>
            <svg width="70" height="12" viewBox="0 0 70 12"><path d="M3 7 q8 -8 16 0 t16 0 t16 0 t16 0" fill="none" :stroke="design.ring" stroke-width="4" stroke-linecap="round" /></svg>
          </div>
        </div>
        <div v-if="!flying" class="flap" :style="flapStyle" />
        <div v-if="flying" class="flyaway" :style="{ background: design.bg, borderColor: design.ring }"><span class="emoji">{{ design.emoji }}</span></div>
        <div v-if="hint && round === 0" class="hint">👈 drag to peel</div>
      </div>
    </div>
    <div class="text-center text-muted-sq mt-2">Label {{ round + 1 }} of {{ ROUNDS }} · Relax and peel slowly ♡</div>
  </div>
</template>

<style scoped>
.peel-game {
  height: 100%;
  padding: 8px 0 24px;
  background:
    linear-gradient(transparent 62%, rgba(255,255,255,0) 62%),
    repeating-linear-gradient(0deg, rgba(245,154,181,.12) 0 18px, transparent 18px 36px),
    repeating-linear-gradient(90deg, rgba(245,154,181,.12) 0 18px, transparent 18px 36px);
  background-color: #FFF4F4;
  border-radius: 28px 28px 0 0;
}
.jar-wrap { position: relative; width: min(86vw, 340px); aspect-ratio: 340 / 420; }
.jar { width: 100%; height: 100%; display: block; }
.label-zone { position: absolute; left: 17%; top: 40%; width: 66%; height: 36%; touch-action: none; cursor: grab; }
.label-zone:active { cursor: grabbing; }
.residue { position: absolute; inset: 0; border-radius: 26px; background: repeating-linear-gradient(115deg, rgba(255,255,255,.55) 0 3px, rgba(255,255,255,.25) 3px 7px); }
.label-front { position: absolute; inset: 0; border-radius: 26px; border: 4px solid; box-shadow: 0 3px 0 rgba(0,0,0,.04); }
.label-inner { position: absolute; inset: 8px; border: 2.5px dashed; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.emoji { font-size: 42px; line-height: 1; }
.word { font-size: 30px; font-weight: 600; color: #8A6A93; line-height: 1.1; }
.flap {
  position: absolute; top: -3%; height: 106%;
  border-radius: 6px 40px 40px 6px;
  background: linear-gradient(90deg, #DDD3CB 0%, #F7F1EC 25%, #FFFDFB 60%, #E9E1DA 100%);
  box-shadow: 8px 8px 16px rgba(110, 70, 90, .22);
  transform: rotate(1.5deg);
  pointer-events: none;
}
.flyaway { position: absolute; inset: 0; border: 4px solid; border-radius: 26px; display: flex; align-items: center; justify-content: center; animation: fly .85s ease-in forwards; }
@keyframes fly { to { transform: translate(-140%, -60%) rotate(-35deg) scale(.6); opacity: 0; } }
.hint { position: absolute; right: -6px; bottom: -34px; background: #fff; border-radius: 99px; padding: 4px 12px; font-weight: 800; font-size: 14px; color: var(--sq-ink); box-shadow: var(--sq-shadow); animation: bob 1.6s ease-in-out infinite; pointer-events: none; }
</style>
