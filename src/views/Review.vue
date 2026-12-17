<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { SUBJECTS } from '../data/content'
import { LESSONS } from '../data/lessons/index.js'
import FlashDeck from '../components/FlashDeck.vue'
import Icon from '../components/Icon.vue'
import Mochi from '../components/Mochi.vue'

const router = useRouter()
const decks = computed(() => LESSONS.filter((l) => store.state.lessons[l.id]))
const sel = ref(null) // lesson id, or 'all'
const cards = computed(() => {
  if (sel.value === 'all') return decks.value.flatMap((l) => l.flashcards)
  return decks.value.find((l) => l.id === sel.value)?.flashcards || []
})
const title = computed(() => (sel.value === 'all' ? 'All my cards' : decks.value.find((l) => l.id === sel.value)?.title))
</script>

<template>
  <div class="screen">
    <header class="d-flex align-items-center gap-2 mb-3">
      <button class="icon-btn" aria-label="Back" @click="sel ? (sel = null) : router.back()"><Icon name="back" /></button>
      <h2 class="mb-0 fw-bold">{{ sel ? title : 'My flashcards' }}</h2>
    </header>

    <template v-if="!sel">
      <div v-if="!decks.length" class="text-center mt-5">
        <Mochi mood="read" :size="160" class="mx-auto" />
        <p class="text-muted-sq mt-3">Finish a guided lesson and its flashcards will show up here.</p>
      </div>
      <div v-else class="d-grid gap-2">
        <button class="deck-row all" @click="sel = 'all'">
          <span class="fs-3">🔀</span>
          <span class="flex-grow-1 text-start"><span class="font-display fs-5 d-block">Mix all cards</span><small class="text-muted-sq">{{ decks.reduce((a, l) => a + l.flashcards.length, 0) }} cards from {{ decks.length }} lesson{{ decks.length > 1 ? "s" : "" }}</small></span>
          <Icon name="chevron" />
        </button>
        <button v-for="l in decks" :key="l.id" class="deck-row" @click="sel = l.id">
          <span class="dot" :style="{ background: SUBJECTS[l.subject].deep }" />
          <span class="flex-grow-1 text-start"><span class="font-display fs-5 d-block">{{ l.title }}</span><small class="text-muted-sq">{{ SUBJECTS[l.subject].name }} · {{ l.flashcards.length }} cards · best quiz {{ store.state.lessons[l.id].best }}/{{ store.state.lessons[l.id].total }}</small></span>
          <Icon name="chevron" />
        </button>
      </div>
    </template>

    <FlashDeck v-else :cards="cards" />
  </div>
</template>

<style scoped>
.deck-row { display: flex; align-items: center; gap: 14px; background: #fff; border: none; border-radius: 22px; padding: 14px 16px; box-shadow: var(--sq-shadow); color: var(--sq-ink); }
.deck-row.all { background: var(--sq-lavender); }
.dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
</style>
