<script setup>
defineProps({ size: { type: [Number, String], default: 30 } })
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 2l4.5 4 6-.6 1.2 5.9 5.2 3-2.4 5.6 2.4 5.6-5.2 3-1.2 5.9-6-.6L20 38l-4.5-4-6 .6-1.2-5.9-5.2-3 2.4-5.6-2.4-5.6 5.2-3 1.2-5.9 6 .6z" fill="#B9A0F0" stroke="#9479DA" stroke-width="2" stroke-linejoin="round" />
    <path d="M20 12l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff" />
  </svg>
</template>
