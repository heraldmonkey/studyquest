<script setup>
// Learning mini-game for grades 1-6: classic memory pairs.
import { ref, onMounted } from 'vue'
import { sfx, buzz } from '../sound'

const props = defineProps({ grade: { type: Number, default: 3 } })
const emit = defineEmits(['progress', 'done'])
const POOL = ['🍓', '🌈', '🐱', '🌸', '🍪', '⭐', '🦋', '🍩']
const pairs = props.grade <= 3 ? 4 : 6
const cards = ref([])
const open = ref([])
const matched = ref(0)
const moves = ref(0)
let lock = false

onMounted(() => {
  const picks = [...POOL].sort(() => Math.random() - 0.5).slice(0, pairs)
  cards.value = [...picks, ...picks].sort(() => Math.random() - 0.5).map((e, i) => ({ id: i, e, up: false, done: false }))
  emit('progress', 0)
})

function flip(c) {
  if (lock || c.up || c.done) return
  c.up = true; sfx.tap()
  open.value.push(c)
  if (open.value.length < 2) return
  moves.value++
  const [a, b] = open.value
  if (a.e === b.e) {
    a.done = b.done = true; open.value = []
    matched.value++; sfx.pop(); buzz(15)
    emit('progress', (matched.value / pairs) * 100)
    if (matched.value === pairs) setTimeout(() => emit('done'), 600)
  } else {
    lock = true
    setTimeout(() => { a.up = b.up = false; open.value = []; lock = false }, 750)
  }
}
</script>

<template>
  <div class="memory-game">
    <div class="grid" :style="{ gridTemplateColumns: 'repeat(4, 1fr)' }">
      <button v-for="c in cards" :key="c.id" class="card3d" :class="{ up: c.up || c.done, done: c.done }" @click="flip(c)">
        <span class="face back">🐾</span>
        <span class="face front">{{ c.e }}</span>
      </button>
    </div>
    <div class="text-center text-muted-sq mt-3">Moves: {{ moves }}</div>
  </div>
</template>

<style scoped>
.memory-game { padding: 12px 20px 24px; }
.grid { display: grid; gap: 12px; max-width: 380px; margin: 0 auto; }
.card3d { position: relative; aspect-ratio: 3 / 4; border: none; background: none; padding: 0; perspective: 600px; }
.face { position: absolute; inset: 0; border-radius: 18px; display: flex; align-items: center; justify-content: center; backface-visibility: hidden; transition: transform .35s; box-shadow: var(--sq-shadow); font-size: 2.2rem; }
.back { background: var(--sq-lavender); border: 3px solid #fff; font-size: 1.6rem; opacity: .9; }
.front { background: #fff; transform: rotateY(180deg); border: 3px solid var(--sq-pink); }
.card3d.up .back { transform: rotateY(180deg); }
.card3d.up .front { transform: rotateY(360deg); }
.card3d.done .front { border-color: var(--sq-green); background: #F2FCF7; }
</style>
