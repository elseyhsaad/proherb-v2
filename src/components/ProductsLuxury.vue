<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { wellnessCategories } from '../wellnessCategories'
import MedicationCategoryIcon from './MedicationCategoryIcon.vue'
import ProductMenuArtIcon from './ProductMenuArtIcon.vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Search, SlidersHorizontal, ChevronRight, ArrowUpRight, X, PackageCheck, ArrowRight, LayoutGrid, ChevronLeft, ChevronDown, Droplets, SprayCan, FlaskConical, GlassWater, Pill, Candy, CircleDot, Heart, Sparkles, Dumbbell, Leaf, HandHeart, Boxes, Hexagon } from 'lucide-vue-next'


const props = defineProps({
  products: { type: Array, required: true },
  lang: { type: String, default: 'en' },
  asset: { type: Function, required: true }
})
const emit = defineEmits(['quote'])
const route = useRoute()
const router = useRouter()
const term = ref('')
const productType = ref('all')
const sortBy = ref('featured')
const mobileFilters = ref(false)

// Four user-supplied hero images live under public/images/t1.webp ... t4.webp.
const heroImages = [1, 2, 3, 4].map(n => `/images/t${n}.webp`)
const heroIndex = ref(0)
let heroTimer = null
const nextHero = () => { heroIndex.value = (heroIndex.value + 1) % heroImages.length }
const previousHero = () => { heroIndex.value = (heroIndex.value + heroImages.length - 1) % heroImages.length }
function pauseHero() { if (heroTimer !== null) { clearInterval(heroTimer); heroTimer = null } }
function playHero() {
  pauseHero()
  if (typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroTimer = window.setInterval(nextHero, 5000)
  }
}
function selectHero(index) { heroIndex.value = index; playHero() }
onMounted(playHero)
onUnmounted(pauseHero)

// Design-only mapping; category IDs, names, filtering and products are unchanged.
const categoryDecor = {
  syrup: { icon: Droplets, tint: '#fff1e4', ink: '#ac7035' },
  'drops-spray': { icon: SprayCan, tint: '#eaf5ff', ink: '#4081a8' },
  'vials-sachets': { icon: FlaskConical, tint: '#f3edff', ink: '#8564b2' },
  'effervescent-powders': { icon: GlassWater, tint: '#e4f7f1', ink: '#318977' },
  tablets: { icon: Pill, tint: '#fff0f0', ink: '#be6473' },
  lozenges: { icon: Candy, tint: '#fff0e4', ink: '#bf7a48' },
  capsules: { icon: Pill, tint: '#eceeff', ink: '#6975b6' },
  softgels: { icon: CircleDot, tint: '#faf0d9', ink: '#aa852d' },
  'ointments-creams': { icon: HandHeart, tint: '#ffebf4', ink: '#ae668d' },
  gummies: { icon: Heart, tint: '#ffe9e9', ink: '#c96a71' },
  'honey-energetics': { icon: Hexagon, tint: '#fff0ce', ink: '#b28a36' },
  'medical-cosmetics': { icon: Sparkles, tint: '#f0eaff', ink: '#9068be' },
  'sports-nutrition': { icon: Dumbbell, tint: '#e7edf8', ink: '#526f9e' },
}
const categoryVisual = id => categoryDecor[id] || { icon: Leaf, tint: '#eaf4ef', ink: '#357b62' }
// Reuse the same bespoke category illustrations used in the header mega-menu.
const specialCategoryIcon = id => ({
  'vials-sachets':'sachet', softgels:'softgel', gummies:'gummy', 'honey-energetics':'honey'
}[id] || '')
const medicationCategoryIcon = id => ({ tablets:'tablet', capsules:'capsule' }[id] || '')


const activeCategory = computed(() => {
  const value = String(route.query.category || 'all')
  return productTypes.some(c => c.id === value) ? value : 'all'
})
const ui = computed(() => ({
  en: { eyebrow:'PROHERB / PRODUCT COLLECTION', a:'Explore Wellness.', b:'Discover Possibilities.', intro:'Explore our diverse portfolio by wellness category, product line, or brand.', all:'All Products', browse:'Browse Categories', search:'Search products or brands...', brands:'All brands', sort:'Sort', featured:'Featured', az:'Name A–Z', za:'Name Z–A', results:'products', details:'View Product', inquire:'Request a Quote', clear:'Clear filters', empty:'No products in this selection yet.', emptySub:'Try a different category or browse the full collection.', filter:'Categories', note:'Category placement is for catalog navigation only; it does not establish medical indications or treatment claims.', new:'More products coming soon' },
  ar: { eyebrow:'PROHERB / مجموعة المنتجات', a:'استكشف العناية.', b:'اكتشف الخيارات.', intro:'تصفح منتجاتنا حسب الفئة أو العلامة التجارية أو اسم المنتج.', all:'جميع المنتجات', browse:'تصفّح التصنيفات', search:'ابحث عن منتج أو علامة...', brands:'كل العلامات', sort:'الترتيب', featured:'المختارة', az:'الاسم أ–ي', za:'الاسم ي–أ', results:'منتج', details:'تفاصيل المنتج', inquire:'طلب عرض سعر', clear:'مسح الفلاتر', empty:'لا توجد منتجات بهذه الفئة حالياً.', emptySub:'اختر فئة أخرى أو تصفّح كل المنتجات.', filter:'التصنيفات', note:'تصنيفات العرض مخصصة لتسهيل التصفح، وليست ادعاءات طبية أو علاجية.', new:'المزيد من المنتجات قريباً' },
  tr: { eyebrow:'PROHERB / ÜRÜN KOLEKSİYONU', a:'Sağlıklı Yaşamı Keşfedin.', b:'Farklı Seçenekler.', intro:'Ürünleri kategori, marka veya ürün adına göre inceleyin.', all:'Tüm Ürünler', browse:'Kategoriler', search:'Ürün veya marka ara...', brands:'Tüm markalar', sort:'Sırala', featured:'Öne çıkanlar', az:'İsim A–Z', za:'İsim Z–A', results:'ürün', details:'Ürün Detayı', inquire:'Teklif Talep Et', clear:'Filtreleri temizle', empty:'Bu kategoride henüz ürün bulunmuyor.', emptySub:'Başka bir kategori seçin veya tüm ürünlere bakın.', filter:'Kategoriler', note:'Kategoriler gezinme amaçlıdır; tıbbi endikasyon veya tedavi iddiası oluşturmaz.', new:'Yeni ürünler yakında' }
}[props.lang] || {
 eyebrow:'PROHERB / PRODUCT COLLECTION', a:'Explore Wellness.', b:'Discover Possibilities.', intro:'Explore our diverse portfolio by wellness category, product line, or brand.', all:'All Products', browse:'Browse Categories', search:'Search products or brands...', brands:'All brands', sort:'Sort', featured:'Featured', az:'Name A–Z', za:'Name Z–A', results:'products', details:'View Product', inquire:'Request a Quote', clear:'Clear filters', empty:'No products in this selection yet.', emptySub:'Try a different category or browse the full collection.', filter:'Categories', note:'Category placement is for catalog navigation only; it does not establish medical indications or treatment claims.', new:'More products coming soon'
}))

// Compact packaging categories are used in navigation and filters.
// Detailed product families below are shown only on All Products.
const productTypes = wellnessCategories

const displayGroups = [
  {"id": "syrup", "en": "Syrups & Liquid Supplements", "ar": "الشرابات والمكملات السائلة", "tr": "Şuruplar ve Sıvı Takviyeler"},
  {"id": "softgels", "en": "Soft Gel Capsules", "ar": "السوفت جيل", "tr": "Yumuşak Jel Kapsüller"},
  {"id": "drops-spray", "en": "Drops & Sprays", "ar": "القطرات والبخاخات", "tr": "Damla ve Spreyler"},
  {"id": "collagen", "en": "Collagen Collection", "ar": "منتجات الكولاجين", "tr": "Kolajen Ürünleri"},
  {"id": "gummies", "en": "Gummies", "ar": "المنتجات الجيلاتينية", "tr": "Gummy Takviyeler"},
  {"id": "vials-sachets", "en": "Vials & Sachets", "ar": "الأمبولات والأكياس", "tr": "Flakonlar ve Saşeler"},
  {"id": "tablets", "en": "Tablets & Lozenges", "ar": "الأقراص وأقراص المص", "tr": "Tabletler ve Pastiller"},
  {"id": "lozenges", "en": "Lozenges", "ar": "أقراص المص", "tr": "Pastiller"},
  {"id": "capsules", "en": "Capsules", "ar": "الكبسولات", "tr": "Kapsüller"},
  {"id": "effervescent-powders", "en": "Effervescents & Powders", "ar": "الفوّارات والمساحيق", "tr": "Efervesanlar ve Tozlar"},
  {"id": "herbal-oils", "en": "Herbal Oils", "ar": "الزيوت العشبية", "tr": "Bitkisel Yağlar"},
  {"id": "ointments-creams", "en": "Ointments, Creams & Gels", "ar": "المراهم والكريمات والجل", "tr": "Merhemler Kremler ve Jeller"},
  {"id": "medical-cosmetics", "en": "Skin, Hair & Personal Care", "ar": "العناية بالبشرة والشعر", "tr": "Cilt Saç ve Kişisel Bakım"},
  {"id": "sports-nutrition", "en": "Sports Nutrition & Fitness", "ar": "التغذية الرياضية واللياقة البدنية", "tr": "Sporcu Beslenmesi ve Fitness"},
  {"id": "honey-energetics", "en": "Energy & Other Wellness", "ar": "منتجات الطاقة والعناية الأخرى", "tr": "Enerji ve Diğer Ürünler"},
  {"id": "honey", "en": "Honey Products", "ar": "منتجات العسل", "tr": "Bal Ürünleri"},
  {"id": "other", "en": "Other Products", "ar": "منتجات أخرى", "tr": "Diğer Ürünler"}
]

const productTypeIds = {

  syrup: [
    5,6,7,8,9,10,11,12,116
  ],

  'drops-spray': [
    18,37,48,51,65,79,83,99,107,113,119,127
  ],

  'vials-sachets': [
    19,20,31,58,62,88,105,128
  ],

  'effervescent-powders': [
    14,86,89,106
  ],

  tablets: [
    4,13,15,16,21,39,55,56,57,
    68,81,82,97,110,125
  ],

  lozenges: [54,63,67,69,267,268,269,270,271,272,273,274,275,276,277],

  capsules: [
    23,33,43,44,46,60,61,66,
    80,90,91,94,111,112,114,120,
    122,124,126,130
  ],

  softgels: [
    1,2,3,17,52,53,84,95,103,104,115
  ],

  'ointments-creams': [
    45,50,76,78,85,96,98,100,
    108,109,118,129
  ],

  gummies: [
    25,26,27,28,29,30,40,41,87
  ],

  'honey-energetics': [
    47,70,71,72,73,74,75,92
  ],

  'medical-cosmetics': [
    24,42,49,64,77,93,101,102,
    117,121,123
  ]

}




const productTypeLookup = Object.fromEntries(
  Object.entries(productTypeIds).flatMap(
    ([type, ids]) => ids.map(id => [id, type])
  )
)

// Owner-approved corrections. These override automatic guesses from product names.
const categoryOverrides = {
  93: 'honey-energetics',
  97: 'softgels',
107: 'ointments-creams',
  65: 'ointments-creams',
  198: 'drops-spray',
  130: 'tablets',
  124: 'tablets',
  87: 'gummies',
  88: 'syrup',
  105: 'syrup',
  31: 'vials-sachets',
  186: 'effervescent-powders',
  106: 'vials-sachets',
  120: 'drops-spray',
  60: 'tablets',
  61: 'tablets',
  125: 'gummies',
  89: 'effervescent-powders',
  14: 'effervescent-powders',
  173: 'vials-sachets',
  62: 'vials-sachets',
  54: 'lozenges',
  63: 'lozenges',
  67: 'lozenges',
  69: 'lozenges',
  ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => [267 + i, 'lozenges'])),
  266: 'syrup',
  ...Object.fromEntries(Array.from({ length: 16 }, (_, i) => [250 + i, 'sports-nutrition'])),
}

function getProductGroup(product) {
  const override = categoryOverrides[Number(product.id)]
  if (override) return override
  const name = String(product.name || '').toLowerCase()
  const brand = String(product.brand || '').toLowerCase()
  const spec = String(product.specification || '').toLowerCase()
  const explicit = product.categoryId || productTypeLookup[Number(product.id)] || ''

  // Specific families first, so all their products stay together.
  // A honey-flavored syrup remains in Syrups, not the Honey Products family.
  if (brand.includes('pro honey') || /^(pro honey|honey pro)/i.test(name)) return 'honey'
  if (name.includes('collagen') || brand.includes('collagene')) return 'collagen'

  // Named dosage forms override older, sometimes inconsistent ID lists.
  if (/\b(syrup|şurup|sherbet)\b/i.test(name) || explicit === 'syrup') return 'syrup'
  if (/\b(soft\s?gels?|soft\s?gel capsules?)\b/i.test(name + ' ' + spec)) return 'softgels'
  if (/\b(oil)\b/i.test(name) && !/capsules?|softgels?/i.test(name + ' ' + spec)) return 'herbal-oils'
  if (/\b(drops?|sprays?)\b/i.test(name) || explicit === 'drops-spray') return 'drops-spray'
  if (/\b(gummies|gummy)\b/i.test(name) || explicit === 'gummies') return 'gummies'
  if (/\b(serum|shampoo|cleanser|lotion|soap|skin|face|hair)\b/i.test(name) && explicit === 'medical-cosmetics') return 'medical-cosmetics'

  // 'honey-energetics' is retained for old links, but honey gets its own group.
  if (explicit === 'honey-energetics') return 'honey-energetics'
  return displayGroups.some(t => t.id === explicit) ? explicit : 'other'
}

// Sidebar and dropdown use the eleven requested categories.
// All Products uses getProductGroup() independently.
function getProductType(product) {

  const override = categoryOverrides[Number(product.id)]
  if (override) return override
  const name = String(product.name || '').toLowerCase()
  const brand = String(product.brand || '').toLowerCase()
  const spec = String(product.specification || '').toLowerCase()
  const explicit = String(product.categoryId || '')
  const legacy = productTypeLookup[Number(product.id)] || ''
  const group = getProductGroup(product)
  const combined = `${name} ${spec}`

  // Sidebar uses the original eleven package-type categories only.
  // All Products grouping (including Collagen) is independent.
  if (group === 'honey') return 'honey-energetics'
  if (/\b(soft\s?gels?)\b/i.test(combined)) return 'softgels'
  if (/\b(gummies|gummy)\b/i.test(combined)) return 'gummies'
  if (/\b(syrup|şurup)\b/i.test(name)) return 'syrup'
  if (/\b(drops?|sprays?)\b/i.test(name)) return 'drops-spray'
  if (/\b(cream|ointment|gel)\b/i.test(name)) return 'ointments-creams'
  if (/\b(tablets?|lozenges?)\b/i.test(name)) return 'tablets'
  if (/\b(sachets?|vials?|twist.off|shots?)\b/i.test(name)) return 'vials-sachets'

  if (wellnessCategories.some(c => c.id === explicit)) return explicit
  if (wellnessCategories.some(c => c.id === legacy)) return legacy

  // The Collagen family must still be reachable via a dosage-form filter.
  if (group === 'collagen') {
    if (/\b(gummies|gummy)\b/.test(spec)) return 'gummies'
    if (/\b(capsules?)\b/.test(spec)) return 'capsules'
    if (/\b(powder|granules|effervescent)\b/.test(spec)) return 'effervescent-powders'
    if (/\b(serum|cream|face|skin)\b/.test(combined)) return 'medical-cosmetics'
    return 'vials-sachets'
  }
  if (group === 'herbal-oils') return 'drops-spray'
  if (group === 'honey-energetics') return 'honey-energetics'
  if (group === 'other') return 'medical-cosmetics'
  if (wellnessCategories.some(c => c.id === group)) return group
  return 'capsules'
}

const counts = computed(() =>
  Object.fromEntries(
    productTypes.map(c => [
      c.id,
      props.products.filter(
        p => ![22, 104, 151].includes(Number(p.id)) && getProductType(p) === c.id
      ).length
    ])
  )
)


const visible = computed(() => {
  let list = props.products.filter(p =>
    ![22, 104, 151].includes(Number(p.id)) &&
    (activeCategory.value === 'all' || getProductType(p) === activeCategory.value) &&
    (productType.value === 'all' || getProductType(p) === productType.value) &&
    `${p.name} ${p.brand} ${p.specification}`.toLowerCase()
      .includes(term.value.trim().toLowerCase())
  )
  if (sortBy.value === 'az' || sortBy.value === 'za') {
    list = [...list].sort((a, b) => sortBy.value === 'az'
      ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
  }
  return list
})

// On All Products, create visually separated, consecutive product families.
// Each product belongs to exactly one family; no duplication.
// Display size hierarchy based on the supplied sports catalog photograph:
// large pouches, large protein tubs, mid-size tubs, then smaller bottles.
// This ranks packaging appearance, not a verified physical size measurement.

const sportsPackagingOrder = [
  254, 255, 256, 260,
  261, 262, 263, 264,
  257, 258, 259,
  250, 251, 252, 253,
  265
]

const sportsRank = id => {
  const i = sportsPackagingOrder.indexOf(Number(id))
  return i < 0 ? 999 : i
}
// Keep the two bottles together, followed by the Power Pro box.
const energyOrder = [92, 93, 50]
const energyRank = id => {
  const i = energyOrder.indexOf(Number(id))
  return i < 0 ? 999 : i
}

const orderProducts = (items, type) => {
  if (type === 'sports-nutrition') {
    return [...items].sort((a, b) => sportsRank(a.id) - sportsRank(b.id))
  }
  if (type === 'honey-energetics') {
    return [...items].sort((a, b) =>
      energyRank(a.id) - energyRank(b.id) || a.name.localeCompare(b.name)
    )
  }
  return [...items].sort((a, b) => a.name.localeCompare(b.name))
}

const visibleGroups = computed(() => {
  if (sortBy.value !== 'featured' || activeCategory.value !== 'all' || productType.value !== 'all') {
    return visible.value.length ? [{ id:'sorted', label:'', items: sortBy.value === 'featured' && ['sports-nutrition', 'honey-energetics'].includes(activeCategory.value !== 'all' ? activeCategory.value : productType.value) ? orderProducts(visible.value, activeCategory.value !== 'all' ? activeCategory.value : productType.value) : visible.value }] : []
  }
  return displayGroups.map(type => ({
    id: type.id,
    label: type[props.lang] || type.en,
    items: orderProducts(visible.value.filter(p => getProductGroup(p) === type.id), type.id)
  })).filter(group => group.items.length)
})

function chooseCategory(category) {
  router.push({path:'/products', query:category==='all' ? {} : {category}})
  mobileFilters.value = false
}
function clearFilters() {
  term.value = ''
  productType.value = 'all'
  sortBy.value = 'featured'
  chooseCategory('all')
}
watch(() => route.query.category, () => { mobileFilters.value=false })
</script>

<template>
  <div class="pc-page" :dir="lang==='ar'?'rtl':'ltr'">
    <section class="pc-hero pc-hero--image pc-hero--carousel" @mouseenter="pauseHero" @mouseleave="playHero" @focusin="pauseHero" @focusout="playHero" aria-label="Product collections hero">
      <div class="pc-hero-slides" aria-hidden="true">
        <div v-for="(photo, index) in heroImages" :key="photo" class="pc-hero-slide" :class="{ 'is-active': heroIndex === index }" :style="{ backgroundImage: `url('${asset(photo)}')` }"></div>
      </div>
      <div class="pc-hero-shade" aria-hidden="true"></div>
      <div class="pc-container pc-hero-inner">
        <div class="pc-hero-text">
          <div class="pc-eyebrow"><span></span>{{ui.eyebrow}}</div>
          <h1>{{ui.a}} <em>{{ui.b}}</em></h1>
          <p>{{ui.intro}}</p>
         <div class="pc-hero-meta">
  <PackageCheck :size="18"/>

  {{ products.filter(p => ![22, 104, 151].includes(Number(p.id))).length }} {{ ui.results }}

  <span class="pc-meta-dot"></span>

  {{ productTypes.filter(t => counts[t.id] > 0).length }} {{ ui.browse }}
</div>
        </div>
        <div class="pc-hero-art" aria-hidden="true">
          <span class="pc-orbit pc-orbit-1"></span><span class="pc-orbit pc-orbit-2"></span>
          <div class="pc-hero-symbol">P<span>+</span></div>
          <small>THE NATURAL LIFE / EST. 2018</small>
        </div>
      </div>
      <div class="pc-hero-controls">
        <button type="button" class="pc-hero-control" :aria-label="lang==='ar'?'الصورة السابقة':lang==='tr'?'Önceki görsel':'Previous slide'" @click="previousHero();playHero()"><ChevronLeft :size="18" /></button>
        <div class="pc-hero-dots" role="group" :aria-label="lang==='ar'?'اختيار الصورة':lang==='tr'?'Slayt seç':'Choose slide'">
          <button v-for="(photo,index) in heroImages" :key="photo" type="button" class="pc-hero-dot" :class="{'is-active':heroIndex===index}" :aria-label="`Slide ${index+1}`" :aria-current="heroIndex===index ? 'true' : undefined" @click="selectHero(index)"></button>
        </div>
        <button type="button" class="pc-hero-control" :aria-label="lang==='ar'?'الصورة التالية':lang==='tr'?'Sonraki görsel':'Next slide'" @click="nextHero();playHero()"><ChevronRight :size="18" /></button>
      </div>
    </section>

    <section class="pc-container pc-content">
      <div class="pc-toolbar">
        <div class="pc-toolbar-badge"><Sparkles :size="15"/> PROHERB COLLECTIONS</div>
        <div class="pc-search"><Search :size="20"/><input v-model="term" :placeholder="ui.search" type="search" /></div>
<select v-model="productType" class="pc-select" :aria-label="ui.filter">
  <option value="all">
    {{ lang === 'ar' ? 'جميع التصنيفات' : lang === 'tr' ? 'Tüm Kategoriler' : 'All Categories' }}
  </option>

  <option
    v-for="type in productTypes.filter(t => counts[t.id] > 0)"
    :key="type.id"
    :value="type.id"
  >
    {{ type[lang] || type.en }}
  </option>
</select>
        <select v-model="sortBy" class="pc-select" :aria-label="ui.sort">
          <option value="featured">{{ui.featured}}</option><option value="az">{{ui.az}}</option><option value="za">{{ui.za}}</option>
        </select>
      </div>

      <div class="pc-layout">
        <aside class="pc-sidebar pc-categories-horizontal" aria-label="Product categories">
          <div class="pc-sidebar-title"><span>{{ui.browse}}</span><LayoutGrid :size="17"/></div>
          <button type="button" class="pc-category" :class="{'pc-category-active':activeCategory==='all'}" @click="chooseCategory('all')">
            <span class="pc-cat-main"><span class="pc-cat-icon pc-cat-icon--all"><LayoutGrid :size="22"/></span><span>{{ui.all}}</span></span><small>{{products.filter(p => ![22, 104, 151].includes(Number(p.id))).length}}</small>
          </button>
       
<button
  v-for="c in productTypes"
  :key="c.id"
  type="button"
  class="pc-category"
  :class="{
    'pc-category-active': activeCategory === c.id
  }"
  @click="chooseCategory(c.id)"
>
  <span class="pc-cat-main"><span class="pc-cat-icon" :style="{'--pc-cat-tint':categoryVisual(c.id).tint,'--pc-cat-ink':categoryVisual(c.id).ink}"><ProductMenuArtIcon v-if="specialCategoryIcon(c.id)" :kind="specialCategoryIcon(c.id)" :size="26"/><MedicationCategoryIcon v-else-if="medicationCategoryIcon(c.id)" :kind="medicationCategoryIcon(c.id)" :size="25"/><component v-else :is="categoryVisual(c.id).icon" :size="23" :stroke-width="1.8"/></span><span>{{ c[lang] || c.en }}</span></span>

  <small>{{ counts[c.id] }}</small>
</button>


        </aside>

        <div class="pc-results">
          <div class="pc-results-head">
            <div>
              <div class="pc-results-kicker">{{ui.eyebrow}}</div>
             <h2>
  {{
    activeCategory === 'all'
      ? ui.all
      : productTypes.find(c => c.id === activeCategory)?.[lang]
        || productTypes.find(c => c.id === activeCategory)?.en
  }}
</h2>
            </div>
            <span class="pc-results-number"><Boxes :size="16"/> {{visible.length}} {{ui.results}}</span>
          </div>
          <div v-if="visible.length" class="pc-group-collection">
            <section v-for="group in visibleGroups" :key="group.id" class="pc-product-group">
              <div v-if="group.label" class="pc-group-heading">
                <h3><span class="pc-group-dot"></span>{{ group.label }}</h3>
                <span>{{ group.items.length }} {{ ui.results }}</span>
              </div>
              <div class="pc-grid">
            <article v-for="p in group.items" :key="p.id" class="pc-card">
              <RouterLink :to="`/products/${p.slug}`" class="pc-card-media" :aria-label="p.name">
                <img :src="asset(p.image)" :alt="p.name" loading="lazy"/>
                <span class="pc-card-arrow"><ArrowUpRight :size="18"/></span>
              </RouterLink>
              <div class="pc-card-info">
                <span class="pc-brand">{{p.brand}}</span>
                <h3><RouterLink :to="`/products/${p.slug}`">{{p.name}}</RouterLink></h3>
                <div class="pc-spec">{{p.specification}}</div>
          
<div class="pc-card-footer">

  <span>
    {{
      productTypes.find(
        c => c.id === getProductType(p)
      )?.[lang] ||

      productTypes.find(
        c => c.id === getProductType(p)
      )?.en ||

      ''
    }}
  </span>

  <button
    type="button"
    @click="emit('quote', p.name)"
    :aria-label="ui.inquire"
  >
    <ArrowRight :size="19"/>
  </button>

</div>

              </div>
            </article>
              </div>
            </section>
          </div>
          <div v-else class="pc-empty">
            <PackageCheck :size="40" :stroke-width="1.3"/>
            <h3>{{ui.empty}}</h3><p>{{ui.emptySub}}</p>
            <button type="button" @click="clearFilters">{{ui.clear}} <ChevronRight :size="17"/></button>
          </div>
          <p class="pc-disclaimer">{{ui.note}}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Product families on All Products: preserves original cards and controls. */
.pc-group-collection { display:flex; flex-direction:column; gap:38px; }
.pc-product-group { min-width:0; }
.pc-group-heading { display:flex; align-items:baseline; justify-content:space-between; gap:12px; border-bottom:1px solid #dce8df; margin:0 0 18px; padding-bottom:12px; }
.pc-group-heading h3 { margin:0; font:500 clamp(21px,2.2vw,29px) Georgia,serif; color:#174837; }
.pc-group-heading span { font-size:11px; white-space:nowrap; color:#748b7b; }

/* Hero photo for the Products page; the asset() prop preserves the Vite base URL. */
.pc-page .pc-hero--image {
  position: relative;
  isolation: isolate;
  background-color: #103b2e;
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  min-height: 410px;
  display: flex;
  align-items: center;
}

.pc-page .pc-hero--image .pc-hero-inner {
  position: relative;
  z-index: 1;
  width: 100%;
}

.pc-page .pc-hero--image .pc-hero-text {
  position: relative;
  z-index: 2;
  text-shadow: 0 2px 15px rgba(0, 0, 0, .4);
}

.pc-page .pc-hero--image .pc-eyebrow { color: #eed7a5; }
.pc-page .pc-hero--image h1 { color: #fff; }
.pc-page .pc-hero--image h1 em { color: #e5c78c; }
.pc-page .pc-hero--image .pc-hero-text > p,
.pc-page .pc-hero--image .pc-hero-meta { color: #f5f7f3; }

/* Hide the old decorative P+ illustration so the photograph stays visible. */
.pc-page .pc-hero--image .pc-hero-art { display: none; }

@media (max-width: 700px) {
  .pc-page .pc-hero--image {
    min-height: 355px;
    background-position: center;
  }
  .pc-page .pc-hero--image .pc-hero-inner {
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

/* Products Hero — text positioning */
.pc-hero .pc-hero-text {
  position: relative;
  padding-left: clamp(35px, 6vw, 100px);
  padding-right: 35px;
}

/* Arabic: keep text aligned to the right */
.pc-page[dir="rtl"] .pc-hero .pc-hero-text {
  padding-left: 35px;
  padding-right: clamp(35px, 6vw, 100px);
  text-align: right;
}

/* Mobile */
@media (max-width: 768px) {
  .pc-hero .pc-hero-text {
    padding-left: 24px;
    padding-right: 24px;
  }

  .pc-page[dir="rtl"] .pc-hero .pc-hero-text {
    padding-left: 24px;
    padding-right: 24px;
  }
}


/* 2026 PROHERB products redesign. Aesthetic only: no grouping/filter logic changed. */
.pc-page { --pc-moss:#143f34; --pc-sand:#f8f6f0; background:linear-gradient(180deg,#fff 0,#fafbf7 580px,#f6f8f4 100%); }
.pc-page .pc-hero--carousel { min-height:clamp(430px,45vw,575px); position:relative; overflow:hidden; background:#183a31; isolation:isolate; }
.pc-hero-slides,.pc-hero-shade { position:absolute;inset:0; pointer-events:none; }
.pc-hero-slides { z-index:0; }
.pc-hero-slide { position:absolute;inset:0; opacity:0; transform:scale(1.045); background-position:center;background-size:cover; background-repeat:no-repeat; transition:opacity 1.05s ease,transform 6.5s ease; }
.pc-hero-slide.is-active { opacity:1;transform:scale(1); }
.pc-hero-shade { z-index:1; background:linear-gradient(90deg,rgba(7,30,25,.84),rgba(7,30,25,.61) 47%,rgba(7,30,25,.26)); }
.pc-page[dir="rtl"] .pc-hero-shade { background:linear-gradient(270deg,rgba(7,30,25,.85),rgba(7,30,25,.61) 47%,rgba(7,30,25,.26)); }
.pc-page .pc-hero--carousel .pc-hero-inner { position:relative;z-index:2;min-height:inherit;display:flex;align-items:center; }
.pc-page .pc-hero--carousel .pc-hero-text { max-width:760px; padding-top:75px;padding-bottom:100px; }
.pc-page .pc-hero--carousel h1 { max-width:850px; font-size:clamp(38px,4.5vw,67px);line-height:1.09;letter-spacing:-.035em; }
.pc-page .pc-hero--carousel .pc-hero-text > p { font-size:clamp(14px,1.3vw,17px);max-width:575px;line-height:1.75; }
.pc-hero-controls { position:absolute;z-index:4;bottom:25px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:11px;padding:7px 10px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.28);border-radius:99px;backdrop-filter:blur(14px); }
.pc-hero-control { height:31px;width:31px;border:0;border-radius:50%;color:white;display:grid;place-items:center;background:rgba(255,255,255,.16);cursor:pointer;transition:background .2s,transform .2s; }
.pc-hero-control:hover,.pc-hero-control:focus-visible {background:rgba(255,255,255,.36);transform:scale(1.05)}
.pc-hero-dots {display:flex;align-items:center;gap:7px;}
.pc-hero-dot {width:8px;height:8px;border:0;border-radius:9px;background:rgba(255,255,255,.48);padding:0;cursor:pointer;transition:width .3s,background .3s;}
.pc-hero-dot.is-active {width:27px;background:#f2d4a0;}
.pc-page .pc-content { padding-top:39px; padding-bottom:90px; }
.pc-page .pc-toolbar { position:relative;display:flex;align-items:center;gap:12px; flex-wrap:wrap; padding:27px 22px 20px; margin-bottom:28px; background:#fff; border-radius:22px;border:1px solid #e7ece6;box-shadow:0 13px 40px rgba(20,60,45,.055); }
.pc-toolbar-badge {display:flex;align-items:center;gap:7px;flex-basis:100%;font-weight:800;font-size:10px;letter-spacing:.16em;color:#b28850;margin-bottom:5px;}
.pc-page .pc-search { background:#f8faf8;border:1px solid #e1e9e2;border-radius:12px;transition:border-color .25s,box-shadow .25s; }
.pc-page .pc-search:focus-within {border-color:#a4bfaf;box-shadow:0 0 0 3px rgba(90,150,110,.10)}
.pc-page .pc-select { background-color:#f8faf8;border:1px solid #e1e9e2;border-radius:12px; }
.pc-page .pc-layout { align-items:start;gap:28px; }
.pc-page .pc-sidebar { background:linear-gradient(150deg,#fff 0%,#fcfdfb 100%);border:1px solid #e3ebe4;border-radius:21px;box-shadow:0 12px 32px rgba(25,58,41,.055);overflow:hidden;padding:15px; }
.pc-page .pc-sidebar-title { display:flex;align-items:center;justify-content:space-between;padding:16px 11px 19px;margin:0 0 9px;color:#204b3d;font-weight:800; }
.pc-page .pc-category { min-height:51px;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;border-radius:13px;border:1px solid transparent;margin:3px 0;padding:7px 10px;background:transparent;color:#35584b;text-align:start;transition:background .22s,border-color .22s,transform .22s,box-shadow .22s; }
.pc-page .pc-category:hover { background:#f5f8f4;border-color:#e4eae1;transform:translateX(3px); }
.pc-page[dir="rtl"] .pc-category:hover { transform:translateX(-3px); }
.pc-page .pc-category.pc-category-active {background:linear-gradient(100deg,#eff6ed,#f8f7ee);border-color:#bfd5c3;box-shadow:0 5px 12px rgba(32,79,48,.055);color:#174736;font-weight:800;}
.pc-cat-main {display:flex;align-items:center;gap:11px;min-width:0;line-height:1.35;}
.pc-cat-main>span:last-child {min-width:0;}
.pc-cat-icon {width:34px;height:34px;flex:0 0 34px;border-radius:11px;display:grid;place-items:center;background:var(--pc-cat-tint);color:var(--pc-cat-ink);}
.pc-cat-icon--all {--pc-cat-tint:#e7f3e9;--pc-cat-ink:#357a5e;}
.pc-page .pc-category small {flex:0 0 auto;padding:4px 7px;border-radius:8px;background:#f0f4ef;color:#729080;font-size:10px;font-variant-numeric:tabular-nums;}
.pc-page .pc-category-active small {background:white;color:#347052;}
.pc-page .pc-sidebar-note { margin:17px 8px 8px; padding-top:14px;border-top:1px solid #e8ede8;font-size:10px;line-height:1.7;color:#82918a; }
.pc-page .pc-results-head { padding:10px 0 22px;margin:0;display:flex;align-items:end;gap:16px;justify-content:space-between; }
.pc-page .pc-results-head h2 { font-size:clamp(28px,3vw,40px);line-height:1.1;color:#153d31;letter-spacing:-.025em; }
.pc-page .pc-results-number { display:inline-flex;align-items:center;gap:7px;padding:9px 12px;background:#eaf3eb;color:#37664b;border-radius:99px;font-size:11px;white-space:nowrap; }
.pc-page .pc-group-collection { gap:46px; }
.pc-page .pc-group-heading { align-items:center;border:0;margin:0 0 19px;padding:0 0 13px;border-bottom:1px solid #e0e9e0; }
.pc-page .pc-group-heading h3 {display:flex;gap:9px;align-items:center;font-size:clamp(20px,2vw,27px);color:#1b4a3c;}
.pc-group-dot {height:9px;width:9px;border-radius:50%;background:#d8ae75;box-shadow:0 0 0 5px #f5eada;flex:none;}
.pc-page .pc-grid {gap:18px;}
.pc-page .pc-card {position:relative;border:1px solid #e7ede7;background:#fff;border-radius:21px;overflow:hidden;box-shadow:0 6px 24px rgba(22,61,44,.045);transition:transform .32s ease,box-shadow .32s ease,border-color .32s ease;}
.pc-page .pc-card:hover {transform:translateY(-6px);box-shadow:0 20px 42px rgba(23,59,42,.12);border-color:#d1dfd1;}
.pc-page .pc-card-media {position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(circle at 50% 40%,#fff 5%,#f8faf7 72%,#f0f5ef 100%);}
.pc-page .pc-card-media::after {content:"";position:absolute;inset:auto 18% 9% 18%;height:12px;border-radius:50%;background:rgba(32,52,35,.055);filter:blur(11px);pointer-events:none;}
.pc-page .pc-card-media img {position:relative;z-index:1;object-fit:contain;transition:transform .45s ease,filter .35s;filter:drop-shadow(0 9px 11px rgba(28,55,38,.09));}
.pc-page .pc-card:hover .pc-card-media img {transform:scale(1.055) translateY(-3px);}
.pc-card-collection {position:absolute;z-index:3;left:13px;top:13px;padding:6px 9px;background:rgba(255,255,255,.91);border:1px solid #e8ede4;border-radius:99px;color:#a78859;letter-spacing:.08em;font-size:8px;font-weight:800;}
.pc-page[dir="rtl"] .pc-card-collection {left:auto;right:13px;}
.pc-page .pc-card-arrow {z-index:3;background:#fff;color:#375c49;box-shadow:0 4px 12px #173f2919;}
.pc-page .pc-card-info {padding:18px 19px 16px;}
.pc-page .pc-brand {font-size:10px;font-weight:800;letter-spacing:.08em;color:#ae8a55;}
.pc-page .pc-card-info h3 {font-size:clamp(15px,1.6vw,19px);line-height:1.36;color:#234638;}
.pc-page .pc-spec {color:#839087;font-size:12px;}
.pc-page .pc-card-footer {border-top:1px solid #edf0eb;margin-top:15px;padding-top:13px;}
.pc-page .pc-card-footer>span {color:#648171;font-size:10px;}
.pc-page .pc-card-footer button {background:#174a39;color:white;border-radius:12px;transition:background .25s,transform .25s;}
.pc-page .pc-card-footer button:hover {background:#b38c55;transform:translateX(2px);}
@media (max-width:900px) {
  .pc-page .pc-layout {gap:16px;}
  .pc-page .pc-toolbar {padding:19px 15px 16px;border-radius:16px;}
  .pc-page .pc-sidebar {border-radius:16px;}
}
@media (max-width:700px) {
  .pc-page .pc-hero--carousel {min-height:440px;}
  .pc-page .pc-hero--carousel .pc-hero-text {padding-top:66px;padding-bottom:105px;}
  .pc-hero-slide {background-position:center;}
  .pc-hero-shade {background:linear-gradient(90deg,rgba(7,30,25,.84),rgba(7,30,25,.57));}
  .pc-hero-controls {bottom:18px;}
  .pc-page .pc-content {padding-top:24px;}
  .pc-page .pc-grid {gap:11px;}
  .pc-card-collection {font-size:7px;padding:5px 7px;}
  .pc-page .pc-card-info {padding:13px 12px;}
  .pc-page .pc-results-head {align-items:start;flex-direction:column;gap:12px;}
}
@media (prefers-reduced-motion:reduce) {
  .pc-hero-slide,.pc-page .pc-card,.pc-page .pc-card-media img,.pc-page .pc-category {transition:none!important;}
}


/* Refined full-width category gallery: all existing category IDs remain unchanged. */
.pc-page .pc-layout {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  gap: 34px;
  width: 100%;
}
.pc-page .pc-categories-horizontal {
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  position: static !important;
  transform: none !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0;
  box-sizing: border-box;
  padding: 23px !important;
  background: #fff;
  border: 1px solid #e7eae3;
  border-radius: 24px;
  box-shadow: 0 10px 34px rgba(20,54,38,.05);
  display: grid !important;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 11px;
}
.pc-page .pc-categories-horizontal .pc-sidebar-title {
  grid-column: 1 / -1;
  margin: 0 0 3px;
  padding: 0 2px 13px;
  border-bottom: 1px solid #edf0e9;
  font-size: 17px;
}
.pc-page .pc-categories-horizontal .pc-category {
  width: 100%;
  min-width: 0;
  min-height: 79px;
  margin: 0;
  padding: 12px 12px;
  gap: 9px;
  border: 1px solid #e8eee8;
  border-radius: 16px;
  background: #fafcf9;
  font-size: 12px;
  text-align: start;
  box-shadow: none;
  transition: transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease;
}
.pc-page .pc-categories-horizontal .pc-category:hover {
  transform: translateY(-3px) !important;
  background: #fff;
  border-color: #b5d3bc;
  box-shadow: 0 9px 18px rgba(19,64,38,.075);
}
.pc-page .pc-categories-horizontal .pc-category.pc-category-active {
  background: #edf7ef;
  border-color: #81b395;
  box-shadow: inset 0 0 0 1px #b8d8c3;
}
.pc-page .pc-categories-horizontal .pc-cat-main { flex:1; min-width:0; gap:10px; font-weight:750; }
.pc-page .pc-categories-horizontal .pc-cat-icon {
  flex: 0 0 47px;
  width: 47px;
  height: 47px;
  border-radius: 13px;
  background: var(--pc-cat-tint);
  color: var(--pc-cat-ink);
}
.pc-page .pc-categories-horizontal .pc-category small {
  margin: 0;
  align-self: flex-start;
  background: #f0f2ef;
}
.pc-page .pc-results { width:100% !important; min-width:0; max-width:none !important; }

/* Some source product files contain an opaque white backdrop.
   Use a consistent white photo stage rather than an off-white gradient,
   so those baked-in white rectangles do not stand out. */
.pc-page .pc-card { background:#fff; }
.pc-page .pc-card-media {
  background: #fff !important;
  border-bottom: 1px solid #f0f2ef;
  isolation: isolate;
  overflow: hidden;
}
.pc-page .pc-card-media::before,
.pc-page .pc-card-media::after { display: none !important; }
.pc-page .pc-card-media img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  object-position: center;
  box-sizing: border-box;
  padding: 19px;
  background: #fff;
  filter: none !important;
  mix-blend-mode: normal;
}
.pc-page .pc-card:hover .pc-card-media img { transform: scale(1.035); }
.pc-page .pc-card-collection { display:none; }
.pc-page .pc-card-arrow { top:13px; right:13px; }
.pc-page[dir="rtl"] .pc-card-arrow { right:auto; left:13px; }

@media (max-width: 1100px) {
 .pc-page .pc-categories-horizontal {grid-template-columns:repeat(3,minmax(0,1fr));}
}
@media (max-width: 760px) {
 .pc-page .pc-categories-horizontal {grid-template-columns:repeat(2,minmax(0,1fr)); padding:15px !important; gap:9px;}
 .pc-page .pc-categories-horizontal .pc-category {min-height:76px;padding:9px; font-size:11px;}
 .pc-page .pc-categories-horizontal .pc-cat-icon {width:40px;height:40px;flex-basis:40px;}
 .pc-page .pc-categories-horizontal .pc-cat-main {gap:7px;}
 .pc-page .pc-categories-horizontal .pc-sidebar-title {font-size:15px;}
 .pc-page .pc-card-media img {padding:12px;}
}
@media (max-width: 390px) {
 .pc-page .pc-categories-horizontal .pc-category {font-size:10px;padding:7px;}
 .pc-page .pc-categories-horizontal .pc-cat-icon {width:34px;height:34px;flex-basis:34px;}
}

</style>
