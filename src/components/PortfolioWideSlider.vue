<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  lang: { type: String, default: 'en' },
  asset: { type: Function, required: true }
})

const slides = [
  { id: 1, image: '/images/portfolio/g1.webp' },
  { id: 2, image: '/images/portfolio/g2.webp' },
  { id: 3, image: '/images/portfolio/g3.webp' },
  { id: 4, image: '/images/portfolio/g4.webp' },
  { id: 5, image: '/images/portfolio/g5.webp' },
  { id: 6, image: '/images/portfolio/g6.webp' }
]

const text = computed(() => ({
  en: {
    eyebrow: 'PORTFOLIO HIGHLIGHTS',
    title: 'Selected from our portfolio.'
  },
  ar: {
    eyebrow: 'مختارات من أعمالنا',
    title: 'Selected from our portfolio.'
  },
  tr: {
    eyebrow: 'PORTFÖY SEÇKİSİ',
    title: 'Selected from our portfolio.'
  }
}[props.lang] || {
  eyebrow: 'PORTFOLIO HIGHLIGHTS',
  title: 'Selected from our portfolio.'
}))

const current = ref(0)
let timer = null

function nextSlide() {
  current.value = (current.value + 1) % slides.length
}

function prevSlide() {
  current.value = (current.value - 1 + slides.length) % slides.length
}

function goToSlide(index) {
  current.value = index
}

function startAuto() {
  stopAuto()
  timer = setInterval(() => {
    nextSlide()
  }, 2000)
}

function stopAuto() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  startAuto()
})

onUnmounted(() => {
  stopAuto()
})
</script>

<template>
  <section class="portfolio-slider section-space" @mouseenter="stopAuto" @mouseleave="startAuto">
    <div class="portfolio-slider__container container">
      <div class="portfolio-slider__heading">
        <div>
          <span class="portfolio-slider__kicker">
            <span></span>{{ text.eyebrow }}
          </span>
          <h2>{{ text.title }}</h2>
        </div>

        <div class="portfolio-slider__arrows">
          <button type="button" @click="prevSlide" aria-label="Previous slide">
            <ChevronLeft :size="18" />
          </button>
          <button type="button" @click="nextSlide" aria-label="Next slide">
            <ChevronRight :size="18" />
          </button>
        </div>
      </div>

      <div class="portfolio-slider__stage">
        <Transition name="portfolio-fade" mode="out-in">
          <img
            :key="slides[current].id"
            :src="asset(slides[current].image)"
            :alt="`Portfolio slide ${slides[current].id}`"
            class="portfolio-slider__image"
          />
        </Transition>
      </div>

      <div class="portfolio-slider__dots">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          :class="{ active: current === index }"
          @click="goToSlide(index)"
          :aria-label="`Slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.portfolio-slider {
  padding: 88px 0 70px;
  background: linear-gradient(180deg, #ffffff 0%, #f8faf7 100%);
}

.portfolio-slider__container {
  width: min(1260px, calc(100% - 90px));
  margin: 0 auto;
}

.portfolio-slider__heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.portfolio-slider__kicker {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: #97723c;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .17em;
  text-transform: uppercase;
}

.portfolio-slider__kicker > span {
  width: 27px;
  height: 2px;
  background: #b79051;
  display: inline-block;
}

.portfolio-slider__heading h2 {
  margin: 15px 0 0;
  color: #123f35;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(31px, 3.7vw, 53px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -.04em;
}

.portfolio-slider__arrows {
  display: flex;
  gap: 10px;
}

.portfolio-slider__arrows button {
  width: 44px;
  height: 44px;
  border: 1px solid #d7e2db;
  border-radius: 50%;
  background: #fff;
  color: #123f35;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: .25s ease;
}

.portfolio-slider__arrows button:hover {
  background: #123f35;
  color: #fff;
  border-color: #123f35;
}

.portfolio-slider__stage {
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid #e4ebe5;
  background: #fff;
  box-shadow: 0 18px 45px rgba(16, 51, 39, 0.08);
}

.portfolio-slider__image {
  width: 100%;
  display: block;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.portfolio-slider__dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 18px;
}

.portfolio-slider__dots button {
  width: 10px;
  height: 10px;
  border: 0;
  border-radius: 50%;
  background: #c9d6cf;
  cursor: pointer;
  transition: .25s ease;
}

.portfolio-slider__dots button.active {
  width: 28px;
  border-radius: 999px;
  background: #123f35;
}

.portfolio-fade-enter-active,
.portfolio-fade-leave-active {
  transition: opacity .35s ease;
}

.portfolio-fade-enter-from,
.portfolio-fade-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .portfolio-slider__container {
    width: min(100% - 38px, 900px);
  }

  .portfolio-slider__heading {
    flex-direction: column;
    align-items: start;
  }
}

@media (max-width: 600px) {
  .portfolio-slider {
    padding: 60px 0 50px;
  }

  .portfolio-slider__container {
    width: calc(100% - 30px);
  }

  .portfolio-slider__heading h2 {
    font-size: 35px;
  }

  .portfolio-slider__image {
    aspect-ratio: 4 / 3;
  }
}
</style>