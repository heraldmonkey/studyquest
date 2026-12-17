<script setup>
import Icon from './Icon.vue'
import { store } from '../store'
const items = [
  { to: '/home', label: 'Study', icon: 'cap' },
  { to: '/rewards', label: 'Rewards', icon: 'gift' },
  { to: '/profile', label: 'Profile', icon: 'user' }
]
</script>
<template>
  <nav class="bottom-nav">
    <router-link v-for="i in items" :key="i.to" :to="i.to" class="nav-item" active-class="active">
      <span class="position-relative">
        <Icon :name="i.icon" :size="28" />
        <span v-if="i.to === '/rewards' && store.unplayed.value.length" class="badge-dot" style="top:-6px;right:-12px">{{ store.unplayed.value.length }}</span>
      </span>
      <span>{{ i.label }}</span>
    </router-link>
  </nav>
</template>
<style scoped>
.bottom-nav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 100%; max-width: 480px; z-index: 50;
  background: #FFFBFA;
  border-radius: 28px 28px 0 0;
  box-shadow: 0 -4px 20px rgba(170, 110, 140, .1);
  display: flex; justify-content: space-around;
  padding: 10px 14px calc(12px + env(safe-area-inset-bottom));
}
.nav-item {
  flex: 1; max-width: 150px;
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 8px 0; border-radius: 26px;
  color: var(--sq-muted); text-decoration: none; font-weight: 800;
}
.nav-item.active { background: var(--sq-pink); color: var(--sq-ink); }
</style>
