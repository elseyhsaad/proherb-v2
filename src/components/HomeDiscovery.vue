<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight, Sparkles, Layers3, Globe2, BookOpen, ShieldCheck } from 'lucide-vue-next'

const props = defineProps({
  lang: { type: String, default: 'en' },
  products: { type: Array, required: true },
  asset: { type: Function, required: true },
  mode: { type: String, default: 'discover' }
})

const labels = {
  en: {
    eyebrow:'EXPLORE PROHERB', title:'Discover your next essential.', intro:'Explore our collection through thoughtfully curated product families.', all:'Explore all products',
    category:'Explore collections', featuredEyebrow:'THE SIGNATURE EDIT', featured:'Selected from our portfolio.', featuredCopy:'Discover a closer look at a selection of PROHERB products. Choose a product to explore its details.', view:'Discover product', selection:'Selected products',
    categories:['Vitamins & Tablets','Gummies','Softgel Collection','Sports Nutrition','Family Syrups','Honey & Botanicals'],
    knowledge:'THE WELLNESS NOTEBOOK', knowledgeTitle:'A little knowledge goes a long way.', knowledgeCopy:'A simple introduction to familiar ingredients and product formats. Explore the portfolio to see individual product details.',
    learn:['What is omega-3?','What is vitamin D?','Why product form matters'],
    learnBody:['Omega-3 describes a group of fatty acids. Product types and compositions can vary.','Vitamin D is a fat-soluble vitamin. The amounts and forms vary by product.','Softgels, tablets, liquids and powders are different delivery formats. Always refer to an individual product label.'],
    learnTags:['INGREDIENT GUIDE','INGREDIENT GUIDE','PRODUCT GUIDE'], commitment:'OUR APPROACH', commitmentTitle:'A diverse portfolio. A clear purpose.', commitmentBody:'PROHERB brings together products across nutrition, botanicals and personal care, with a focus on clear information and international partnership.',about:'Discover our story', note:'General educational information, not product-specific use instructions.'
  },
  ar: {
    eyebrow:'اكتشف PROHERB', title:'اكتشف مجموعاتنا المميزة.', intro:'تصفّح منتجاتنا من خلال مجموعات واضحة ومتنوعة تناسب اهتماماتك.', all:'تصفّح جميع المنتجات',
    category:'استكشف المجموعات', featuredEyebrow:'منتجات مختارة', featured:'مختارات من مجموعتنا.', featuredCopy:'تعرّف عن قرب على مجموعة من منتجات PROHERB، واختر أي منتج لعرض تفاصيله.', view:'اكتشف المنتج', selection:'منتجات مختارة',
    categories:['الفيتامينات والأقراص','الحلوى الجيلاتينية','كبسولات سوفت جيل','التغذية الرياضية','شرابات العائلة','العسل والمستخلصات'],
    knowledge:'مفكرة العناية', knowledgeTitle:'معلومات بسيطة، معرفة أوضح.', knowledgeCopy:'تعريف مبسط ببعض المكونات والأشكال المختلفة للمنتجات. تعرّف على تفاصيل كل منتج داخل الكتالوغ.',
    learn:['ما هو أوميغا 3؟','ما هو فيتامين D؟','لماذا يختلف شكل المنتج؟'],
    learnBody:['أوميغا 3 اسم لمجموعة من الأحماض الدهنية، وتختلف تركيبات المنتجات وأشكالها.','فيتامين D من الفيتامينات القابلة للذوبان في الدهون، وتختلف أشكاله وكمياته حسب المنتج.','توجد أشكال متعددة مثل الكبسولات والأقراص والسوائل والمساحيق. تُراجع معلومات كل منتج من ملصقه الخاص.'],
    learnTags:['دليل المكونات','دليل المكونات','دليل المنتجات'], commitment:'نهجنا', commitmentTitle:'منتجات متنوعة. رؤية واضحة.', commitmentBody:'تجمع PROHERB مجموعات من منتجات التغذية والمستخلصات والعناية الشخصية، مع الاهتمام بوضوح المعلومات وبناء الشراكات الدولية.',about:'تعرّف على قصتنا', note:'معلومات تثقيفية عامة وليست تعليمات استخدام لمنتج محدد.'
  },
  tr: {
    eyebrow:'PROHERB’İ KEŞFEDİN', title:'Size uygun koleksiyonu keşfedin.', intro:'Ürün portföyümüzü özenle düzenlenmiş kategoriler üzerinden keşfedin.', all:'Tüm ürünleri keşfet',
    category:'Koleksiyonları keşfedin', featuredEyebrow:'ÖZEL SEÇKİ', featured:'Portföyümüzden seçtiklerimiz.', featuredCopy:'PROHERB ürünlerinden bir seçkiyi yakından inceleyin. Ürün detaylarına ulaşmak için seçim yapın.', view:'Ürünü keşfet', selection:'Seçili ürünler',
    categories:['Vitaminler ve Tabletler','Gummy Ürünler','Softgel Koleksiyonu','Sporcu Beslenmesi','Aile Şurupları','Bal ve Bitkisel Ürünler'],
    knowledge:'SAĞLIKLI YAŞAM NOTLARI', knowledgeTitle:'Küçük bilgiler, daha net seçimler.', knowledgeCopy:'Yaygın bileşenler ve ürün formları hakkında kısa bilgiler. Her ürünün ayrıntılarını katalogda görebilirsiniz.',
    learn:['Omega-3 nedir?','D vitamini nedir?','Ürün formu neden önemlidir?'],
    learnBody:['Omega-3, bir yağ asidi grubunu tanımlar. Ürünlerin türleri ve içerikleri farklı olabilir.','D vitamini yağda çözünen bir vitamindir. Ürüne göre formu ve miktarı değişebilir.','Softgel, tablet, sıvı ve tozlar farklı sunum biçimleridir. Her zaman ürünün kendi etiketini inceleyin.'],
    learnTags:['BİLEŞEN REHBERİ','BİLEŞEN REHBERİ','ÜRÜN REHBERİ'], commitment:'YAKLAŞIMIMIZ', commitmentTitle:'Geniş ürün yelpazesi. Net bir amaç.', commitmentBody:'PROHERB, beslenme, bitkisel içerikler ve kişisel bakım alanlarında ürünler sunarken açık bilgiye ve uluslararası iş ortaklıklarına önem verir.',about:'Hikâyemizi keşfedin', note:'Genel bilgilendirme amaçlıdır; herhangi bir ürünün kullanım talimatı değildir.'
  }
}
const t = computed(() => labels[props.lang] || labels.en)
const motionReady = ref(false)
const cardImage = (path) => props.asset(path)

const categoryCards = [
  { id:'tablets', image:'/products/c13.webp', tone:'sand', size:'large' },
  { id:'gummies', image:'/products/c26.webp', tone:'rose', size:'small' },
  { id:'softgels', image:'/products/c01.webp', tone:'mist', size:'small' },
  { id:'sports-nutrition', image:'/products/c254.webp', tone:'forest', size:'large' },
  { id:'syrup', image:'/products/c06.webp', tone:'blue', size:'small' },
  { id:'honey-energetics', image:'/products/c70.webp', tone:'honey', size:'small' }
]

let observer
onMounted(() => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  motionReady.value = true
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
  }, { threshold: 0.1 })
  document.querySelectorAll('.hd-reveal').forEach(el => observer.observe(el))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="hd-root" :class="{ 'hd-motion': motionReady }" :dir="lang === 'ar' ? 'rtl' : 'ltr'">
    <template v-if="mode === 'discover'">
      <section class="hd-categories hd-section" aria-label="Product collections">
        <div class="hd-container">
          <div class="hd-heading hd-reveal">
            <div>
              <span class="hd-kicker"><span></span>{{ t.eyebrow }}</span>
              <h2>{{ t.title }}</h2>
              <p>{{ t.intro }}</p>
            </div>
            <RouterLink class="hd-text-link" to="/products">{{ t.all }} <ArrowUpRight :size="17"/></RouterLink>
          </div>
          <div class="hd-categories-grid">
            <RouterLink v-for="(card,i) in categoryCards" :key="card.id" :to="{ path:'/products',query:{category:card.id} }"
              class="hd-cat-card hd-reveal" :class="['hd-tone-' + card.tone, 'hd-size-' + card.size]" :style="{ '--d': `${i*55}ms` }">
              <span class="hd-cat-top">{{ String(i+1).padStart(2,'0') }} / {{ t.category }}</span>
              <h3>{{ t.categories[i] }}</h3>
              <img :src="cardImage(card.image)" :alt="t.categories[i]" loading="lazy" />
              <span class="hd-round-arrow"><ArrowUpRight :size="19"/></span>
            </RouterLink>
          </div>
        </div>
      </section>

      
    </template>

    <template v-else-if="mode === 'insights'">
      <section class="hd-commitment hd-section">
        <div class="hd-container hd-commitment-inner hd-reveal">
          <div class="hd-commitment-intro">
            <span class="hd-kicker hd-kicker--light"><span></span>{{ t.commitment }}</span>
            <h2>{{ t.commitmentTitle }}</h2>
            <p>{{ t.commitmentBody }}</p>
            <RouterLink to="/about" class="hd-light-link">{{ t.about }} <ArrowUpRight :size="17"/></RouterLink>
          </div>
          <div class="hd-commitment-art" aria-hidden="true">
            <div class="hd-commitment-circle hd-c1"><Sparkles :size="30" :stroke-width="1.3"/></div>
            <div class="hd-commitment-circle hd-c2"><Layers3 :size="42" :stroke-width="1.1"/></div>
            <div class="hd-commitment-circle hd-c3"><Globe2 :size="32" :stroke-width="1.2"/></div>
            <span>THE NATURAL LIFE</span>
          </div>
        </div>
      </section>
      <section class="hd-notebook hd-section">
        <div class="hd-container">
          <div class="hd-heading hd-reveal">
            <div>
              <span class="hd-kicker"><span></span>{{ t.knowledge }}</span>
              <h2>{{ t.knowledgeTitle }}</h2>
              <p>{{ t.knowledgeCopy }}</p>
            </div>
            <BookOpen :size="35" :stroke-width="1.1" class="hd-notebook-icon"/>
          </div>
          <div class="hd-notebook-grid">
            <article v-for="(item,i) in t.learn" :key="i" class="hd-note-card hd-reveal" :style="{ '--d': `${i*75}ms` }">
              <span>{{ t.learnTags[i] }} / 0{{i+1}}</span>
              <h3>{{ item }}</h3>
              <p>{{ t.learnBody[i] }}</p>
              <div class="hd-note-rule"><ShieldCheck :size="17"/></div>
            </article>
          </div>
          <p class="hd-note-disclaimer">{{ t.note }}</p>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.hd-root{--hd-green:#0b3a30;--hd-ink:#123f35;--hd-gold:#b79051;--hd-muted:#70827b;color:var(--hd-ink);font-family:inherit}
.hd-container{width:min(1260px,calc(100% - 90px));margin-inline:auto}
.hd-section{padding-block:88px}
.hd-heading{display:flex;align-items:end;justify-content:space-between;gap:28px;margin-bottom:35px}
.hd-kicker{display:flex;align-items:center;gap:11px;color:#97723c;font-size:10px;font-weight:800;letter-spacing:.17em;text-transform:uppercase}
.hd-kicker>span{width:27px;height:2px;background:var(--hd-gold);display:inline-block;flex:none}
.hd-heading h2,.hd-commitment h2{font-family:'Playfair Display',Georgia,serif;font-size:clamp(31px,3.7vw,53px);font-weight:600;line-height:1.12;letter-spacing:-.04em;margin:15px 0 12px}
.hd-heading p{font-size:14px;line-height:1.75;color:var(--hd-muted);max-width:580px;margin:0}
.hd-text-link,.hd-light-link{display:inline-flex;align-items:center;gap:9px;font-size:12px;font-weight:800;white-space:nowrap}
.hd-text-link:hover{color:#a7782d}
.hd-categories{background:linear-gradient(180deg,#fff 0%,#f8faf7 100%)}
.hd-categories-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.hd-cat-card{position:relative;display:flex;flex-direction:column;min-height:255px;border-radius:16px;overflow:hidden;padding:24px;border:1px solid #153e3020;transition:transform .3s,box-shadow .3s;isolation:isolate}
.hd-cat-card:hover{transform:translateY(-5px);box-shadow:0 20px 36px #183d3022}
.hd-cat-card.hd-size-large{grid-column:span 2;min-height:315px}
.hd-cat-top{font-size:10px;font-weight:700;letter-spacing:.12em;opacity:.72;position:relative;z-index:2}
.hd-cat-card h3{font:600 clamp(19px,2vw,29px)/1.17 'Playfair Display',Georgia,serif;position:relative;z-index:2;max-width:55%;margin:15px 0 0}
.hd-cat-card img{position:absolute;right:6%;bottom:7px;height:80%;width:48%;object-fit:contain;filter:drop-shadow(0 10px 14px #153b3129);transition:transform .45s;z-index:1}
.hd-cat-card:hover img{transform:translateY(-8px) rotate(-2deg)}
.hd-cat-card.hd-size-small img{height:72%;width:53%;right:1%}
.hd-round-arrow{position:absolute;bottom:22px;left:24px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fff9;border:1px solid #16432f20;z-index:3}
.hd-tone-sand{background:#eee9dd}.hd-tone-rose{background:#f7ebeb}.hd-tone-mist{background:#e6f0ed}.hd-tone-forest{background:#174b3d;color:#f4f4ee}.hd-tone-blue{background:#e7eef4}.hd-tone-honey{background:#f3ead6}
.hd-tone-forest .hd-round-arrow{color:#143c31}
.hd-commitment{padding-block:70px;background:#103d32;color:#fff;position:relative;overflow:hidden}
.hd-commitment-inner{display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:30px}
.hd-kicker--light{color:#d8bc82}.hd-commitment-intro{max-width:610px;padding-block:22px}
.hd-commitment h2{color:#fff;margin:19px 0}.hd-commitment p{font-size:14px;line-height:1.8;color:#cedfd6;max-width:540px}
.hd-light-link{color:#edcd8d;border-bottom:1px solid #c7a565;padding-bottom:7px;margin-top:17px}
.hd-commitment-art{height:260px;position:relative;display:grid;place-items:center}
.hd-commitment-art::before{content:'';height:280px;width:280px;border:1px solid #ffffff30;border-radius:50%;position:absolute}
.hd-commitment-circle{position:absolute;border:1px solid #e1c88770;border-radius:50%;display:grid;place-items:center;color:#dec58f;background:#255c4d;box-shadow:0 12px 32px #0002}
.hd-c1{width:90px;height:90px;top:4px;left:22%}.hd-c2{width:145px;height:145px;right:10%;top:46px}.hd-c3{width:80px;height:80px;left:26%;bottom:6px}
.hd-commitment-art>span{position:absolute;bottom:-10px;font-size:10px;letter-spacing:.3em;color:#c2d9c75e}
.hd-notebook{background:#fafbf8}
.hd-notebook-icon{color:#b59053;flex-shrink:0}
.hd-notebook-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}
.hd-note-card{background:#fff;border:1px solid #e2e8e2;border-radius:15px;padding:32px;min-height:245px;display:flex;flex-direction:column;transition:transform .3s,box-shadow .3s}
.hd-note-card:hover{transform:translateY(-4px);box-shadow:0 12px 30px #173d3112}
.hd-note-card>span{color:#b08d53;font-size:10px;letter-spacing:.14em;font-weight:800}.hd-note-card h3{font:600 25px/1.22 'Playfair Display',Georgia,serif;margin:22px 0 14px}.hd-note-card>p{font-size:13px;line-height:1.8;color:#647a70;margin:0}
.hd-note-rule{display:flex;justify-content:end;margin-top:auto;padding-top:22px;color:#a88b5b}
.hd-note-disclaimer{margin:19px 0 0;color:#87948d;font-size:11px}
@media(min-width:901px){.hd-motion .hd-reveal{opacity:0;transform:translateY(19px);transition:opacity .65s ease,transform .65s ease;transition-delay:var(--d,0ms)}.hd-motion .hd-reveal.is-visible{opacity:1;transform:translateY(0)}}
[dir='rtl'] .hd-cat-card img{right:auto;left:4%}[dir='rtl'] .hd-round-arrow{left:auto;right:24px}[dir='rtl'] .hd-stage-mark{left:auto;right:23px}
@media(max-width:900px){.hd-container{width:min(100% - 38px,720px)}.hd-section{padding-block:65px}.hd-categories-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hd-cat-card.hd-size-large{grid-column:span 2}.hd-featured-stage{grid-template-columns:1fr}.hd-product-copy{padding:35px}.hd-product-visual{min-height:340px}.hd-product-visual>img{max-height:300px}.hd-commitment-inner{grid-template-columns:1fr}.hd-commitment-art{height:190px}.hd-notebook-grid{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.hd-container{width:calc(100% - 30px)}.hd-section{padding-block:54px}.hd-heading{align-items:start;flex-direction:column;gap:17px}.hd-heading h2{font-size:35px}.hd-categories-grid{gap:10px}.hd-cat-card,.hd-cat-card.hd-size-large{padding:16px;min-height:225px}.hd-cat-card.hd-size-large{min-height:255px}.hd-cat-card h3{font-size:21px;max-width:63%}.hd-cat-card.hd-size-small h3{font-size:18px;max-width:85%}.hd-cat-card.hd-size-small img{height:57%;width:65%;right:-6%}.hd-cat-card.hd-size-large img{height:75%}.hd-round-arrow{width:30px;height:30px;bottom:13px;left:15px}[dir='rtl'] .hd-round-arrow{right:15px}.hd-product-visual{min-height:285px}.hd-product-visual>img{max-height:245px}.hd-product-copy{padding:27px 22px}.hd-product-copy h3{font-size:35px}.hd-product-switch button{width:48px;height:55px}.hd-commitment{padding-block:55px}.hd-commitment-art{display:none}.hd-notebook-grid{grid-template-columns:1fr}.hd-note-card{min-height:205px;padding:25px}}
@media(prefers-reduced-motion:reduce){.hd-root *{animation:none!important;transition:none!important}}
</style>
