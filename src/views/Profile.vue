<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { SUBJECTS, GRADES } from '../data/content'
import Mochi from '../components/Mochi.vue'
import StatsCard from '../components/StatsCard.vue'
import ConfirmModal from '../components/ConfirmModal.vue'

const router = useRouter()
const s = store.state
const confirmReset = ref(false)

const totalMin = computed(() => s.sessions.reduce((a, x) => a + x.minutes, 0))
const bySubject = computed(() => {
  const m = Object.fromEntries(Object.keys(SUBJECTS).map((k) => [k, 0]))
  s.sessions.forEach((x) => { m[x.subject] = (m[x.subject] || 0) + x.minutes })
  const max = Math.max(1, ...Object.values(m))
  return Object.entries(m).map(([k, v]) => ({ k, v, pct: (v / max) * 100 }))
})
const fmt = (min) => (min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}m` : `${min}m`)

function reset() { store.reset(); router.replace('/welcome') }
</script>

<template>
  <div class="screen with-nav">
    <div class="text-center mb-3">
      <div class="d-inline-block bob"><Mochi mood="happy" :size="130" /></div>
      <input v-model="s.profile.name" class="name-input font-display" maxlength="20" aria-label="Your name" />
      <div class="d-flex justify-content-center align-items-center gap-2 mt-1">
        <span class="text-muted-sq">Grade</span>
        <select v-model.number="s.profile.grade" class="form-select grade-select">
          <option v-for="g in GRADES" :key="g" :value="g">{{ g }}</option>
        </select>
      </div>
    </div>

    <StatsCard class="mb-3" />

    <div class="row g-3 mb-3 text-center">
      <div class="col-4"><div class="sq-card py-3"><div class="font-display fs-3">{{ s.sessions.length }}</div><small class="text-muted-sq">sessions</small></div></div>
      <div class="col-4"><div class="sq-card py-3"><div class="font-display fs-3">{{ fmt(totalMin) }}</div><small class="text-muted-sq">studied</small></div></div>
      <div class="col-4"><div class="sq-card py-3"><div class="font-display fs-3">{{ s.streak.best }}</div><small class="text-muted-sq">best streak</small></div></div>
    </div>

    <div class="sq-card p-3 mb-3">
      <h5 class="mb-3">Time by subject</h5>
      <div v-for="b in bySubject" :key="b.k" class="d-flex align-items-center gap-2 mb-2">
        <span style="width:70px" class="small">{{ SUBJECTS[b.k].name }}</span>
        <div class="flex-grow-1 bar"><div :style="{ width: b.pct + '%', background: SUBJECTS[b.k].deep }" /></div>
        <span style="width:52px" class="small text-end text-muted-sq">{{ fmt(b.v) }}</span>
      </div>
    </div>

    <div class="sq-card p-3 mb-3">
      <h5 class="mb-2">Settings</h5>
      <div class="form-check form-switch d-flex justify-content-between ps-0 py-2">
        <label class="form-check-label" for="snd">Sounds</label>
        <input id="snd" v-model="s.settings.sound" class="form-check-input" type="checkbox" role="switch" />
      </div>
      <div class="form-check form-switch d-flex justify-content-between ps-0 py-2">
        <label class="form-check-label" for="tm">Test mode <small class="d-block text-muted-sq fw-semibold">Sessions last 15 seconds (for trying the app)</small></label>
        <input id="tm" v-model="s.settings.testMode" class="form-check-input" type="checkbox" role="switch" />
      </div>
    </div>

    <button class="btn w-100 text-danger fw-bold" @click="confirmReset = true">Reset all progress</button>

    <ConfirmModal v-if="confirmReset" title="Reset everything?" text="This deletes your XP, coins, stickers and history on this device." confirm="Yes, reset" cancel="Cancel" @yes="reset" @no="confirmReset = false" />
  </div>
</template>

<style scoped>
.name-input { display: block; margin: 6px auto 0; border: none; background: transparent; text-align: center; font-size: 2rem; font-weight: 700; color: var(--sq-ink); width: 100%; outline: none; }
.name-input:focus { text-decoration: underline dotted var(--sq-accent); }
.grade-select { width: auto; border-radius: 999px; border: 2px solid #F1DCE4; font-weight: 800; color: var(--sq-ink); padding: 4px 34px 4px 14px; }
.bar { height: 12px; background: #F3E9EE; border-radius: 99px; overflow: hidden; }
.bar > div { height: 100%; border-radius: 99px; transition: width .5s; }
.form-switch .form-check-input { width: 3em; height: 1.6em; margin-left: 12px; flex-shrink: 0; }
.form-check-input:checked { background-color: var(--sq-accent); border-color: var(--sq-accent); }
</style>
