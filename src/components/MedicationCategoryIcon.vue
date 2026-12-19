<script setup>
// Three intentionally distinct medication silhouettes for the Products mega menu.
// All colors are inherited from the existing category theme (currentColor).
defineProps({
  kind: { type: String, required: true },
  size: { type: Number, default: 24 }
})
</script>

<template>
  <!-- Tablets: a ROUND, scored compressed tablet, viewed at an angle. -->
  <svg v-if="kind === 'tablet'" :width="size" :height="size" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="16" cy="16" rx="11" ry="9.3" transform="rotate(-24 16 16)" stroke-width="2.2" />
    <path d="M11 9.2 21 22.8" stroke-width="2" />
    <path d="M7.4 19c2.5 3.2 7.1 5.1 11.8 3.5" stroke-width="1.2" opacity=".5" />
  </svg>
  <!-- Capsules: an elongated, TWO-HALF medicine capsule. -->
  <svg v-else-if="kind === 'capsule'" :width="size" :height="size" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g transform="rotate(-42 16 16)">
      <rect x="10.5" y="3.5" width="11" height="25" rx="5.5" stroke-width="2.2"/>
      <path d="M10.5 16H21.5" stroke-width="2.2"/>
      <path d="M11.3 16h9.4v6.9a4.6 4.6 0 0 1-4.6 4.6h-.2a4.6 4.6 0 0 1-4.6-4.6V16Z" fill="currentColor" fill-opacity=".24" stroke="none" />
      <path d="M13.8 7c-.9 1-1.1 2.2-1.1 3.5" stroke-width="1.3" opacity=".7" />
    </g>
  </svg>
  <!-- Softgels: THREE plump, smooth gelatin oval softgels, not a circle. -->
  <svg v-else-if="kind === 'softgel'" :width="size" :height="size" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="12.2" cy="10.6" rx="7.4" ry="4.7" transform="rotate(-32 12.2 10.6)" stroke-width="1.9" fill="currentColor" fill-opacity=".13"/>
    <ellipse cx="22.1" cy="17.1" rx="7.3" ry="4.7" transform="rotate(58 22.1 17.1)" stroke-width="1.9" fill="currentColor" fill-opacity=".2"/>
    <ellipse cx="11.9" cy="23.4" rx="7.1" ry="4.4" transform="rotate(18 11.9 23.4)" stroke-width="1.9" fill="currentColor" fill-opacity=".11"/>
    <path d="m8 9 3.5-2.1M19.9 13.6l2.6 1.5M9 21.1l3-1" stroke-width="1.3" opacity=".65"/>
  </svg>
</template>
