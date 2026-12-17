<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { SUBJECTS } from '../data/content'
import { LESSONS } from '../data/lessons/index.js'
import Mochi from '../components/Mochi.vue'
import Icon from '../components/Icon.vue'
import StatsCard from '../components/StatsCard.vue'
import SubjectArt from '../components/SubjectArt.vue'
import { sfx } from '../sound'

const router = useRouter()
const s = store.state
const now = ref(Date.now())
let t
onMounted(() => { t = setInterval(() => (now.value = Date.now()), 1000) })
onUnmounted(() => clearInterval(t))

const activeLeft = computed(() => {
  now.value // re-evaluate every second
  const ms = store.remaining()
  const m = Math.floor(ms / 60000); const sec = Math.floor((ms % 60000) / 1000)
  return `${m}:${String(sec).padStart(2, '0')}`
})

const deckCount = computed(() => LESSONS.filter((l) => s.lessons[l.id]).length)
const hasLessons = computed(() => LESSONS.some((l) => l.band === store.band.value))

function open(subject) { sfx.tap(); router.push(`/study/${subject}`) }
</script>

<template>
  <div class="screen with-nav">
    <header class="d-flex align-items-center mb-2">
      <div class="avatar me-2"><Mochi mood="peek" :size="46" /></div>
      <h4 class="mb-0 flex-grow-1">Study &amp; Quest</h4>
      <button class="icon-btn plain" aria-label="Rewards" @click="router.push('/rewards')">
        <Icon name="bell" :size="28" />
        <span v-if="store.unplayed.value.length" class="badge-dot">{{ store.unplayed.value.length }}</span>
      </button>
      <button class="icon-btn plain" aria-label="Settings" @click="router.push('/profile')"><Icon name="gear" :size="28" /></button>
    </header>

    <section class="hero d-flex align-items-center">
      <div class="flex-grow-1" style="z-index:1">
        <h1 class="hero-title">Ready to study, {{ s.profile.name }}?</h1>
        <span class="chip">Grade {{ s.profile.grade }}</span>
      </div>
      <div class="hero-cat position-relative">
        <span class="spark twinkle" style="left:-6px;top:6px">⭐</span>
        <span class="spark twinkle" style="right:4px;bottom:24px;animation-delay:.8s">⭐</span>
        <Mochi mood="read" :size="168" class="bob" />
      </div>
    </section>

    <div v-if="s.activeSession" class="sq-card resume d-flex align-items-center gap-3 mb-3" role="button" @click="router.push('/timer')">
      <span class="fs-2">⏳</span>
      <div class="flex-grow-1">
        <div class="font-display fs-5">Session in progress</div>
        <small class="text-muted-sq">{{ SUBJECTS[s.activeSession.subject].name }} · {{ activeLeft }} left{{ s.activeSession.pausedRemaining != null ? ' (paused)' : '' }}</small>
      </div>
      <Icon name="chevron" />
    </div>

    <StatsCard class="mb-4" />

    <div class="row g-3">
      <div v-for="(sub, key) in SUBJECTS" :key="key" class="col-6">
        <button class="subject-tile w-100" :style="{ background: sub.color }" @click="open(key)">
          <SubjectArt :subject="key" :size="92" class="art" />
          <span class="d-flex align-items-center justify-content-between w-100">
            <span class="font-display fs-3">{{ sub.name }}</span>
            <span class="go"><Icon name="chevron" :size="18" :stroke="3" /></span>
          </span>
        </button>
      </div>
    </div>

    <button v-if="hasLessons" class="sq-card review-card w-100 d-flex align-items-center gap-3 mt-3" @click="router.push('/review')">
      <span class="cards-ico">🗂️</span>
      <span class="flex-grow-1 text-start">
        <span class="font-display fs-5 d-block">My flashcards</span>
        <small class="text-muted-sq">{{ deckCount ? `${deckCount} lesson deck${deckCount > 1 ? 's' : ''} to review` : 'Finish a lesson to collect cards' }}</small>
      </span>
      <Icon name="chevron" />
    </button>
  </div>
</template>

<style scoped>
.avatar { width: 54px; height: 54px; border-radius: 18px; background: var(--sq-pink); display: flex; align-items: flex-end; justify-content: center; overflow: hidden; }
.hero { min-height: 190px; margin: 6px 0 10px; }
.hero-title { font-size: 2.35rem; font-weight: 700; line-height: 1.08; margin-bottom: 12px; }
.hero-cat { margin-right: -12px; flex-shrink: 0; }
.spark { position: absolute; font-size: 22px; }
.review-card { border: none; padding: 14px 18px; color: var(--sq-ink); }
.cards-ico { font-size: 2rem; }
.resume { padding: 14px 18px; border: 3px dashed var(--sq-accent); }
.subject-tile {
  border: none; border-radius: var(--sq-radius);
  padding: 14px 14px 16px; min-height: 172px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: center;
  color: var(--sq-ink); box-shadow: var(--sq-shadow); transition: transform .12s;
}
.subject-tile:active { transform: scale(.96); }
.art { margin-top: 2px; }
.go { width: 34px; height: 34px; border-radius: 50%; border: 2.5px solid rgba(107, 78, 113, .35); display: inline-flex; align-items: center; justify-content: center; background: rgba(255,255,255,.4); }
@media (max-width: 370px) { .hero-title { font-size: 1.9rem; } }
</style>
