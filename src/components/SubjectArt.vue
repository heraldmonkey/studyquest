<script setup>
defineProps({ subject: String, size: { type: [Number, String], default: 96 } })
const L = '#6B4E71'
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" aria-hidden="true">
    <g :stroke="L" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <template v-if="subject === 'math'">
        <rect x="18" y="18" width="46" height="62" rx="9" transform="rotate(-12 41 49)" fill="#A88EDB" />
        <g transform="rotate(-12 41 49)">
          <rect x="25" y="25" width="32" height="13" rx="3" fill="#F3EEFF" />
          <g fill="#D9CCF6" stroke-width="2.5">
            <rect x="25" y="44" width="8" height="7" rx="2" /><rect x="37" y="44" width="8" height="7" rx="2" /><rect x="49" y="44" width="8" height="7" rx="2" />
            <rect x="25" y="55" width="8" height="7" rx="2" /><rect x="37" y="55" width="8" height="7" rx="2" /><rect x="49" y="55" width="8" height="7" rx="2" />
            <rect x="25" y="66" width="8" height="7" rx="2" /><rect x="37" y="66" width="8" height="7" rx="2" /><rect x="49" y="66" width="8" height="7" rx="2" />
          </g>
        </g>
        <path d="M76 18v14 M69 25h14" stroke="#F59AB5" stroke-width="5" />
        <path d="M72 46h14" stroke="#F59AB5" stroke-width="4" /><circle cx="79" cy="40" r="2" fill="#F59AB5" stroke="none" /><circle cx="79" cy="52" r="2" fill="#F59AB5" stroke="none" />
        <path d="M70 66l10 10 M80 66l-10 10" stroke="#F59AB5" stroke-width="5" />
      </template>

      <template v-else-if="subject === 'science'">
        <path d="M40 16h20 M43 16v22L24 74a7 7 0 0 0 6 10h40a7 7 0 0 0 6-10L57 38V16" fill="#F4FBFF" />
        <path d="M33 58h34l9 16a7 7 0 0 1-6 10H30a7 7 0 0 1-6-10z" fill="#8EE3C2" />
        <circle cx="45" cy="70" r="3" fill="#fff" stroke="none" /><circle cx="56" cy="64" r="2" fill="#fff" stroke="none" />
        <path d="M18 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z M82 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD66B" stroke-width="2" />
      </template>

      <template v-else-if="subject === 'english'">
        <path d="M14 30q18-8 36 2v50q-18-10-36-2z" fill="#FFF9F1" />
        <path d="M86 30q-18-8-36 2v50q18-10 36-2z" fill="#FFF9F1" />
        <path d="M12 34v50q20-8 38 2 18-10 38-2V34" fill="none" stroke="#B5768C" />
        <g stroke="#D7C6C0" stroke-width="2.5"><path d="M21 42q10-3 22 1 M21 51q10-3 22 1 M21 60q10-3 22 1 M57 43q12-4 22-1 M57 52q12-4 22-1 M57 61q12-4 22-1" /></g>
        <path d="M30 14l4-8 M42 12l1-8" stroke="#FFC94D" stroke-width="4" />
      </template>

      <template v-else-if="subject === 'history'">
        <rect x="22" y="18" width="56" height="10" rx="4" fill="#EBDDF6" />
        <path d="M26 28q4 6 10 0 M64 28q4 6 10 0" fill="none" />
        <rect x="30" y="28" width="40" height="46" fill="#F3E9FA" />
        <path d="M38 32v38 M46 32v38 M54 32v38 M62 32v38" stroke-width="2.5" />
        <rect x="24" y="74" width="52" height="7" rx="2" fill="#EBDDF6" />
        <rect x="18" y="81" width="64" height="8" rx="3" fill="#EBDDF6" />
        <path d="M10 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z M88 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD66B" stroke-width="2" />
      </template>
    </g>
  </svg>
</template>
