<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../store'
import { GAMES } from '../data/content'
import { GAME_COMPONENTS } from '../games'
import Mochi from '../components/Mochi.vue'
import Icon from '../components/Icon.vue'
import { sfx } from '../sound'

const route = useRoute()
const router = useRouter()
const unlock = computed(() => store.getUnlock(route.params.unlockId))
const game = computed(() => (unlock.value ? GAMES[unlock.value.gameId] : null))
const comp = computed(() => (unlock.value ? GAME_COMPONENTS[unlock.value.gameId] : null))
const progress = ref(0)
const sticker = ref(null)

onMounted(() => { if (!unlock.value) router.replace('/rewards') })

function done() {
  sfx.chime()
  sticker.value = unlock.value.played ? null : store.finishGame(unlock.value.id)
  if (!sticker.value) sticker.value = '⭐'
}
</script>

<template>
  <div v-if="unlock" class="play d-flex flex-column">
    <div class="screen pb-2">
      <div class="d-flex justify-content-end"><button class="icon-btn" aria-label="Close" @click="router.replace('/home')"><Icon name="x" /></button></div>
      <div class="text-center" style="margin-top:-36px">
        <Mochi mood="peek" :size="100" class="mx-auto" />
        <div class="title-pill font-display">{{ game.name }}</div>
      </div>
      <div class="d-flex align-items-center gap-3 mt-3">
        <div class="sq-progress flex-grow-1" style="height:16px"><div :style="{ width: progress + '%' }" /></div>
        <span class="chip">{{ Math.round(progress) }}%</span>
      </div>
    </div>

    <div class="flex-grow-1 position-relative game-area">
      <component :is="comp" :grade="store.state.profile.grade" @progress="progress = $event" @done="done" />
    </div>

    <div v-if="sticker" class="sq-modal-backdrop">
      <div class="sq-modal pop-in">
        <h2 class="fw-bold mb-1">All done!</h2>
        <p class="text-muted-sq mb-2">You earned a new sticker for your album</p>
        <div class="sticker-big pop-in mx-auto mb-4" style="animation-delay:.15s">{{ sticker }}</div>
        <div class="d-grid gap-3">
          <button class="btn btn-sq" @click="router.replace('/home')">Back to studying</button>
          <button class="btn btn-sq btn-soft" @click="router.replace('/rewards')">See my stickers</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.play { min-height: 100dvh; }
.title-pill { display: inline-block; background: var(--sq-lavender); padding: 10px 28px; border-radius: 999px; font-size: 1.7rem; font-weight: 700; margin-top: -8px; position: relative; }
.game-area { min-height: 440px; }
.sticker-big { width: 130px; height: 130px; border-radius: 50%; background: #fff; border: 6px solid var(--sq-lavender); box-shadow: var(--sq-shadow); font-size: 72px; line-height: 116px; }
</style>
