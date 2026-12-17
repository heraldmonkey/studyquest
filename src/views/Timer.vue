<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { SUBJECTS } from '../data/content'
import Mochi from '../components/Mochi.vue'
import Icon from '../components/Icon.vue'
import SubjectArt from '../components/SubjectArt.vue'
import ConfirmModal from '../components/ConfirmModal.vue'
import { sfx } from '../sound'

const router = useRouter()
const s = computed(() => store.state.activeSession)
const now = ref(Date.now())
const pickerOpen = ref(false)
const confirmLeave = ref(false)
let t, wakeLock = null

onMounted(async () => {
  if (!store.state.activeSession) { router.replace('/home'); return }
  if (store.state.activeSession.lessonId) { router.replace('/lesson'); return }
  t = setInterval(() => (now.value = Date.now()), 200)
  try { wakeLock = await navigator.wakeLock?.request('screen') } catch (e) { /* not supported */ }
})
onUnmounted(() => { clearInterval(t); try { wakeLock?.release() } catch (e) { /* ignore */ } })

const remaining = computed(() => { now.value; return store.remaining() })
const paused = computed(() => s.value?.pausedRemaining != null)
const clock = computed(() => {
  const total = Math.ceil(remaining.value / 1000)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
})
const frac = computed(() => (s.value ? remaining.value / s.value.durationMs : 0))

const R = 130
const CIRC = 2 * Math.PI * R

function toggle() { sfx.tap(); paused.value ? store.resume() : store.pause() }
function pick(k) { store.setSessionSubject(k); pickerOpen.value = false; sfx.tap() }
function leave() { store.cancelSession(); router.replace('/home') }
</script>

<template>
  <div v-if="s" class="screen d-flex flex-column" style="min-height:100dvh">
    <header class="d-flex align-items-center gap-2 mb-2">
      <button class="icon-btn" aria-label="Quit session" @click="confirmLeave = true"><Icon name="x" /></button>
      <h5 class="mb-0">Study &amp; Quest</h5>
    </header>

    <div class="text-center position-relative mb-2">
      <button class="chip subject-chip" @click="pickerOpen = !pickerOpen">
        <SubjectArt :subject="s.subject" :size="30" /> <span class="fs-5 font-display">{{ SUBJECTS[s.subject].name }}</span> <Icon name="down" :size="18" />
      </button>
      <div v-if="pickerOpen" class="picker sq-card pop-in">
        <button v-for="(sub, k) in SUBJECTS" :key="k" class="picker-item" @click="pick(k)">
          <SubjectArt :subject="k" :size="28" /> {{ sub.name }}
        </button>
      </div>
    </div>

    <div class="ring-wrap mx-auto">
      <svg viewBox="0 0 300 300" class="ring">
        <circle cx="150" cy="150" :r="R" fill="none" stroke="#F3E0E6" stroke-width="18" />
        <circle cx="150" cy="150" :r="R" fill="none" stroke="var(--sq-accent)" stroke-width="18" stroke-linecap="round"
          :stroke-dasharray="CIRC" :stroke-dashoffset="CIRC * (1 - frac)" transform="rotate(-90 150 150)" style="transition: stroke-dashoffset .25s linear" />
      </svg>
      <div class="ring-center text-center">
        <div class="clock font-display">{{ clock }}</div>
        <div class="text-muted-sq fw-bold">{{ paused ? 'Paused' : 'Focus session' }} · {{ s.minutes }} min</div>
        <div class="topic text-muted-sq small mt-1">{{ s.topic }}</div>
      </div>
    </div>

    <div class="d-flex justify-content-center my-2" :class="{ bob: !paused }">
      <Mochi mood="study" :size="170" />
    </div>

    <div class="sq-card d-flex align-items-center gap-3 p-3 mb-4">
      <span class="gift">🎁</span>
      <div>
        <div class="font-display fs-5">Mystery reward</div>
        <div class="text-muted-sq small">Complete this session to unlock!</div>
      </div>
    </div>

    <div class="d-grid mt-auto">
      <button class="btn btn-sq" @click="toggle">
        <Icon :name="paused ? 'play' : 'pause'" :size="22" :stroke="3.5" /> {{ paused ? 'Resume' : 'Pause' }}
      </button>
    </div>

    <ConfirmModal v-if="confirmLeave" title="Leave this session?" text="If you stop now you won't get XP, coins or a mini-game." confirm="Stop session" @yes="leave" @no="confirmLeave = false" />
  </div>
</template>

<style scoped>
.subject-chip { border: none; padding: 6px 16px; }
.picker { position: absolute; left: 50%; transform: translateX(-50%); top: 52px; z-index: 20; padding: 8px; width: 210px; }
.picker-item { display: flex; align-items: center; gap: 10px; width: 100%; border: none; background: none; padding: 8px 10px; border-radius: 14px; font-weight: 800; color: var(--sq-ink); }
.picker-item:hover { background: var(--sq-bg); }
.ring-wrap { position: relative; width: min(78vw, 310px); aspect-ratio: 1; }
.ring { width: 100%; height: 100%; }
.ring-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.clock { font-size: clamp(3.4rem, 17vw, 4.8rem); font-weight: 700; line-height: 1; color: var(--sq-ink); font-variant-numeric: tabular-nums; }
.topic { max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gift { font-size: 2.6rem; }
</style>
