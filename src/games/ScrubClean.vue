<script setup>
// ASMR mini-game: rub away dirt drawn on a canvas. Used by Window Wipe and Coin Restore.
import { ref, onMounted, onUnmounted } from 'vue'
import { sfx, buzz } from '../sound'

const props = defineProps({ variant: { type: String, default: 'window' } })
const emit = defineEmits(['progress', 'done'])

const cfg = props.variant === 'coin'
  ? { brush: 0.085, strength: 0.16, finish: 0.94 }
  : { brush: 0.12, strength: 0.5, finish: 0.93 }

const wrap = ref(null)
const canvas = ref(null)
const cleaned = ref(false)
let ctx, W, H, dpr, initial = 0, last = null, lastSound = 0, lastCheck = 0

function rnd(a, b) { return a + Math.random() * (b - a) }

function paintDirt() {
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, W, H)
  ctx.save()
  if (props.variant === 'coin') {
    ctx.beginPath(); ctx.arc(W / 2, H / 2, W * 0.44, 0, Math.PI * 2); ctx.clip()
    ctx.fillStyle = 'rgba(96, 104, 70, 0.96)'
    ctx.fillRect(0, 0, W, H)
    for (let i = 0; i < 160; i++) {
      const x = rnd(0, W), y = rnd(0, H), r = rnd(W * 0.02, W * 0.12)
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const col = Math.random() < 0.5 ? '70, 82, 52' : '128, 112, 70'
      g.addColorStop(0, `rgba(${col}, ${rnd(0.3, 0.7)})`); g.addColorStop(1, `rgba(${col}, 0)`)
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    for (let i = 0; i < 40; i++) { // verdigris spots
      ctx.fillStyle = `rgba(110, 170, 140, ${rnd(0.2, 0.5)})`
      ctx.beginPath(); ctx.arc(rnd(0, W), rnd(0, H), rnd(2, 6) * dpr, 0, Math.PI * 2); ctx.fill()
    }
  } else {
    ctx.fillStyle = 'rgba(206, 196, 186, 0.93)'
    ctx.fillRect(0, 0, W, H)
    for (let i = 0; i < 120; i++) {
      const x = rnd(0, W), y = rnd(0, H), r = rnd(W * 0.03, W * 0.16)
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const col = Math.random() < 0.6 ? '160, 140, 120' : '235, 228, 220'
      g.addColorStop(0, `rgba(${col}, ${rnd(0.25, 0.6)})`); g.addColorStop(1, `rgba(${col}, 0)`)
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    ctx.strokeStyle = 'rgba(150, 130, 112, 0.35)'; ctx.lineCap = 'round'
    for (let i = 0; i < 14; i++) { // drips
      const x = rnd(0, W), y = rnd(0, H * 0.6)
      ctx.lineWidth = rnd(2, 5) * dpr
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rnd(-6, 6), y + rnd(H * 0.1, H * 0.35)); ctx.stroke()
    }
  }
  ctx.restore()
  initial = alphaSum()
}

function alphaSum() {
  const d = ctx.getImageData(0, 0, W, H).data
  let s = 0
  for (let i = 3; i < d.length; i += 4 * 7) s += d[i]
  return s
}

function stamp(x, y) {
  const r = W * cfg.brush
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(0,0,0,${cfg.strength})`)
  g.addColorStop(0.7, `rgba(0,0,0,${cfg.strength * 0.6})`)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
}

function pos(e) {
  const b = canvas.value.getBoundingClientRect()
  return { x: (e.clientX - b.left) * dpr, y: (e.clientY - b.top) * dpr }
}

function down(e) { if (cleaned.value) return; canvas.value.setPointerCapture?.(e.pointerId); last = pos(e); scrub(last) }
function move(e) {
  if (!last || cleaned.value) return
  const p = pos(e)
  const dist = Math.hypot(p.x - last.x, p.y - last.y)
  const step = W * cfg.brush * 0.3
  for (let t = step; t < dist; t += step) scrub({ x: last.x + ((p.x - last.x) * t) / dist, y: last.y + ((p.y - last.y) * t) / dist }, true)
  scrub(p)
  const now = performance.now()
  if (now - lastSound > 55 && dist > 2) { sfx.texture('scrub', Math.min(1, dist / (30 * dpr))); lastSound = now; if (Math.random() < 0.2) buzz(5) }
  last = p
  if (now - lastCheck > 200) { lastCheck = now; check() }
}
function up() { last = null; check() }

function scrub(p) {
  ctx.globalCompositeOperation = 'destination-out'
  stamp(p.x, p.y)
}

function check() {
  if (cleaned.value || !initial) return
  const frac = 1 - alphaSum() / initial
  emit('progress', Math.min(100, (frac / cfg.finish) * 100))
  if (frac >= cfg.finish) {
    cleaned.value = true
    emit('progress', 100)
    sfx.sparkle(); buzz(25)
    setTimeout(() => emit('done'), 1400)
  }
}

function setup() {
  dpr = Math.min(2, window.devicePixelRatio || 1)
  const b = wrap.value.getBoundingClientRect()
  W = canvas.value.width = Math.round(b.width * dpr)
  H = canvas.value.height = Math.round(b.height * dpr)
  ctx = canvas.value.getContext('2d', { willReadFrequently: true })
  paintDirt()
  emit('progress', 0)
}

onMounted(() => requestAnimationFrame(setup))
onUnmounted(() => { ctx = null })
</script>

<template>
  <div class="scrub-game" :class="variant">
    <div class="frame mx-auto">
      <div ref="wrap" class="surface">
        <!-- the clean picture underneath -->
        <svg v-if="variant === 'window'" class="scene" viewBox="0 0 300 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="300" height="340" fill="#BFE6F7" />
          <circle cx="225" cy="80" r="34" fill="#FFD66B" /><circle cx="225" cy="80" r="48" fill="#FFD66B" opacity=".25" />
          <g fill="#fff"><ellipse cx="80" cy="90" rx="40" ry="16" /><ellipse cx="105" cy="78" rx="26" ry="16" /><ellipse cx="200" cy="150" rx="30" ry="11" /></g>
          <path d="M0 250 q70 -60 150 -20 t150 -10 V340 H0z" fill="#A8E3B8" />
          <path d="M0 290 q90 -40 170 -6 t130 -4 V340 H0z" fill="#8ED6A4" />
          <g><rect x="196" y="214" width="8" height="40" fill="#B98A6B" /><circle cx="200" cy="204" r="24" fill="#7CCB94" /></g>
          <g font-size="18"><text x="40" y="310">🌷</text><text x="90" y="320">🌼</text><text x="250" y="312">🌷</text></g>
        </svg>
        <svg v-else class="scene" viewBox="0 0 300 300" aria-hidden="true">
          <defs><radialGradient id="shine" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF1B3" /><stop offset=".5" stop-color="#F6C343" /><stop offset="1" stop-color="#D99A1E" /></radialGradient></defs>
          <circle cx="150" cy="150" r="132" fill="url(#shine)" stroke="#C98A16" stroke-width="6" />
          <circle cx="150" cy="150" r="104" fill="none" stroke="#E6AE2E" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round" />
          <g stroke="#B8800F" stroke-width="6" stroke-linejoin="round" fill="#FBD565">
            <path d="M104 124 L110 84 L138 104 Z" /><path d="M196 124 L190 84 L162 104 Z" />
            <ellipse cx="150" cy="150" rx="58" ry="48" />
          </g>
          <g fill="none" stroke="#B8800F" stroke-width="6" stroke-linecap="round"><path d="M122 150 q8 -10 16 0" /><path d="M162 150 q8 -10 16 0" /></g>
          <path d="M142 164 q8 12 16 0" fill="none" stroke="#B8800F" stroke-width="5" stroke-linecap="round" />
          <text x="150" y="246" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="#B8800F">MOCHI · 1</text>
          <ellipse cx="105" cy="80" rx="34" ry="14" fill="#fff" opacity=".35" transform="rotate(-30 105 80)" />
        </svg>
        <canvas ref="canvas" class="dirt" :class="{ gone: cleaned }" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" />
        <template v-if="cleaned">
          <span class="spark twinkle" style="left:18%;top:20%">✨</span>
          <span class="spark twinkle" style="right:16%;top:34%;animation-delay:.3s">✨</span>
          <span class="spark twinkle" style="left:44%;bottom:18%;animation-delay:.6s">✨</span>
        </template>
      </div>
    </div>
    <div class="text-center text-muted-sq mt-3">{{ variant === 'coin' ? 'Rub in little circles to polish it ✨' : 'Swipe to wipe the window clean 🫧' }}</div>
  </div>
</template>

<style scoped>
.scrub-game { padding: 10px 0 24px; }
.frame { width: min(86vw, 340px); }
.window .frame { padding: 14px; background: #F3E3D6; border-radius: 22px; border: 4px solid #6B4E71; box-shadow: var(--sq-shadow); }
.window .surface { aspect-ratio: 300 / 340; border-radius: 10px; }
.coin .surface { aspect-ratio: 1; border-radius: 50%; filter: drop-shadow(0 10px 14px rgba(170, 110, 60, .3)); }
.surface { position: relative; overflow: hidden; }
.scene { position: absolute; inset: 0; width: 100%; height: 100%; }
.dirt { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: pointer; transition: opacity 1s ease; }
.dirt.gone { opacity: 0; }
.spark { position: absolute; font-size: 30px; pointer-events: none; }
</style>
