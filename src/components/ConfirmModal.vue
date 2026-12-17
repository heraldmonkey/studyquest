<script setup>
import Mochi from './Mochi.vue'
defineProps({ title: String, text: String, confirm: { type: String, default: 'Yes' }, cancel: { type: String, default: 'Keep going' } })
defineEmits(['yes', 'no'])
</script>
<template>
  <div class="sq-modal-backdrop" @click.self="$emit('no')">
    <div class="sq-modal pop-in">
      <div class="d-flex justify-content-center mb-2"><Mochi mood="peek" :size="110" /></div>
      <h3 class="mb-2">{{ title }}</h3>
      <p class="text-muted-sq mb-4">{{ text }}</p>
      <div class="d-grid gap-3">
        <button class="btn btn-sq" @click="$emit('no')">{{ cancel }}</button>
        <button class="btn btn-sq btn-soft" @click="$emit('yes')">{{ confirm }}</button>
      </div>
    </div>
  </div>
</template>
