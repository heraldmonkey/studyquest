<script setup>
defineProps({ size: { type: [Number, String], default: 30 } })
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="#F6C343" stroke="#D99A1E" stroke-width="3" />
    <circle cx="20" cy="20" r="11.5" fill="#FBD565" stroke="#E6AE2E" stroke-width="2" />
    <path d="M20 13l2.1 4.3 4.7.6-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.6z" fill="#FFF3C4" stroke="#E6AE2E" stroke-width="1.2" stroke-linejoin="round" />
  </svg>
</template>
