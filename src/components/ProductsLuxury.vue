<script setup>
import { computed, ref, watch } from 'vue'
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

const productTypes = [
  {
    id: 'syrup',
    en: 'Syrup',
    ar: 'شراب',
    tr: 'Şuruplar'
  },
  {
    id: 'drops-spray',
    en: 'Drops & Spray',
    ar: 'قطرات وبخاخات',
    tr: 'Damla ve Sprey'
  },
  {
    id: 'vials-sachets',
    en: 'Vials, Twist-off & Sachets',
    ar: 'أمبولات وأكياس',
    tr: 'Flakon, Twist-off ve Saşe'
  },
  {
    id: 'effervescent-powders',
    en: 'Effervescents & Powders',
    ar: 'فوّار ومساحيق',
    tr: 'Efervesan ve Tozlar'
  },
  {
    id: 'tablets',
    en: 'Tablets',
    ar: 'أقراص',
    tr: 'Tabletler'
  },
  {
    id: 'capsules',
    en: 'Capsules',
    ar: 'كبسولات',
    tr: 'Kapsüller'
  },
  {
    id: 'softgels',
    en: 'Soft Gel Capsules',
    ar: 'كبسولات جيلاتينية',
    tr: 'Yumuşak Kapsüller'
  },
  {
    id: 'ointments-creams',
    en: 'Ointments & Creams',
    ar: 'مراهم وكريمات',
    tr: 'Merhem ve Kremler'
  },
  {
    id: 'gummies',
    en: 'Gummies',
    ar: 'غاميز',
    tr: 'Çiğnenebilir Gummies'
  },
  {
    id: 'honey-energetics',
    en: 'Honey & Energetics',
    ar: 'العسل ومنتجات الطاقة',
    tr: 'Bal ve Enerji Ürünleri'
  },
  {
    id: 'medical-cosmetics',
    en: 'Medical Cosmetics',
    ar: 'مستحضرات التجميل الطبية',
    tr: 'Medikal Kozmetik'
  }
]



const productTypeIds = {

  syrup: [
    5,6,7,8,9,10,11,12,116
  ],

  'drops-spray': [
    18,37,48,51,65,79,83,99,107,113,119,127
  ],

  'vials-sachets': [
    19,20,31,58,88,105,128
  ],

  'effervescent-powders': [
    14,22,62,86,89,106
  ],

  tablets: [
    4,13,15,16,21,39,54,55,56,57,
    63,67,68,69,81,82,97,110,125
  ],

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

function getProductType(product) {
  return productTypeLookup[Number(product.id)] || null
}


const counts = computed(() =>
  Object.fromEntries(
    productTypes.map(c => [
      c.id,
      props.products.filter(
        p => getProductType(p) === c.id
      ).length
    ])
  )
)


const visible = computed(() => {

  let list = props.products.filter(p =>

    // تصنيف القائمة اليسارية
    (
      activeCategory.value === 'all' ||
      getProductType(p) === activeCategory.value
    ) &&

    // فلتر أنواع المنتجات العلوي
    (
      productType.value === 'all' ||
      getProductType(p) === productType.value
    ) &&

    // البحث باسم المنتج أو العلامة
    `${p.name} ${p.brand} ${p.specification}`
      .toLowerCase()
      .includes(term.value.trim().toLowerCase())

  )

  // ترتيب المنتجات
  if (sortBy.value !== 'featured') {

    list = [...list].sort((a, b) =>
      sortBy.value === 'az'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )

  }

  return list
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

  {{ products.length }} {{ ui.results }}

  <span class="pc-meta-dot"></span>

  {{ productTypes.length }} {{ ui.browse }}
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
    {{ lang === 'ar' ? 'جميع أنواع المنتجات' : lang === 'tr' ? 'Tüm Ürün Türleri' : 'All Product Types' }}
  </option>

  <option
    v-for="type in productTypes"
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
            <span>{{ui.all}}</span><small>{{products.length}}</small>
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
          <div v-if="visible.length" class="pc-grid">
            <article v-for="p in visible" :key="p.id" class="pc-card">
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
