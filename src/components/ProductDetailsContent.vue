<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: { type: Object, required: true },
  lang: { type: String, default: 'en' }
})

const labels = computed(() => ({
  en: { desc: 'Product Description', formulation: 'Formulation', about: 'PRODUCT OVERVIEW', ingredients: 'PRODUCT COMPOSITION' },
  ar: { desc: 'وصف المنتج', formulation: 'التركيبة والمكونات', about: 'نظرة على المنتج', ingredients: 'تفاصيل التركيبة' },
  tr: { desc: 'Ürün Açıklaması', formulation: 'İçerik / Formülasyon', about: 'ÜRÜN HAKKINDA', ingredients: 'ÜRÜN İÇERİĞİ' }
}[props.lang] || { desc: 'Product Description', formulation: 'Formulation', about: 'PRODUCT OVERVIEW', ingredients: 'PRODUCT COMPOSITION' }))

const description = computed(() => {
  const key = { ar: 'descriptionAr', en: 'descriptionEn', tr: 'descriptionTr' }[props.lang] || 'descriptionEn'
  return String(props.product?.[key] || '').trim()
})
const descriptionTitle = computed(() => props.lang === 'ar' ? String(props.product?.descriptionTitleAr || '').trim() : '')
const descriptionDir = computed(() => props.lang === 'ar' ? 'rtl' : 'ltr')
const hasDescription = computed(() => Boolean(description.value))
const hasFormulation = computed(() => Boolean(String(props.product?.formulation || '').trim()))
</script>

<template>
  <div v-if="hasDescription || hasFormulation" class="pro-details-content">
    <section v-if="hasDescription" class="pro-details-section pro-description" :aria-label="labels.desc">
      <div class="pro-section-top">
        <div class="pro-section-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 4.8c2.4-.9 4.8-.9 7 0.5 2.2-1.4 4.6-1.4 7-.5v13.5c-2.4-.9-4.8-.9-7 .5-2.2-1.4-4.6-1.4-7-.5V4.8Z"/>
            <path d="M12 5.3v13.5"/>
          </svg>
        </div>
        <div class="pro-section-heading">
          <span class="pro-section-eyebrow">{{ labels.about }}</span>
          <h2>{{ labels.desc }}</h2>
        </div>
      </div>
      <div class="pro-section-body" :dir="descriptionDir" :lang="lang">
        <h3 v-if="descriptionTitle" class="pro-description-title">{{ descriptionTitle }}</h3>
        <p class="pro-description-text">{{ description }}</p>
      </div>
    </section>

    <section v-if="hasFormulation" class="pro-details-section pro-ingredients" :aria-label="labels.formulation">
      <div class="pro-section-top">
        <div class="pro-section-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="7" cy="7" r="2.5"/>
            <circle cx="17" cy="8" r="2.5"/>
            <circle cx="12" cy="17" r="2.5"/>
            <path d="m9.3 8 5.2-.1M8.3 9.2l2.8 5.5m4.7-4.5-2.5 4.6"/>
          </svg>
        </div>
        <div class="pro-section-heading">
          <span class="pro-section-eyebrow">{{ labels.ingredients }}</span>
          <h2>{{ labels.formulation }}</h2>
        </div>
      </div>
      <div class="pro-formulation-wrap" dir="ltr">
        <p class="pro-formulation">{{ product.formulation }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pro-details-content {
  --pro-green: #133f31;
  --pro-gold: #b49354;
  --pro-border: #e8ebe7;
  display: grid;
  gap: 16px;
  margin: 29px 0 30px;
  min-width: 0;
}
.pro-details-section {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding: clamp(22px, 3vw, 32px);
  border: 1px solid var(--pro-border);
  border-radius: 17px;
  background: #fff;
  box-shadow: 0 8px 28px rgba(18, 47, 37, .035);
}
.pro-details-section::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: linear-gradient(180deg, #cbb078, #a58242);
}
.pro-section-top {
  display: flex;
  gap: 13px;
  align-items: center;
  padding-bottom: 17px;
  margin-bottom: 18px;
  border-bottom: 1px solid #eff0ed;
  direction: ltr;
}
.pro-section-symbol {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  border-radius: 11px;
  flex: 0 0 43px;
  background: #f5f3eb;
  color: #9b7a41;
}
.pro-section-symbol svg { width: 23px; height: 23px; }
.pro-section-heading { min-width: 0; }
.pro-section-eyebrow {
  display: block;
  color: #a18452;
  letter-spacing: .13em;
  font-size: 9px;
  font-weight: 750;
  line-height: 1.5;
  margin-bottom: 3px;
}
.pro-section-heading h2 {
  margin: 0;
  color: var(--pro-green);
  font: 600 clamp(17px, 1.75vw, 21px)/1.3 Georgia, 'Times New Roman', serif;
  letter-spacing: -.012em;
}
.pro-section-body[dir="rtl"] { text-align: right; }
.pro-section-body[dir="ltr"] { text-align: left; }
.pro-description-title {
  margin: 0 0 12px;
  color: #275344;
  font: 700 clamp(15px, 1.45vw, 17px)/1.9 Tahoma, 'Segoe UI', Arial, sans-serif;
}
.pro-description-text {
  margin: 0;
  color: #59675f;
  font: 400 clamp(14px, 1.25vw, 15px)/2.1 Tahoma, 'Segoe UI', Arial, sans-serif;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.pro-formulation-wrap {
  padding: 15px 18px;
  border: 1px solid #eceee9;
  border-radius: 10px;
  background: #fafaf7;
}
.pro-formulation {
  margin: 0;
  color: #3e5249;
  font: 400 clamp(13px, 1.2vw, 15px)/1.9 'Segoe UI', Arial, sans-serif;
  text-align: left;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
@media (max-width: 640px) {
  .pro-details-content { margin: 22px 0; gap: 12px; }
  .pro-details-section { padding: 20px; border-radius: 14px; }
  .pro-section-top { padding-bottom: 14px; margin-bottom: 15px; }
  .pro-section-eyebrow { font-size: 8px; letter-spacing: .1em; }
  .pro-formulation-wrap { padding: 12px 13px; }
}
@media (prefers-reduced-motion: no-preference) {
  .pro-details-section { transition: border-color .2s ease, box-shadow .2s ease; }
  .pro-details-section:hover { border-color: #dfdfd6; box-shadow: 0 12px 32px rgba(18, 47, 37, .065); }
}
</style>
