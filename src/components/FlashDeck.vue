<script setup>
import { ref, watch } from 'vue'
import Icon from './Icon.vue'
import { sfx } from '../sound'
const props = defineProps({ cards: { type: Array, default: () => [] } })
const deck = ref([...props.cards])
const i = ref(0)
const flipped = ref(false)
watch(() => props.cards, (c) => { deck.value = [...c]; i.value = 0; flipped.value = false })
function go(d) { flipped.value = false; i.value = (i.value + d + deck.value.length) % deck.value.length; sfx.tap() }
function shuffle() { deck.value = [...deck.value].sort(() => Math.random() - 0.5); i.value = 0; flipped.value = false; sfx.pop() }
function flip() { flipped.value = !flipped.value; sfx.tap() }
</script>
<template>
  <div v-if="deck.length" class="deck">
    <button class="flash" :class="{ flipped }" @click="flip" :aria-label="flipped ? 'Show term' : 'Show meaning'">
      <span class="side front"><small class="text-muted-sq">Term</small><span class="font-display term">{{ deck[i].front }}</span><small class="text-muted-sq">Tap to flip</small></span>
      <span class="side back"><small class="text-muted-sq">{{ deck[i].front }}</small><span class="def">{{ deck[i].back }}</span></span>
    </button>
    <div class="d-flex align-items-center justify-content-between mt-3">
      <button class="icon-btn" aria-label="Previous card" @click="go(-1)"><Icon name="back" /></button>
      <span class="text-muted-sq">{{ i + 1 }} / {{ deck.length }} <button class="btn btn-link btn-sm text-muted-sq text-decoration-none fw-bold" @click="shuffle"><Icon name="refresh" :size="16" /> Shuffle</button></span>
      <button class="icon-btn" aria-label="Next card" @click="go(1)"><Icon name="chevron" /></button>
    </div>
  </div>
</template>
<style scoped>
.flash { position: relative; width: 100%; aspect-ratio: 5 / 3.4; border: none; background: none; padding: 0; perspective: 900px; }
.side { position: absolute; inset: 0; border-radius: 26px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 20px; backface-visibility: hidden; transition: transform .45s cubic-bezier(.3,1.3,.6,1); box-shadow: var(--sq-shadow); text-align: center; }
.front { background: #fff; border: 4px solid var(--sq-pink); }
.back { background: var(--sq-lavender); border: 4px solid #fff; transform: rotateY(180deg); }
.flash.flipped .front { transform: rotateY(180deg); }
.flash.flipped .back { transform: rotateY(360deg); }
.term { font-size: 1.7rem; font-weight: 600; color: var(--sq-ink); line-height: 1.15; }
.def { font-size: 1.1rem; color: var(--sq-ink); font-weight: 700; }
</style>
