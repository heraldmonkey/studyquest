<script setup>
// The in-app mini-lesson: Learn → Practice → Quiz → Review, all while the focus timer runs.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { store, freshLessonState } from '../store'
import { SUBJECTS } from '../data/content'
import { getLesson, lessonsFor } from '../data/lessons/index.js'
import Mochi from '../components/Mochi.vue'
import Icon from '../components/Icon.vue'
import RichText from '../components/RichText.vue'
import FlashDeck from '../components/FlashDeck.vue'
import ConfirmModal from '../components/ConfirmModal.vue'
import { sfx, buzz } from '../sound'

const router = useRouter()
const s = computed(() => store.state.activeSession)
const L = computed(() => (s.value ? getLesson(s.value.lessonId) : null))
const st = computed(() => s.value?.lesson)
const now = ref(Date.now())
const confirmLeave = ref(false)
let t, wakeLock = null

onMounted(async () => {
  if (!s.value || !L.value) { router.replace(s.value ? '/timer' : '/home'); return }
  t = setInterval(() => (now.value = Date.now()), 250)
  try { wakeLock = await navigator.wakeLock?.request('screen') } catch (e) { /* unsupported */ }
})
onUnmounted(() => { clearInterval(t); try { wakeLock?.release() } catch (e) { /* ignore */ } })

// ---- timer ----
const remaining = computed(() => { now.value; return store.remaining() })
const paused = computed(() => s.value?.pausedRemaining != null)
const timeUp = computed(() => { now.value; return store.timeUp() })
const clock = computed(() => { const x = Math.ceil(remaining.value / 1000); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}` })
const frac = computed(() => (s.value ? remaining.value / s.value.durationMs : 0))
const C = 2 * Math.PI * 20

// ---- stable shuffled choices per question ----
function seeded(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 } }
function shuffled(q, key) {
  const r = seeded(key); const idx = q.choices.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
  return { ...q, choices: idx.map((i) => q.choices[i]), answer: idx.indexOf(q.answer) }
}
const pq = computed(() => L.value && st.value.p < L.value.practice.length ? shuffled(L.value.practice[st.value.p], L.value.id + 'p' + st.value.p) : null)
const qq = computed(() => L.value && st.value.q < L.value.quiz.length ? shuffled(L.value.quiz[st.value.q], L.value.id + 'q' + st.value.q) : null)

const STAGES = [['learn', 'Learn'], ['practice', 'Practice'], ['quiz', 'Quiz'], ['review', 'Review']]
const stageIdx = computed(() => ({ learn: 0, practice: 1, quiz: 2, results: 3, review: 3 })[st.value?.stage] ?? 0)

// ---- Learn ----
function nextCard() {
  sfx.tap()
  if (st.value.card < L.value.cards.length - 1) st.value.card++
  else { st.value.stage = 'practice'; st.value.p = 0 }
}
function prevCard() { if (st.value.card > 0) { st.value.card--; sfx.tap() } }

// ---- Practice ----
const shake = ref(null)
function pickPractice(i) {
  if (st.value.pSolved || st.value.pWrong.includes(i)) return
  if (i === pq.value.answer) { st.value.pSolved = true; sfx.pop(); buzz(12) }
  else { st.value.pWrong.push(i); shake.value = i; sfx.wrong(); buzz([8, 30, 8]); setTimeout(() => (shake.value = null), 400) }
}
function nextPractice() {
  sfx.tap()
  Object.assign(st.value, { pWrong: [], pSolved: false, pHint: false })
  if (st.value.p < L.value.practice.length - 1) st.value.p++
  else { st.value.stage = 'quiz'; st.value.q = 0; st.value.correct = 0; st.value.qPicked = null }
}

// ---- Quiz ----
function pickQuiz(i) {
  if (st.value.qPicked != null) return
  st.value.qPicked = i
  if (i === qq.value.answer) { st.value.correct++; sfx.pop(); buzz(12) } else { sfx.wrong(); buzz([8, 30, 8]) }
}
function nextQuiz() {
  sfx.tap()
  if (st.value.q < L.value.quiz.length - 1) { st.value.q++; st.value.qPicked = null; return }
  st.value.lastBonus = store.recordQuiz(L.value.id, st.value.correct, L.value.quiz.length)
  st.value.stage = 'results'
  sfx.chime()
}
const stars = computed(() => { const c = st.value?.correct ?? 0, n = L.value?.quiz.length ?? 5; return c === n ? 3 : c >= n - 1 ? 2 : c >= Math.ceil(n / 2) ? 1 : 0 })

// ---- Review ----
const nextLesson = computed(() => {
  if (!L.value) return null
  const done = new Set((s.value.lessonsDone || []).map((x) => x.id))
  const pool = lessonsFor(L.value.subject, L.value.band).filter((l) => !done.has(l.id))
  return pool.find((l) => !store.state.lessons[l.id]) || pool[0] || null
})
function goReview() { st.value.stage = 'review'; sfx.tap() }
function practiceAgain() { Object.assign(st.value, { ...freshLessonState(), stage: 'practice' }); sfx.tap() }
function startNext() { store.startNextLesson(nextLesson.value.id); sfx.chime() }

function claimNow() { store.completeSession(); sfx.chime(); router.replace('/complete') }
function toggle() { sfx.tap(); paused.value ? store.resume() : store.pause() }
function leave() { store.cancelSession(); router.replace('/home') }
</script>

<template>
  <div v-if="s && L" class="lesson d-flex flex-column">
    <!-- top bar -->
    <header class="topbar d-flex align-items-center gap-2">
      <button class="icon-btn" aria-label="Quit session" @click="confirmLeave = true"><Icon name="x" /></button>
      <div class="flex-grow-1 min-w-0 ms-1">
        <small class="text-muted-sq d-block lh-1">{{ SUBJECTS[L.subject].name }}</small>
        <span class="font-display fs-5 text-truncate d-block">{{ L.title }}</span>
      </div>
      <div class="mini-timer d-flex align-items-center gap-2" :class="{ up: timeUp }">
        <svg width="46" height="46" viewBox="0 0 46 46">
          <circle cx="23" cy="23" r="20" fill="none" stroke="#F3E0E6" stroke-width="5" />
          <circle cx="23" cy="23" r="20" fill="none" stroke="var(--sq-accent)" stroke-width="5" stroke-linecap="round" :stroke-dasharray="C" :stroke-dashoffset="C * (1 - frac)" transform="rotate(-90 23 23)" />
        </svg>
        <span class="font-display fs-5 clock">{{ timeUp ? '0:00' : clock }}</span>
      </div>
      <button class="icon-btn" :aria-label="paused ? 'Resume' : 'Pause'" @click="toggle"><Icon :name="paused ? 'play' : 'pause'" :stroke="3" /></button>
    </header>

    <!-- stage stepper -->
    <div class="stepper d-flex gap-2 px-3">
      <div v-for="([k, label], i) in STAGES" :key="k" class="step" :class="{ on: i <= stageIdx, now: i === stageIdx }">
        <div class="bar" /><small>{{ label }}</small>
      </div>
    </div>

    <div v-if="timeUp && !['results', 'review'].includes(st.stage)" class="timeup sq-card d-flex align-items-center gap-2 mx-3 mt-2 pop-in">
      <span class="fs-4">⏰</span>
      <div class="flex-grow-1 small"><b>Time's up!</b> Finish the quiz for bonus XP, or claim your rewards now.</div>
      <button class="btn btn-sq btn-sm-sq" @click="claimNow">Claim</button>
    </div>

    <main class="flex-grow-1 px-3 pt-3 pb-4 d-flex flex-column">
      <!-- LEARN -->
      <template v-if="st.stage === 'learn'">
        <div :key="'c' + st.card" class="sq-card learn-card p-4 mb-3 pop-in">
          <small class="text-muted-sq">Card {{ st.card + 1 }} of {{ L.cards.length }}</small>
          <h2 class="fw-bold mt-1 mb-3">{{ L.cards[st.card].title }}</h2>
          <RichText :text="L.cards[st.card].body" class="body-text" />
          <div v-if="L.cards[st.card].example" class="example mt-3">
            <small class="label">Example</small>
            <RichText :text="L.cards[st.card].example" />
          </div>
        </div>
        <div v-if="L.cards[st.card].tip" :key="'t' + st.card" class="tip d-flex align-items-end gap-2 mb-3 pop-in" style="animation-delay:.12s">
          <Mochi mood="peek" :size="74" class="flex-shrink-0" />
          <div class="bubble"><b>Mochi tip:</b> {{ L.cards[st.card].tip }}</div>
        </div>
        <div class="d-flex gap-3 mt-auto">
          <button v-if="st.card > 0" class="btn btn-sq btn-soft px-4" aria-label="Previous card" @click="prevCard"><Icon name="back" :stroke="3" /></button>
          <button class="btn btn-sq flex-grow-1" @click="nextCard">{{ st.card < L.cards.length - 1 ? 'Next' : 'Start practice' }}</button>
        </div>
      </template>

      <!-- PRACTICE -->
      <template v-else-if="st.stage === 'practice' && pq">
        <small class="text-muted-sq mb-1">Practice {{ st.p + 1 }} of {{ L.practice.length }} · not scored, take your time</small>
        <h3 :key="'pq' + st.p" class="question fw-bold mb-3 pop-in">{{ pq.q }}</h3>
        <div class="d-grid gap-2 mb-3">
          <button v-for="(c, i) in pq.choices" :key="i" class="answer"
            :class="{ right: st.pSolved && i === pq.answer, wrong: st.pWrong.includes(i), shake: shake === i }"
            :disabled="st.pSolved || st.pWrong.includes(i)" @click="pickPractice(i)">{{ c }}</button>
        </div>
        <div v-if="!st.pSolved && st.pWrong.length && !st.pHint" class="small text-muted-sq mb-2">Not quite. Try again, or use a hint.</div>
        <button v-if="!st.pSolved && !st.pHint" class="btn btn-link hint-btn align-self-start" @click="st.pHint = true">💡 Show hint</button>
        <div v-if="st.pHint && !st.pSolved" class="tip d-flex align-items-end gap-2 mb-2 pop-in">
          <Mochi mood="peek" :size="64" class="flex-shrink-0" /><div class="bubble">{{ pq.hint }}</div>
        </div>
        <div v-if="st.pSolved" class="feedback ok pop-in"><b>Nice!</b> {{ pq.explain }}</div>
        <button v-if="st.pSolved" class="btn btn-sq mt-auto" @click="nextPractice">{{ st.p < L.practice.length - 1 ? 'Next' : 'Start quiz' }}</button>
      </template>

      <!-- QUIZ -->
      <template v-else-if="st.stage === 'quiz' && qq">
        <div class="d-flex justify-content-between mb-1">
          <small class="text-muted-sq">Quiz question {{ st.q + 1 }} of {{ L.quiz.length }}</small>
          <small class="fw-bold" style="color:var(--sq-accent)">{{ st.correct }} correct</small>
        </div>
        <h3 :key="'qq' + st.q" class="question fw-bold mb-3 pop-in">{{ qq.q }}</h3>
        <div class="d-grid gap-2 mb-3">
          <button v-for="(c, i) in qq.choices" :key="i" class="answer"
            :class="{ right: st.qPicked != null && i === qq.answer, wrong: st.qPicked === i && i !== qq.answer, dim: st.qPicked != null && i !== qq.answer && i !== st.qPicked }"
            :disabled="st.qPicked != null" @click="pickQuiz(i)">{{ c }}</button>
        </div>
        <div v-if="st.qPicked != null" class="feedback pop-in" :class="st.qPicked === qq.answer ? 'ok' : 'no'">
          <b>{{ st.qPicked === qq.answer ? 'Correct!' : 'Not this time.' }}</b> {{ qq.explain }}
        </div>
        <button v-if="st.qPicked != null" class="btn btn-sq mt-auto" @click="nextQuiz">{{ st.q < L.quiz.length - 1 ? 'Next question' : 'See my score' }}</button>
      </template>

      <!-- RESULTS -->
      <template v-else-if="st.stage === 'results'">
        <div class="text-center pop-in">
          <Mochi :mood="stars >= 2 ? 'cheer' : 'happy'" :size="150" class="mx-auto" />
          <h2 class="fw-bold mt-2 mb-1">{{ stars === 3 ? 'Perfect score!' : stars >= 1 ? 'Great work!' : 'Good effort!' }}</h2>
          <div class="stars mb-2"><span v-for="n in 3" :key="n" :class="{ off: n > stars }">★</span></div>
          <p class="fs-5 mb-1">You got <b>{{ st.correct }} / {{ L.quiz.length }}</b></p>
          <span class="chip mb-3">+{{ st.lastBonus }} bonus XP</span>
          <p class="text-muted-sq">{{ L.flashcards.length }} flashcards saved to your review deck.</p>
        </div>
        <button class="btn btn-sq mt-auto" @click="goReview">Review flashcards</button>
      </template>

      <!-- REVIEW -->
      <template v-else-if="st.stage === 'review'">
        <h4 class="mb-1">Review: {{ L.title }}</h4>
        <p class="small text-muted-sq mb-3">
          <template v-if="!timeUp">Keep studying until the timer ends to unlock your mini-game. <b>{{ clock }}</b> to go!</template>
          <template v-else>Time's up! Your rewards are ready.</template>
        </p>
        <FlashDeck :cards="L.flashcards" class="mb-3" />
        <div class="d-grid gap-2 mt-auto">
          <button v-if="nextLesson && !timeUp" class="btn btn-sq" @click="startNext">Next lesson: {{ nextLesson.title }}</button>
          <button v-if="!timeUp" class="btn btn-sq btn-soft" @click="practiceAgain">Practice again</button>
        </div>
      </template>
    </main>

    <div v-if="paused" class="paused-overlay d-flex flex-column align-items-center justify-content-center text-center">
      <Mochi mood="happy" :size="150" />
      <h2 class="fw-bold mt-2">Paused</h2>
      <p class="text-muted-sq">{{ clock }} left in this session</p>
      <button class="btn btn-sq px-5" @click="toggle"><Icon name="play" :size="20" /> Resume</button>
    </div>

    <ConfirmModal v-if="confirmLeave" title="Leave this lesson?" text="If you stop now you won't get XP, coins or a mini-game. Quiz scores you've finished are kept." confirm="Stop session" @yes="leave" @no="confirmLeave = false" />
  </div>
</template>

<style scoped>
.lesson { min-height: 100dvh; }
.topbar { padding: 14px 16px 8px; }
.min-w-0 { min-width: 0; }
.mini-timer .clock { font-variant-numeric: tabular-nums; min-width: 48px; }
.mini-timer.up .clock { color: var(--sq-accent); }
.stepper .step { flex: 1; text-align: center; color: var(--sq-muted); font-weight: 800; }
.stepper .bar { height: 7px; border-radius: 9px; background: #EFDDE5; margin-bottom: 3px; }
.stepper .step.on .bar { background: var(--sq-green); }
.stepper .step.now { color: var(--sq-ink); }
.timeup { padding: 10px 12px; border: 2px solid var(--sq-yellow); }
.learn-card h2 { font-size: 1.6rem; }
.body-text { font-size: 1.08rem; line-height: 1.6; color: #5C4763; font-weight: 600; }
.example { background: var(--sq-cream); border: 2px dashed #F1D3DE; border-radius: 18px; padding: 12px 16px; font-weight: 700; color: var(--sq-ink); line-height: 1.6; }
.example .label { display: block; color: var(--sq-accent); font-weight: 800; margin-bottom: 2px; }
.tip .bubble { background: #fff; border-radius: 20px 20px 20px 6px; padding: 12px 14px; box-shadow: var(--sq-shadow); font-weight: 700; color: #5C4763; font-size: .98rem; }
.question { font-size: 1.45rem; line-height: 1.3; }
.answer { text-align: left; background: #fff; border: 3px solid #F3E2E9; border-radius: 20px; padding: 14px 18px; font-weight: 800; font-size: 1.05rem; color: var(--sq-ink); box-shadow: 0 3px 0 #F3E2E9; transition: transform .1s; }
.answer:active:not(:disabled) { transform: scale(.98); }
.answer:disabled { opacity: 1; }
.answer.right { border-color: var(--sq-green); background: #EAFBF3; box-shadow: 0 3px 0 #9FE3C4; }
.answer.wrong { border-color: #F59AB5; background: #FFEFF3; color: #B0566F; box-shadow: 0 3px 0 #F7C1D0; }
.answer.dim { opacity: .55 !important; }
.answer.shake { animation: shk .35s; }
@keyframes shk { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
.hint-btn { color: var(--sq-ink); font-weight: 800; text-decoration: none; padding-left: 0; }
.feedback { border-radius: 18px; padding: 12px 16px; font-weight: 700; margin-bottom: 14px; }
.feedback.ok { background: #EAFBF3; color: #2F7A5A; }
.feedback.no { background: #FFF4E3; color: #8A5A1E; }
.stars { font-size: 2.6rem; color: var(--sq-gold); letter-spacing: 4px; line-height: 1; }
.stars .off { color: #EBDDE3; }
.paused-overlay { position: fixed; inset: 0; z-index: 60; background: rgba(252, 238, 238, .96); padding: 24px; }
</style>
