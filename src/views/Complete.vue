<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { GAMES } from '../data/content'
import Mochi from '../components/Mochi.vue'
import Icon from '../components/Icon.vue'
import Coin from '../components/Coin.vue'
import LevelBadge from '../components/LevelBadge.vue'
import GameArt from '../components/GameArt.vue'

const router = useRouter()
const r = computed(() => store.state.lastResult)
const unlock = computed(() => (r.value ? store.getUnlock(r.value.unlockId) : null))
const game = computed(() => (unlock.value ? GAMES[unlock.value.gameId] : null))
onMounted(() => { if (!r.value) router.replace('/home') })

const confetti = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37) % 100, delay: (i % 7) * 0.25, color: ['#F59AB5', '#C8B2F5', '#FFD66B', '#8EE3C2'][i % 4], rot: (i * 47) % 360
}))
</script>

<template>
  <div v-if="r" class="screen d-flex flex-column position-relative overflow-hidden" style="min-height:100dvh">
    <div class="confetti">
      <i v-for="(c, i) in confetti" :key="i" :style="{ left: c.left + '%', animationDelay: c.delay + 's', background: c.color, transform: `rotate(${c.rot}deg)` }" />
    </div>

    <header class="mb-1"><button class="icon-btn" aria-label="Close" @click="router.replace('/home')"><Icon name="x" /></button></header>
    <h1 class="text-center fw-bold mb-2">Session complete!</h1>

    <div class="d-flex justify-content-center mb-3 pop-in"><Mochi mood="cheer" :size="200" /></div>

    <div v-if="r.leveledUp" class="text-center mb-3 pop-in"><span class="chip fs-5">🎉 Level up! You're level {{ r.leveledUp }}</span></div>

    <div class="row g-3 mb-3">
      <div class="col-6"><div class="sq-card pill"><LevelBadge :size="34" /> <span class="font-display fs-4">+{{ r.xp }} XP</span></div></div>
      <div class="col-6"><div class="sq-card pill"><Coin :size="34" /> <span class="font-display fs-4">+{{ r.coins }} coins</span></div></div>
    </div>

    <div v-if="r.lessonsDone && r.lessonsDone.length" class="sq-card lesson-sum mb-3 pop-in">
      <div v-for="l in r.lessonsDone" :key="l.id" class="d-flex justify-content-between align-items-center">
        <span>📘 <b>{{ l.title }}</b></span><span class="text-muted-sq">Quiz {{ l.score }}/{{ l.total }}</span>
      </div>
      <small v-if="r.quizBonus" class="d-block mt-1" style="color:var(--sq-accent)">Includes +{{ r.quizBonus }} quiz bonus XP</small>
    </div>

    <div v-if="game" class="unlock text-center mb-4 pop-in" style="animation-delay:.2s">
      <div class="font-display fs-5 mb-1">✨ Mini-game unlocked! ✨</div>
      <GameArt :game="unlock.gameId" :size="170" />
      <h2 class="fw-bold mb-1">{{ game.name }}</h2>
      <div class="text-muted-sq">{{ game.blurb }}</div>
    </div>

    <div class="d-grid mt-auto">
      <button class="btn btn-sq" @click="router.replace(`/play/${unlock.id}`)"><Icon name="play" :size="22" /> Play</button>
      <button class="btn btn-link text-muted-sq mt-2 text-decoration-none" @click="router.replace('/home')">Save it for later</button>
    </div>
  </div>
</template>

<style scoped>
.pill { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 14px 8px; border-radius: 999px; }
.lesson-sum { padding: 12px 18px; font-weight: 700; }
.unlock { background: var(--sq-lavender); border-radius: var(--sq-radius); padding: 18px 16px 22px; }
.confetti { position: absolute; inset: 0; pointer-events: none; }
.confetti i { position: absolute; top: -20px; width: 10px; height: 22px; border-radius: 6px; animation: fall 3.2s ease-in forwards; opacity: .9; }
@keyframes fall { to { top: 65%; opacity: 0; transform: rotate(540deg) translateX(30px); } }
</style>
