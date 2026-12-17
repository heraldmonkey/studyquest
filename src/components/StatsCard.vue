<script setup>
import { store } from '../store'
import Coin from './Coin.vue'
import LevelBadge from './LevelBadge.vue'
</script>
<template>
  <div class="sq-card stats d-flex align-items-center">
    <div class="flex-grow-1 pe-3" style="min-width:0">
      <div class="d-flex align-items-center gap-2 mb-1">
        <LevelBadge :size="28" /><span class="fs-5 font-display">Level {{ store.level.value.level }}</span>
      </div>
      <div class="sq-progress"><div :style="{ width: (store.level.value.into / store.level.value.need * 100) + '%' }" /></div>
      <small class="text-muted-sq">{{ store.level.value.into }} / {{ store.level.value.need }} XP</small>
    </div>
    <div class="divider" />
    <div class="px-2 d-flex align-items-center gap-2">
      <Coin :size="32" /><span class="fs-5 font-display">{{ store.state.coins }}</span>
    </div>
    <div class="divider" />
    <div class="ps-2 text-center lh-1">
      <div class="fs-5 font-display">🔥 {{ store.currentStreak.value }} {{ store.currentStreak.value === 1 ? 'day' : 'days' }}</div>
      <small class="text-muted-sq">Streak</small>
    </div>
  </div>
</template>
<style scoped>
.stats { padding: 16px 16px; white-space: nowrap; }
.stats .fs-5 { font-size: 1.15rem !important; }
.divider { width: 2px; align-self: stretch; background: #F7D9E2; border-radius: 2px; }
</style>
