<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from './store'
import { sfx, buzz } from './sound'
import BottomNav from './components/BottomNav.vue'

const route = useRoute()
const router = useRouter()

// Finish a running session wherever the student is in the app (or on return to it).
let t
function check() {
  if (store.isDue()) {
    store.completeSession()
    sfx.chime(); buzz([60, 40, 60])
    router.push('/complete')
  }
}
onMounted(() => { check(); t = setInterval(check, 500); document.addEventListener('visibilitychange', check) })
onUnmounted(() => { clearInterval(t); document.removeEventListener('visibilitychange', check) })
</script>

<template>
  <div class="app-shell">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in"><component :is="Component" :key="route.fullPath" /></transition>
    </router-view>
    <BottomNav v-if="route.meta.nav" />
  </div>
</template>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease, transform .18s ease; }
.fade-enter-from { opacity: 0; transform: translateY(8px); }
.fade-leave-to { opacity: 0; }
</style>
