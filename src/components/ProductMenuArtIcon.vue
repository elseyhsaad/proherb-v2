<script setup>
// Four small vector illustrations for the Products mega menu.
const props = defineProps({
  kind: { type: String, required: true },
  size: { type: [Number, String], default: 24 }
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- Gummy bear: ears, rounded body, face and paws -->
    <g v-if="kind === 'gummy'">
      <circle cx="15" cy="11" r="5.1" fill="currentColor" fill-opacity=".12"/>
      <circle cx="33" cy="11" r="5.1" fill="currentColor" fill-opacity=".12"/>
      <path d="M14 17a12 12 0 0 1 20 0c2 3 3 6 2 10l3 4a4 4 0 0 1-5 6l-2-1v3a4 4 0 0 1-8 0 4 4 0 0 1-8 0v-3l-2 1a4 4 0 0 1-5-6l3-4c-1-4 0-7 2-10Z" fill="currentColor" fill-opacity=".16"/>
      <circle cx="20" cy="21" r="1.1" fill="currentColor" stroke="none"/>
      <circle cx="28" cy="21" r="1.1" fill="currentColor" stroke="none"/>
      <path d="M22 27q2 2 4 0"/>
      <path d="M16 33h4m8 0h4" stroke-width="1.6"/>
    </g>
    <!-- One elongated, seamless oval softgel, not a two-piece capsule -->
    <g v-else-if="kind === 'softgel'" transform="rotate(-32 24 24)">
      <rect x="14" y="4.5" width="20" height="39" rx="10" fill="currentColor" fill-opacity=".16"/>
      <path d="M21 10c-3.2 2.3-4.4 6.2-4.4 11" stroke-width="2" opacity=".62"/>
      <path d="M27.7 36.5q-2.7 2.5-6.4 1" stroke-width="1.6" opacity=".55"/>
    </g>
    <!-- Three interlocking hexagonal cells -->
    <g v-else-if="kind === 'honey'">
      <path d="M13 8h10l5 8-5 8H13l-5-8 5-8Z" fill="currentColor" fill-opacity=".12"/>
      <path d="M28 16h10l5 8-5 8H28l-5-8 5-8Z" fill="currentColor" fill-opacity=".12"/>
      <path d="M13 24h10l5 8-5 8H13l-5-8 5-8Z" fill="currentColor" fill-opacity=".12"/>
    </g>
    <!-- Three compact, sealed sachets with crimped edges -->
    <g v-else-if="kind === 'sachet'">
      <path d="M6 14l14-3 5 26-14 3-5-26Z" fill="currentColor" fill-opacity=".10"/>
      <path d="M22 10h17v28H22V10Z" fill="currentColor" fill-opacity=".12"/>
      <path d="M22 14h17m-17 20h17m-13-15h9m-8 5h7" stroke-width="1.6"/>
      <path d="M11 18l7-1m-6 6 7-1m-6 7 7-1" stroke-width="1.5"/>
    </g>
  </svg>
</template>
