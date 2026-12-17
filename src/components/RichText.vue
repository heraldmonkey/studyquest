<script setup>
// Renders lesson text: escapes HTML, then **bold**, line breaks and "• " bullets.
import { computed } from 'vue'
const props = defineProps({ text: { type: String, default: '' }, tag: { type: String, default: 'div' } })
const html = computed(() => props.text
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .split('\n').map((line) => line.startsWith('• ') ? `<span class="rt-bullet">${line.slice(2)}</span>` : line).join('<br>')
  .replace(/<br><span class="rt-bullet">/g, '<span class="rt-bullet">').replace(/<\/span><br>/g, '</span>'))
</script>
<template>
  <component :is="tag" class="rich" v-html="html" />
</template>
<style>
.rich b { color: var(--sq-ink); font-weight: 800; }
.rich .rt-bullet { display: block; padding-left: 1.1em; position: relative; margin: 4px 0; }
.rich .rt-bullet::before { content: ''; position: absolute; left: 2px; top: .55em; width: 8px; height: 8px; border-radius: 50%; background: var(--sq-accent); }
</style>
