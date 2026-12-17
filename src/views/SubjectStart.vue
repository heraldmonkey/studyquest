<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../store'
import { SUBJECTS, BANDS, TOPICS, XP_PER_MIN, COINS_PER_MIN, GAMES } from '../data/content'
import { lessonsFor } from '../data/lessons/index.js'
import SubjectArt from '../components/SubjectArt.vue'
import Icon from '../components/Icon.vue'
import Coin from '../components/Coin.vue'
import { sfx } from '../sound'

const route = useRoute()
const router = useRouter()
const key = computed(() => (SUBJECTS[route.params.subject] ? route.params.subject : 'math'))
const sub = computed(() => SUBJECTS[key.value])
const band = computed(() => BANDS[store.band.value])
const topics = computed(() => TOPICS[key.value][store.band.value])
const lessons = computed(() => lessonsFor(key.value, store.band.value))
const hasLessons = computed(() => lessons.value.length > 0)

// Default to the first lesson not yet mastered
const firstOpen = lessons.value.find((l) => (store.state.lessons[l.id]?.best ?? -1) < l.quiz.length) || lessons.value[0]
const mode = ref(hasLessons.value ? 'lesson' : 'free')
const lessonId = ref(firstOpen?.id ?? null)
const topic = ref(null)
const custom = ref('')
const minutes = ref(band.value.defaultLength)
const busy = computed(() => !!store.state.activeSession)
const gameNames = computed(() => Object.values(GAMES).filter((g) => g.pool === band.value.games).map((g) => g.name).join(', '))

function starsFor(l) {
  const r = store.state.lessons[l.id]; if (!r) return -1
  const n = l.quiz.length; return r.best === n ? 3 : r.best >= n - 1 ? 2 : r.best >= Math.ceil(n / 2) ? 1 : 0
}
const done = computed(() => lessons.value.filter((l) => store.state.lessons[l.id]).length)

function start() {
  sfx.chime()
  if (mode.value === 'lesson' && lessonId.value) {
    const l = lessons.value.find((x) => x.id === lessonId.value)
    store.startSession(key.value, l.title, minutes.value, l.id)
    router.replace('/lesson')
  } else {
    store.startSession(key.value, custom.value.trim() || topic.value || 'Free study', minutes.value)
    router.replace('/timer')
  }
}
</script>

<template>
  <div class="screen">
    <header class="d-flex align-items-center mb-2">
      <button class="icon-btn" aria-label="Back" @click="router.back()"><Icon name="back" /></button>
    </header>

    <div class="banner d-flex align-items-center mb-4" :style="{ background: sub.color }">
      <div class="flex-grow-1">
        <small class="text-muted-sq">Grade {{ store.state.profile.grade }}</small>
        <h1 class="mb-0 fw-bold">{{ sub.name }}</h1>
        <small v-if="hasLessons" class="fw-bold">{{ done }} / {{ lessons.length }} lessons done</small>
      </div>
      <SubjectArt :subject="key" :size="100" />
    </div>

    <div v-if="hasLessons" class="seg d-flex mb-3">
      <button :class="{ on: mode === 'lesson' }" @click="mode = 'lesson'; sfx.tap()">📘 Guided lesson</button>
      <button :class="{ on: mode === 'free' }" @click="mode = 'free'; sfx.tap()">✏️ My own homework</button>
    </div>

    <!-- Guided lessons -->
    <template v-if="mode === 'lesson'">
      <h4 class="mb-2">Pick a lesson</h4>
      <div class="d-grid gap-2 mb-4">
        <button v-for="l in lessons" :key="l.id" class="lesson-row" :class="{ active: lessonId === l.id }" @click="lessonId = l.id; sfx.tap()">
          <div class="flex-grow-1 text-start">
            <div class="font-display fs-5 lh-sm">{{ l.title }}</div>
            <small class="text-muted-sq">{{ l.summary }}</small>
            <div class="meta">{{ l.cards.length }} cards · {{ l.practice.length }} practice · {{ l.quiz.length }}-question quiz</div>
          </div>
          <div class="text-end ms-2">
            <div v-if="starsFor(l) >= 0" class="stars"><span v-for="n in 3" :key="n" :class="{ off: n > starsFor(l) }">★</span></div>
            <span v-else class="new">New</span>
          </div>
        </button>
      </div>
    </template>

    <!-- Free study -->
    <template v-else>
      <p v-if="!hasLessons" class="soon mb-3">📘 Guided lessons for grade {{ store.state.profile.grade }} are coming soon. For now, pick what you're working on and study with the timer.</p>
      <h4 class="mb-2">What are you working on?</h4>
      <div class="d-flex flex-wrap gap-2 mb-2">
        <button v-for="t in topics" :key="t" class="choice" :class="{ active: topic === t && !custom }" @click="topic = t; custom = ''; sfx.tap()">{{ t }}</button>
      </div>
      <input v-model="custom" class="form-control sq-input mb-4" placeholder="…or type your own topic" maxlength="40" />
    </template>

    <h4 class="mb-2">How long?</h4>
    <div class="row g-2 mb-2">
      <div v-for="m in band.lengths" :key="m" class="col-4">
        <button class="choice w-100 py-3" :class="{ active: minutes === m }" @click="minutes = m; sfx.tap()">
          <div class="font-display fs-3 lh-1">{{ m }}</div><small class="text-muted-sq">min</small>
        </button>
      </div>
    </div>
    <p class="text-muted-sq small mb-3">
      Recommended for your grade: {{ band.defaultLength }} min.
      <template v-if="mode === 'lesson'"> A lesson takes about 12 minutes. If you finish early, review flashcards or start the next lesson.</template>
      <span v-if="store.state.settings.testMode" style="color:var(--sq-accent)"> Test mode is on, so sessions are shortened.</span>
    </p>

    <div class="sq-card p-3 d-flex align-items-center gap-3 mb-4">
      <span class="fs-2">🎁</span>
      <div class="flex-grow-1 small">
        <div class="font-display fs-6">You'll earn</div>
        <span class="me-2">⭐ +{{ Math.round(minutes * XP_PER_MIN) }} XP</span>
        <span><Coin :size="16" /> +{{ Math.round(minutes * COINS_PER_MIN) }}</span>
        <span v-if="mode === 'lesson'" class="ms-2">+ up to 15 quiz bonus XP</span>
        <div class="text-muted-sq">+ a random mini-game ({{ gameNames }})</div>
      </div>
    </div>

    <div class="d-grid">
      <button v-if="!busy" class="btn btn-sq" :disabled="mode === 'lesson' && !lessonId" @click="start"><Icon name="play" :size="20" /> {{ mode === 'lesson' ? 'Start lesson' : 'Start focus session' }}</button>
      <button v-else class="btn btn-sq btn-soft" @click="router.push('/timer')">You already have a session running</button>
    </div>
  </div>
</template>

<style scoped>
.banner { border-radius: var(--sq-radius); padding: 18px 20px; box-shadow: var(--sq-shadow); }
.seg { background: #fff; border-radius: 999px; padding: 5px; box-shadow: var(--sq-shadow); }
.seg button { flex: 1; border: none; background: none; border-radius: 999px; padding: 10px 6px; font-weight: 800; color: var(--sq-muted); }
.seg button.on { background: var(--sq-pink); color: var(--sq-ink); }
.lesson-row { display: flex; align-items: center; background: #fff; border: 3px solid transparent; border-radius: 22px; padding: 14px 16px; box-shadow: var(--sq-shadow); color: var(--sq-ink); }
.lesson-row.active { border-color: var(--sq-accent); background: #FFF6F9; }
.meta { font-size: 12px; color: var(--sq-muted); margin-top: 2px; }
.stars { color: var(--sq-gold); font-size: 1.2rem; letter-spacing: 1px; white-space: nowrap; }
.stars .off { color: #EBDDE3; }
.new { background: var(--sq-lavender); border-radius: 99px; padding: 3px 10px; font-size: 12px; font-weight: 800; }
.soon { background: var(--sq-yellow); border-radius: 18px; padding: 12px 14px; font-weight: 700; }
</style>
