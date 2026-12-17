<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { GAMES, STICKERS, BONUS_PLAY_COST } from '../data/content'
import GameArt from '../components/GameArt.vue'
import Coin from '../components/Coin.vue'
import Icon from '../components/Icon.vue'
import { sfx } from '../sound'

const router = useRouter()
const collected = computed(() => STICKERS.filter((e) => store.state.stickers[e]).length)

function bonus() {
  const u = store.buyBonusPlay()
  if (u) { sfx.pop(); router.push(`/play/${u.id}`) } else sfx.wrong()
}
</script>

<template>
  <div class="screen with-nav">
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h1 class="fw-bold mb-0">Rewards</h1>
      <span class="chip bg-white fs-5"><Coin :size="24" /> {{ store.state.coins }}</span>
    </div>

    <h4 class="mb-2">Ready to play</h4>
    <div v-if="store.unplayed.value.length" class="d-flex flex-column gap-3 mb-4">
      <div v-for="u in store.unplayed.value" :key="u.id" class="sq-card d-flex align-items-center p-2 pe-3 gap-2">
        <GameArt :game="u.gameId" :size="90" />
        <div class="flex-grow-1">
          <div class="font-display fs-5">{{ GAMES[u.gameId].name }}</div>
          <small class="text-muted-sq">{{ GAMES[u.gameId].blurb }}</small>
        </div>
        <button class="btn btn-sq btn-sm-sq" @click="router.push(`/play/${u.id}`)"><Icon name="play" :size="16" /></button>
      </div>
    </div>
    <p v-else class="text-muted-sq mb-4">Finish a study session to unlock a mini-game.</p>

    <div class="sq-card bonus d-flex align-items-center gap-3 p-3 mb-4">
      <span class="fs-1">🎲</span>
      <div class="flex-grow-1">
        <div class="font-display fs-5">Bonus play</div>
        <small class="text-muted-sq">Spend coins for a random mini-game</small>
      </div>
      <button class="btn btn-sq btn-sm-sq d-inline-flex align-items-center gap-1 text-nowrap" :disabled="store.state.coins < BONUS_PLAY_COST" @click="bonus">
        <Coin :size="18" /> {{ BONUS_PLAY_COST }}
      </button>
    </div>

    <div class="d-flex align-items-baseline justify-content-between mb-2">
      <h4 class="mb-0">Sticker album</h4>
      <span class="text-muted-sq">{{ collected }} / {{ STICKERS.length }}</span>
    </div>
    <div class="sq-card p-3">
      <div class="row g-2">
        <div v-for="e in STICKERS" :key="e" class="col-3">
          <div class="sticker" :class="{ locked: !store.state.stickers[e] }">
            <span>{{ store.state.stickers[e] ? e : '?' }}</span>
            <small v-if="store.state.stickers[e] > 1" class="count">×{{ store.state.stickers[e] }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bonus { background: var(--sq-yellow); }
.sticker { position: relative; aspect-ratio: 1; border-radius: 50%; background: #fff; border: 4px solid var(--sq-lavender); display: flex; align-items: center; justify-content: center; font-size: 34px; box-shadow: 0 3px 8px rgba(170,110,140,.15); }
.sticker.locked { background: #F6EEF2; border-style: dashed; border-color: #E6D3DD; color: #D6C2CC; font-family: 'Fredoka'; font-size: 26px; box-shadow: none; }
.count { position: absolute; bottom: -4px; right: -4px; background: var(--sq-accent); color: #fff; border-radius: 10px; font-size: 11px; padding: 1px 6px; font-weight: 800; }
</style>
