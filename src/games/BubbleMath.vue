<script setup>
// Learning mini-game for grades 1-6: pop the bubble with the right answer.
import { ref, onMounted } from 'vue'
import { sfx, buzz } from '../sound'

const props = defineProps({ grade: { type: Number, default: 3 } })
const emit = defineEmits(['progress', 'done'])
const GOAL = 8
const score = ref(0)
const q = ref(null)
const popped = ref(null)
const shake = ref(null)
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1))

function makeQuestion() {
  const g = props.grade
  let text, ans
  if (g <= 2) {
    if (Math.random() < 0.6) { const a = ri(1, 9), b = ri(1, 10 - a); text = `${a} + ${b}`; ans = a + b }
    else { const a = ri(3, 10), b = ri(1, a - 1); text = `${a} − ${b}`; ans = a - b }
  } else if (g === 3) {
    if (Math.random() < 0.5) { const a = ri(5, 15), b = ri(2, 9); text = `${a} + ${b}`; ans = a + b }
    else { const a = ri(2, 5), b = ri(2, 5); text = `${a} × ${b}`; ans = a * b }
  } else if (g <= 5) {
    const a = ri(2, 10), b = ri(2, 10); text = `${a} × ${b}`; ans = a * b
  } else {
    if (Math.random() < 0.5) { const a = ri(3, 12), b = ri(3, 12); text = `${a} × ${b}`; ans = a * b }
    else { const b = ri(2, 12), a = b * ri(2, 12); text = `${a} ÷ ${b}`; ans = a / b }
  }
  const opts = new Set([ans])
  while (opts.size < 4) { const o = ans + ri(-5, 5); if (o >= 0 && o !== ans) opts.add(o) }
  q.value = { text, ans, opts: [...opts].sort(() => Math.random() - 0.5), id: Math.random() }
}

function tap(o, i) {
  if (popped.value != null) return
  if (o === q.value.ans) {
    popped.value = i; sfx.pop(); buzz(15)
    score.value++
    emit('progress', (score.value / GOAL) * 100)
    setTimeout(() => {
      popped.value = null
      if (score.value >= GOAL) emit('done'); else makeQuestion()
    }, 450)
  } else {
    shake.value = i; sfx.wrong(); buzz([10, 30, 10])
    setTimeout(() => (shake.value = null), 400)
  }
}

onMounted(() => { makeQuestion(); emit('progress', 0) })
const colors = ['#DFF3FF', '#FFE3EE', '#E9DEFC', '#E2F8EC']
</script>

<template>
  <div v-if="q" class="bubble-game text-center">
    <div class="question font-display mx-auto">{{ q.text }} = ?</div>
    <div class="field" :key="q.id">
      <button v-for="(o, i) in q.opts" :key="i" class="bubble font-display"
        :class="{ popped: popped === i, shake: shake === i }"
        :style="{ background: `radial-gradient(circle at 30% 28%, #fff 0 12%, ${colors[i]} 45%, ${colors[i]})`, animationDelay: (i * 0.4) + 's', left: [8, 54, 14, 58][i] + '%', top: [6, 2, 52, 48][i] + '%' }"
        @click="tap(o, i)">{{ o }}</button>
    </div>
    <div class="text-muted-sq">{{ score }} / {{ GOAL }} popped</div>
  </div>
</template>

<style scoped>
.bubble-game { padding: 8px 20px 24px; }
.question { background: #fff; border-radius: 24px; padding: 14px 24px; font-size: 2.4rem; font-weight: 700; display: inline-block; box-shadow: var(--sq-shadow); color: var(--sq-ink); }
.field { position: relative; height: 340px; margin: 16px 0; }
.bubble {
  position: absolute; width: 38%; aspect-ratio: 1; border-radius: 50%;
  border: 3px solid rgba(107, 78, 113, .25); font-size: 2.3rem; font-weight: 700; color: var(--sq-ink);
  box-shadow: inset -8px -10px 18px rgba(107, 78, 113, .08), 0 8px 18px rgba(150, 110, 170, .15);
  animation: bob 2.6s ease-in-out infinite;
}
.bubble.popped { animation: popb .4s ease-out forwards; }
.bubble.shake { animation: shakeb .35s; }
@keyframes popb { to { transform: scale(1.5); opacity: 0; } }
@keyframes shakeb { 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }
</style>
