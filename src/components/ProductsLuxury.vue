<script setup>
import { computed, ref, watch } from 'vue'
import { wellnessCategories } from '../wellnessCategories'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Search, SlidersHorizontal, ChevronRight, ArrowUpRight, X, PackageCheck, ArrowRight, LayoutGrid } from 'lucide-vue-next'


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

  lozenges: [54,63,67,69],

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
    <section
      class="pc-hero pc-hero--image"
      :style="{
        backgroundImage: `linear-gradient(90deg, rgba(5, 31, 24, .84) 0%, rgba(5, 31, 24, .62) 55%, rgba(5, 31, 24, .34) 100%), url('${asset('/images/product1.jpeg')}')`
      }"
    >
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
    </section>

    <section class="pc-container pc-content">
      <div class="pc-toolbar">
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
        <button type="button" class="pc-mobile-toggle" @click="mobileFilters=!mobileFilters"><SlidersHorizontal :size="18"/>{{ui.filter}}</button>
      </div>

      <div class="pc-layout">
        <aside class="pc-sidebar" :class="{'pc-sidebar-open':mobileFilters}">
          <div class="pc-sidebar-title"><span>{{ui.browse}}</span><LayoutGrid :size="17"/></div>
          <button type="button" class="pc-category" :class="{'pc-category-active':activeCategory==='all'}" @click="chooseCategory('all')">
            <span>{{ui.all}}</span><small>{{products.filter(p => ![22, 104, 151].includes(Number(p.id))).length}}</small>
          </button>
       
<button
  v-for="c in productTypes.filter(t => counts[t.id] > 0)"
  :key="c.id"
  type="button"
  class="pc-category"
  :class="{
    'pc-category-active': activeCategory === c.id
  }"
  @click="chooseCategory(c.id)"
>
  <span>{{ c[lang] || c.en }}</span>

  <small>{{ counts[c.id] }}</small>
</button>

          <p class="pc-sidebar-note">{{ui.note}}</p>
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
            <span class="pc-results-number">{{visible.length}} {{ui.results}}</span>
          </div>
          <div v-if="visible.length" class="pc-group-collection">
            <section v-for="group in visibleGroups" :key="group.id" class="pc-product-group">
              <div v-if="group.label" class="pc-group-heading">
                <h3>{{ group.label }}</h3>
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

</style>
