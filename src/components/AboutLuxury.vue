<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowDown, ArrowUpRight, ArrowRight, MoveUpRight, Leaf, Sparkles, Fingerprint, HeartHandshake } from 'lucide-vue-next'

// Drop-in replacement for src/components/AboutLuxury.vue.
// App.vue already supplies :lang and @quote.
const props = defineProps({ lang: { type: String, default: 'en' } })
const emit = defineEmits(['quote'])
const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
// Editorial photos previously selected for The Art of Detail.
// For self-hosting, download each photo and replace these URLs with asset('/images/...').
const detailPhotos = {
  nature: 'https://images.unsplash.com/photo-1526905105306-42bcc027c929?auto=format&fit=crop&w=1200&q=85',
  finish: 'https://images.unsplash.com/photo-1793539267097-48798960eed1?auto=format&fit=crop&w=1200&q=85',
  colors: asset('/images/honey.png')
}
const root = ref(null)
const activePrinciple = ref(0)
const reduceMotion = ref(false)
let observer

const copy = {
  en: {
    meta: 'THE WORLD OF PROHERB / EST. 2018',
    heroLine1: 'Not just', heroLine2: 'a name.', heroLine3: 'A nature.',
    heroDescription: 'An identity shaped by natural inspiration, considered details and a desire to connect people through meaningful products.',
    scroll: 'SCROLL TO DISCOVER', chapter: 'CHAPTER',
    identityKicker: '01 / THE SIGNATURE', identityTitle: 'Every identity begins with a belief.',
    identityBody: 'At PROHERB, nature is more than a visual motif. It is the starting point for how we think about our product family, our presentation and the way our brand meets the world.',
    identityNote: 'THE NATURAL LIFE',
    nameKicker: '02 / BEHIND THE NAME', nameTitle: 'A name you recognize. A signature you remember.',
    nameBody: 'A distinctive leaf, a confident wordmark and a visual language designed to connect many expressions under one recognizable identity.',
    logoCaption: 'OUR ORIGINAL MARK · PRESERVED WITH CARE',
    detailsKicker: '03 / THE ART OF DETAIL', detailsTitle: 'Look closer.', detailsIntro: 'Sometimes the smallest decisions leave the strongest impression.',
    detail1: 'Nature in focus', detail1Body: 'Botanical inspiration in the textures, forms and compositions of the brand.',
    detail2: 'A thoughtful finish', detail2Body: 'Careful spacing, light and contrast bring clarity to every visual expression.',
    detail3: 'A family of colors', detail3Body: 'Distinct product colors, connected through a consistent PROHERB visual identity.',
    dnaKicker: '04 / OUR DESIGN DNA', dnaTitle: 'One identity. Many expressions.',
    dnaIntro: 'Explore the three ideas that guide the visual world of PROHERB.',
    dna: [
      { name: 'Nature', headline: 'Nature is the starting point.', detail: 'Botanical cues, gentle organic forms and a grounded visual language.' },
      { name: 'Detail', headline: 'The smallest choices matter.', detail: 'Refined finishes, balanced composition and thoughtful presentation.' },
      { name: 'Identity', headline: 'Difference can still belong.', detail: 'Every product keeps its own personality while remaining part of one recognizable family.' }
    ],
    manifestoKicker: '05 / WHAT WE BELIEVE', manifesto1: 'Inspired by nature.', manifesto2: 'Defined by detail.', manifesto3: 'Connected by trust.',
    manifestoFoot: 'Not a promise of perfection. A direction that shapes the way we present our brand.',
    humanKicker: '06 / BEYOND THE LABEL', humanTitle: 'More than products. Human connections.',
    humanBody: 'A brand takes shape through conversations, collaboration and relationships that continue beyond a single introduction. Our focus is on being clear, approachable and consistent in the way we work with people.',
    humanPoint1: 'Open communication', humanPoint2: 'Thoughtful collaboration', humanPoint3: 'Long-term perspective',
    outroKicker: '', outroTitle: 'The Natural Life.', outroSub: 'The PROHERB way.',
    outroText: 'Continue exploring the world behind our identity.', products: 'Discover the Collection', contact: 'Start a Conversation',
    imageNature: 'Close-up of botanical inspiration', imageDetail: 'Laboratory details', imagePeople: 'Nature-inspired PROHERB visual',
  },
  ar: {
    meta: 'عالم بروهيرب / تأسست عام 2018',
    heroLine1: 'لسنا مجرد', heroLine2: 'اسم.', heroLine3: 'بل هوية.',
    heroDescription: 'هوية تلهمها الطبيعة، وتصوغها التفاصيل، ورغبة في وصل الناس من خلال منتجات ذات معنى.',
    scroll: 'مرّر لتكتشف', chapter: 'الفصل',
    identityKicker: '01 / بصمتنا', identityTitle: 'كل هوية تبدأ بفكرة نؤمن بها.',
    identityBody: 'في PROHERB، الطبيعة ليست مجرد عنصر بصري. إنها نقطة انطلاقنا في التفكير بعائلة منتجاتنا وطريقة تقديمها وكيفية حضور علامتنا أمام العالم.',
    identityNote: 'الحياة الطبيعية',
    nameKicker: '02 / ما وراء الاسم', nameTitle: 'اسم تعرفه. وبصمة تتذكرها.',
    nameBody: 'ورقة نباتية مميزة، وشعار واضح، ولغة بصرية تجمع تعبيرات متعددة ضمن هوية واحدة يسهل التعرف عليها.',
    logoCaption: 'شعارنا الأصلي · نحافظ عليه كما هو',
    detailsKicker: '03 / فن التفاصيل', detailsTitle: 'اقترب أكثر.', detailsIntro: 'أحياناً تترك القرارات الصغيرة الأثر الأكبر.',
    detail1: 'الطبيعة في الصورة', detail1Body: 'إلهام نباتي يظهر في خامات العلامة وأشكالها وتكويناتها.',
    detail2: 'لمسات مدروسة', detail2Body: 'توازن المساحات والإضاءة والتباين يمنح كل تصميم وضوحاً ورقياً.',
    detail3: 'عائلة من الألوان', detail3Body: 'لكل منتج لونه الخاص، مع هوية بصرية موحدة تجمع عائلة PROHERB.',
    dnaKicker: '04 / جوهر هويتنا', dnaTitle: 'هوية واحدة. تعبيرات متعددة.',
    dnaIntro: 'اكتشف المبادئ الثلاثة التي تشكّل العالم البصري لـ PROHERB.',
    dna: [
      { name: 'الطبيعة', headline: 'الطبيعة هي البداية.', detail: 'إيحاءات نباتية وأشكال عضوية ناعمة ولغة بصرية راسخة.' },
      { name: 'التفاصيل', headline: 'الاختيارات الصغيرة تصنع الفرق.', detail: 'لمسات راقية وتكوين متوازن وعرض مدروس.' },
      { name: 'الهوية', headline: 'التنوّع لا يلغي الانتماء.', detail: 'لكل منتج شخصيته المستقلة ضمن عائلة واحدة يسهل تمييزها.' }
    ],
    manifestoKicker: '05 / ما نؤمن به', manifesto1: 'تُلهمنا الطبيعة.', manifesto2: 'تميّزنا التفاصيل.', manifesto3: 'وتجمعنا الثقة.',
    manifestoFoot: 'ليست وعوداً بالكمال، بل اتجاه يرسم الطريقة التي نقدّم بها علامتنا.',
    humanKicker: '06 / ما وراء العبوة', humanTitle: 'أكثر من منتجات. علاقات إنسانية.',
    humanBody: 'تتشكّل العلامة من الحوارات والتعاون والعلاقات التي تتجاوز التعارف الأول. نحرص على الوضوح وسهولة التواصل والاستمرارية في تعاملنا مع الناس.',
    humanPoint1: 'تواصل واضح', humanPoint2: 'تعاون مدروس', humanPoint3: 'نظرة طويلة الأمد',
    outroKicker: 'بصمة PROHERB', outroTitle: 'The Natural Life.', outroSub: 'هذه طريقتنا في PROHERB.',
    outroText: 'اكتشف المزيد من عالم علامتنا.', products: 'استكشف المنتجات', contact: 'ابدأ بالتواصل',
    imageNature: 'تفاصيل مستوحاة من الطبيعة', imageDetail: 'تفاصيل من المختبر', imagePeople: 'عالم بصري مستوحى من الطبيعة',
  },
  tr: {
    meta: 'PROHERB DÜNYASI / 2018’DEN BERİ',
    heroLine1: 'Sadece', heroLine2: 'bir isim değil.', heroLine3: 'Bir kimlik.',
    heroDescription: 'Doğadan ilham alan, özenli detaylarla şekillenen ve anlamlı ürünlerle insanları buluşturmayı amaçlayan bir kimlik.',
    scroll: 'KEŞFETMEK İÇİN KAYDIR', chapter: 'BÖLÜM',
    identityKicker: '01 / İMZAMIZ', identityTitle: 'Her kimlik bir inançla başlar.',
    identityBody: 'PROHERB için doğa yalnızca görsel bir motif değildir. Ürün ailemize, sunumumuza ve markamızın dünyayla buluşmasına yaklaşımımızın başlangıç noktasıdır.',
    identityNote: 'THE NATURAL LIFE',
    nameKicker: '02 / İSMİN ARDINDA', nameTitle: 'Tanıdığınız bir isim. Hatırladığınız bir imza.',
    nameBody: 'Ayırt edici bir yaprak, güçlü bir logo ve birçok farklı ifadeyi tek ve tanınabilir kimlikte buluşturan görsel bir dil.',
    logoCaption: 'ORİJİNAL LOGOMUZ · ÖZENLE KORUNUR',
    detailsKicker: '03 / DETAYIN SANATI', detailsTitle: 'Daha yakından bakın.', detailsIntro: 'Bazen en küçük seçimler en güçlü izlenimi bırakır.',
    detail1: 'Doğaya odaklanmak', detail1Body: 'Markanın dokularında, formlarında ve kompozisyonlarında botanik ilham.',
    detail2: 'Özenli bir dokunuş', detail2Body: 'Dengeli boşluklar, ışık ve kontrast her görsel ifadeye netlik katar.',
    detail3: 'Renklerden oluşan bir aile', detail3Body: 'Her ürüne özgü renkler, tutarlı PROHERB görsel kimliğiyle birleşir.',
    dnaKicker: '04 / TASARIM DNA’MIZ', dnaTitle: 'Tek kimlik. Birçok ifade.',
    dnaIntro: 'PROHERB’ün görsel dünyasına yön veren üç düşünceyi keşfedin.',
    dna: [
      { name: 'Doğa', headline: 'Başlangıç noktamız doğa.', detail: 'Botanik izler, yumuşak organik formlar ve doğal bir görsel dil.' },
      { name: 'Detay', headline: 'Küçük seçimler önemlidir.', detail: 'Zarif yüzeyler, dengeli kompozisyon ve özenli sunum.' },
      { name: 'Kimlik', headline: 'Farklılık aynı aileye ait olabilir.', detail: 'Her ürün kendine özgü karakterini korurken tek bir tanınabilir ailede yer alır.' }
    ],
    manifestoKicker: '05 / İNANDIKLARIMIZ', manifesto1: 'Doğadan ilham alırız.', manifesto2: 'Detaylarla şekilleniriz.', manifesto3: 'Güvenle bağ kurarız.',
    manifestoFoot: 'Mükemmellik vaadi değil; markamızı sunma biçimimizi şekillendiren bir yön.',
    humanKicker: '06 / ETİKETİN ÖTESİNDE', humanTitle: 'Ürünlerden fazlası. İnsani bağlar.',
    humanBody: 'Bir marka konuşmalar, iş birliği ve ilk tanışmanın ötesine geçen ilişkilerle şekillenir. İnsanlarla çalışırken açıklığa, erişilebilirliğe ve tutarlılığa önem veririz.',
    humanPoint1: 'Açık iletişim', humanPoint2: 'Özenli iş birliği', humanPoint3: 'Uzun vadeli bakış',
    outroKicker: 'PROHERB İMZASI', outroTitle: 'The Natural Life.', outroSub: 'PROHERB yaklaşımı.',
    outroText: 'Kimliğimizin arkasındaki dünyayı keşfetmeye devam edin.', products: 'Koleksiyonu Keşfet', contact: 'İletişime Geç',
    imageNature: 'Botanik detaylar', imageDetail: 'Laboratuvar detayları', imagePeople: 'Doğadan ilham alan PROHERB görseli',
  }
}
const t = computed(() => copy[props.lang] || copy.en)
const isRTL = computed(() => props.lang === 'ar')

function revealEntries(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view')
      observer?.unobserve(entry.target)
    }
  })
}
onMounted(() => {
  reduceMotion.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (!root.value || reduceMotion.value || !('IntersectionObserver' in window)) {
    root.value?.querySelectorAll('.al-reveal').forEach(el => el.classList.add('in-view'))
    return
  }
  observer = new IntersectionObserver(revealEntries, { threshold: 0.09, rootMargin: '0px 0px -32px 0px' })
  root.value.querySelectorAll('.al-reveal').forEach(el => observer.observe(el))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="al-page" :class="{ 'al-rtl': isRTL }" :dir="isRTL ? 'rtl' : 'ltr'">
    <!-- 01 / CINEMATIC OPENING -->
    <section class="al-hero" aria-labelledby="al-hero-title">
      <div class="al-hero-grain" aria-hidden="true"></div>
      <div class="al-hero-halo" aria-hidden="true"></div>
      <div class="al-hero-leaf" aria-hidden="true"><span class="al-leaf-vein"></span></div>
      <div class="al-container al-hero-layout">
        <div class="al-hero-copy">
          <p class="al-kicker al-kicker-light"><span class="al-rule"></span>{{ t.meta }}</p>
          <h1 id="al-hero-title"><span>{{ t.heroLine1 }}</span><span class="al-hero-italic">{{ t.heroLine2 }}</span><span class="al-hero-gold">{{ t.heroLine3 }}</span></h1>
          <p class="al-hero-intro">{{ t.heroDescription }}</p>
          <a href="#al-signature" class="al-scroll-link"><span class="al-scroll-circle"><ArrowDown :size="17"/></span>{{ t.scroll }}</a>
        </div>
        <div class="al-hero-vertical" aria-hidden="true">PROHERB / THE NATURAL LIFE / 2018</div>
      </div>
      <div class="al-hero-bottomline" aria-hidden="true"><span>01 / 07</span><span>PROHERB®</span></div>
    </section>

    <!-- 02 / OUR SIGNATURE -->
    <section id="al-signature" class="al-signature al-section">
      <div class="al-container al-signature-grid">
        <div class="al-section-intro al-reveal">
          <p class="al-kicker"><span class="al-rule"></span>{{ t.identityKicker }}</p>
          <h2 class="al-section-title">{{ t.identityTitle }}</h2>
          <p class="al-body-copy">{{ t.identityBody }}</p>
          <span class="al-small-caption">PROHERB® / EST. 2018</span>
        </div>
        <div class="al-signature-art al-reveal" aria-hidden="true">
          <div class="al-art-orbit al-art-orbit-outer"></div><div class="al-art-orbit al-art-orbit-inner"></div>
          <img class="al-signature-photo" :src="asset('/images/about-signature-leaf.webp')" alt="" loading="lazy"/><div class="al-signature-line"></div>
          <span class="al-art-topleft"></span><span class="al-art-bottomright">{{ t.identityNote }}</span>
        </div>
      </div>
    </section>

    <!-- 03 / BRAND MARK -->
    <section class="al-name al-section">
      <div class="al-container al-name-grid">
        <div class="al-mark-stage al-reveal">
          <div class="al-mark-corner al-mark-corner-tl"></div><div class="al-mark-corner al-mark-corner-br"></div>
          <img :src="asset('/logo-header.png')" alt="PROHERB — The Natural Life" class="al-original-logo" loading="lazy" />
          <p class="al-mark-caption">{{ t.logoCaption }}</p>
        </div>
        <div class="al-name-copy al-reveal">
          <p class="al-kicker"><span class="al-rule"></span>{{ t.nameKicker }}</p>
          <h2 class="al-section-title">{{ t.nameTitle }}</h2>
          <p class="al-body-copy">{{ t.nameBody }}</p>
          <div class="al-identity-wordmark" aria-hidden="true">P<span>R</span>O<span>H</span>ERB<sup>®</sup></div>
        </div>
      </div>
    </section>

    <!-- 04 / CLOSE-UP DETAILS -->
    <section class="al-details al-section">
      <div class="al-container">
        <div class="al-details-head al-reveal"><p class="al-kicker"><span class="al-rule"></span>{{ t.detailsKicker }}</p><h2 class="al-section-title">{{ t.detailsTitle }}</h2><p class="al-body-copy">{{ t.detailsIntro }}</p></div>
        <div class="al-detail-grid">
          <article class="al-detail-card al-reveal">
            <div class="al-detail-media al-detail-nature"><img :src="detailPhotos.nature" :alt="t.imageNature" loading="lazy"/><span class="al-detail-number">01</span></div>
            <div class="al-detail-text"><h3>{{ t.detail1 }}</h3><p>{{ t.detail1Body }}</p></div>
          </article>
          <article class="al-detail-card al-detail-offset al-reveal">
            <div class="al-detail-media al-detail-lab"><img :src="detailPhotos.finish" :alt="t.imageDetail" loading="lazy"/><span class="al-detail-number">02</span></div>
            <div class="al-detail-text"><h3>{{ t.detail2 }}</h3><p>{{ t.detail2Body }}</p></div>
          </article>
          <article class="al-detail-card al-reveal">
            <div class="al-detail-media al-detail-color"><img :src="detailPhotos.colors" :alt="t.detail3" loading="lazy"/><span class="al-detail-number">03</span></div>
            <div class="al-detail-text"><h3>{{ t.detail3 }}</h3><p>{{ t.detail3Body }}</p></div>
          </article>
        </div>
      </div>
    </section>

    <!-- 05 / DESIGN DNA -->
    <section class="al-dna al-section">
      <div class="al-container al-dna-grid">
        <div class="al-reveal">
          <p class="al-kicker al-kicker-light"><span class="al-rule"></span>{{ t.dnaKicker }}</p>
          <h2 class="al-section-title">{{ t.dnaTitle }}</h2>
          <p class="al-body-copy">{{ t.dnaIntro }}</p>
          <div class="al-dna-controls" role="group" :aria-label="t.dnaTitle">
            <button v-for="(item, i) in t.dna" :key="i" type="button" class="al-dna-tab" :class="{ 'al-dna-selected': activePrinciple === i }" :aria-pressed="activePrinciple === i" @click="activePrinciple = i"><span>0{{ i + 1 }}</span>{{ item.name }}<ArrowUpRight :size="17"/></button>
          </div>
        </div>
        <div class="al-dna-visual al-reveal">
          <div class="al-dna-ring al-ring-a"></div><div class="al-dna-ring al-ring-b"></div>
          <div class="al-dna-core"><Leaf v-if="activePrinciple===0" :size="64" :stroke-width="0.9"/><Sparkles v-else-if="activePrinciple===1" :size="64" :stroke-width="0.9"/><Fingerprint v-else :size="64" :stroke-width="0.9"/></div>
          <div class="al-dna-description" aria-live="polite"><span>0{{ activePrinciple + 1 }} / 03</span><h3>{{ t.dna[activePrinciple].headline }}</h3><p>{{ t.dna[activePrinciple].detail }}</p></div>
        </div>
      </div>
    </section>

    <!-- 06 / MANIFESTO -->
    <section class="al-manifesto al-section">
      <div class="al-container">
        <p class="al-kicker al-reveal"><span class="al-rule"></span>{{ t.manifestoKicker }}</p>
        <div class="al-manifesto-lines"><p class="al-reveal">{{ t.manifesto1 }}</p><p class="al-reveal">{{ t.manifesto2 }}</p><p class="al-reveal">{{ t.manifesto3 }}</p></div>
        <p class="al-manifesto-note al-reveal">{{ t.manifestoFoot }}</p>
      </div>
    </section>

    <!-- 07 / HUMAN STORY -->
    <section class="al-human al-section">
      <div class="al-container al-human-grid">
        <div class="al-human-art al-reveal"><div class="al-human-photo"><img
  :src="asset('/images/human-connections.png')"
  :alt="t.humanTitle"
  loading="lazy"
/></div><div class="al-human-badge"><HeartHandshake :size="33" :stroke-width="1.25"/><span>PROHERB®<br/>THE NATURAL LIFE</span></div></div>
        <div class="al-human-copy al-reveal"><p class="al-kicker"><span class="al-rule"></span>{{ t.humanKicker }}</p><h2 class="al-section-title">{{ t.humanTitle }}</h2><p class="al-body-copy">{{ t.humanBody }}</p><div class="al-human-values"><span>{{ t.humanPoint1 }}</span><span>{{ t.humanPoint2 }}</span><span>{{ t.humanPoint3 }}</span></div><button type="button" class="al-text-action" @click="emit('quote')">{{ t.contact }} <ArrowUpRight :size="19"/></button></div>
      </div>
    </section>

    <!-- 08 / SIGNATURE FINISH -->
    <section
  class="al-ending"
  :style="{
    backgroundImage:
      `linear-gradient(180deg, rgba(5,23,18,.73), rgba(4,19,15,.86)), url('${asset('/images/proherb.png')}')`
  }"
>
      <div class="al-ending-aura" aria-hidden="true"></div>
      <div class="al-container al-ending-inner al-reveal">
        <p class="al-kicker al-kicker-light"><span class="al-rule"></span>{{ t.outroKicker }}</p>
        <img class="al-ending-logo" :src="asset('/prologo3.png')" alt="PROHERB" loading="lazy" />
        <h2>{{ t.outroTitle }}<em>{{ t.outroSub }}</em></h2>
        <p>{{ t.outroText }}</p>
        <RouterLink class="al-ending-button" to="/products">{{ t.products }} <ArrowUpRight :size="19"/></RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.al-page{--ink:#153b31;--forest:#09271f;--dark:#071c17;--gold:#d3b473;--muted:#718079;--paper:#f7f8f4;--line:#dce4da;background:var(--paper);color:var(--ink);overflow:hidden;font-family:'DM Sans',Arial,sans-serif}
.al-page *, .al-page *::before,.al-page *::after{box-sizing:border-box}
.al-container{width:min(1260px,calc(100% - 100px));margin-inline:auto}
.al-section{padding-block:clamp(100px,12vw,178px)}
.al-kicker{display:flex;align-items:center;gap:14px;margin:0 0 27px;font-size:10px;font-weight:800;letter-spacing:.23em;text-transform:uppercase;color:#a67d40;line-height:1.8}
.al-rule{display:inline-block;width:32px;height:1px;background:currentColor;flex:none}
.al-kicker-light{color:#dfc18a}
.al-section-title{font:400 clamp(42px,5.3vw,80px)/1.1 'Playfair Display',Georgia,serif;letter-spacing:-.045em;margin:0 0 28px;text-wrap:balance}
.al-body-copy{color:#62766d;font-size:clamp(15px,1.2vw,18px);line-height:1.95;max-width:580px;margin:0}
.al-small-caption{display:block;font-size:10px;letter-spacing:.22em;margin-top:52px;color:#a28458}
.al-reveal{opacity:0;transform:translateY(34px);transition:opacity .95s ease,transform .95s cubic-bezier(.2,.7,.2,1)}
.al-reveal.in-view{opacity:1;transform:none}
/* HERO */
.al-hero{min-height:min(850px,90svh);min-height:clamp(660px,92svh,990px);position:relative;background:radial-gradient(ellipse at 74% 43%,#295747 0%,#0b3026 27%,#071b16 65%);color:#fff;isolation:isolate}
.al-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#071b16dd 0%,transparent 62%),linear-gradient(0deg,#071b16aa,transparent 30%);z-index:-1}
.al-hero-grain{position:absolute;inset:0;opacity:.10;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.32'/%3E%3C/svg%3E")}
.al-hero-halo{position:absolute;width:min(72vw,780px);height:min(72vw,780px);border:1px solid #dcc78a26;border-radius:50%;top:9%;inset-inline-end:-9%;box-shadow:0 0 0 72px #e3c88e07,0 0 0 170px #e3c88e04;pointer-events:none}
.al-hero-leaf{position:absolute;inset-inline-end:15%;top:16%;height:min(47vw,530px);width:min(25vw,280px);background:linear-gradient(115deg,#d4b46c 5%,#ffedb0 37%,#5a8a58 59%,#173f2d 96%);border-radius:6% 88% 5% 89%;transform:rotate(-26deg);filter:drop-shadow(0 20px 65px #cebd6d40);opacity:.87;animation:al-float 8s ease-in-out infinite;z-index:-1}
.al-leaf-vein{position:absolute;inset:5% 50% 4% auto;border-inline-start:2px solid #f5df9b9c;transform:rotate(-14deg);height:93%}
.al-hero-layout{min-height:inherit;position:relative;display:flex;align-items:center}
.al-hero-copy{padding:145px 0 130px;width:min(850px,78%);position:relative;z-index:2}
.al-hero h1{font:400 clamp(70px,9vw,144px)/.98 'Playfair Display',Georgia,serif;letter-spacing:-.075em;margin:0}
.al-hero h1 span{display:block}
.al-hero-italic{font-style:italic;color:#e7e9db}
.al-hero-gold{color:#e3c484}
.al-hero-intro{font-size:clamp(15px,1.35vw,18px);line-height:1.85;max-width:520px;color:#cbd9cf;margin:34px 0 38px}
.al-scroll-link{color:#e7ddc6;text-decoration:none;display:inline-flex;align-items:center;gap:15px;font-size:10px;letter-spacing:.19em;font-weight:700}
.al-scroll-circle{width:42px;height:42px;border:1px solid #d9c28c75;border-radius:50%;display:grid;place-items:center;transition:transform .3s}
.al-scroll-link:hover .al-scroll-circle{transform:translateY(5px)}
.al-hero-vertical{position:absolute;inset-inline-end:-8px;top:50%;writing-mode:vertical-rl;letter-spacing:.24em;font-size:9px;color:#ccbd9a;transform:translateY(-50%)}
.al-hero-bottomline{position:absolute;bottom:35px;inset-inline:4%;display:flex;justify-content:space-between;color:#b5b9a4;font-size:10px;letter-spacing:.2em;border-top:1px solid #ffffff25;padding-top:16px}
/* SIGNATURE */
.al-signature{background:#f6f7f1}
.al-signature-grid{display:grid;grid-template-columns:1fr 1.05fr;gap:9%;align-items:center}
.al-signature-art{height:550px;position:relative;display:grid;place-items:center;border:1px solid #d8dfd4;background:radial-gradient(circle at 50% 42%,#ffffff,#e8ede4 75%);overflow:hidden}
.al-art-orbit{position:absolute;border-radius:50%;border:1px solid #afbcaa85}
.al-art-orbit-outer{width:460px;height:460px}.al-art-orbit-inner{width:310px;height:310px}
.al-signature-leaf{width:150px;height:315px;border-radius:5% 90% 5% 90%;transform:rotate(-36deg);background:linear-gradient(110deg,#e7d09b,#b48a39 40%,#224b35 78%,#09281d);box-shadow:25px 25px 55px #183a2d40}
.al-signature-line{height:1px;background:#c5a05c;position:absolute;inset-inline:10%;bottom:67px}
.al-art-topleft,.al-art-bottomright{position:absolute;font-size:10px;letter-spacing:.2em;color:#7f886f}.al-art-topleft{top:25px;inset-inline-start:27px}.al-art-bottomright{bottom:36px;inset-inline-end:24px;text-transform:uppercase}
/* BRAND MARK */
.al-name{background:#e9eee8}
.al-name-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:9%;align-items:center}
.al-mark-stage{min-height:470px;background:linear-gradient(135deg,#fff,#f1f4ee);display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;padding:40px;box-shadow:0 24px 70px #1e382611}
.al-original-logo{display:block;width:min(380px,90%);height:auto;max-height:180px;object-fit:contain}
.al-mark-corner{position:absolute;width:62px;height:62px;border-color:#bd9b60}.al-mark-corner-tl{top:22px;inset-inline-start:22px;border-top:1px solid;border-inline-start:1px solid}.al-mark-corner-br{bottom:22px;inset-inline-end:22px;border-bottom:1px solid;border-inline-end:1px solid}
.al-mark-caption{position:absolute;bottom:33px;text-align:center;font-size:9px;letter-spacing:.18em;color:#92754b;margin:0}
.al-identity-wordmark{font:700 clamp(38px,5.4vw,86px) Arial,sans-serif;letter-spacing:-.09em;margin-top:50px;white-space:nowrap;color:#143d30;opacity:.09}.al-identity-wordmark span{color:#b79555}.al-identity-wordmark sup{font-size:12px}
/* DETAILS */
.al-details{background:#fff}
.al-details-head{max-width:710px;margin-bottom:60px}
.al-detail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px;align-items:start}
.al-detail-offset{margin-top:72px}
.al-detail-media{height:450px;background:#edf1ea;position:relative;overflow:hidden}
.al-detail-media img{height:100%;width:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.7,.2,1);filter:saturate(.8)}
.al-detail-card:hover .al-detail-media img{transform:scale(1.07)}
.al-detail-nature img{object-position:center}.al-detail-lab img{object-position:center}
.al-detail-number{position:absolute;top:20px;inset-inline-start:20px;color:#fff;font-size:11px;font-weight:700;letter-spacing:.12em;text-shadow:0 1px 8px #0009}
.al-detail-text{border-top:1px solid #d5dfd5;padding-top:22px;margin-top:22px}
.al-detail-text h3{font:400 clamp(21px,2vw,30px) 'Playfair Display',Georgia,serif;margin:0 0 10px}
.al-detail-text p{font-size:13px;line-height:1.9;color:#74837a;margin:0}
.al-detail-color{background:linear-gradient(140deg,#112e27,#28513e);display:grid;place-items:center}
.al-color-ribbons{display:flex;height:80%;gap:10px;transform:rotate(-24deg);align-items:center}
.al-color-ribbons i{display:block;width:37px;height:83%;border-radius:50px;background:linear-gradient(#bf9858,#f4dba2,#8e6429);box-shadow:0 0 22px #bfa56d33}
.al-color-ribbons i:nth-child(2){height:95%;background:linear-gradient(#4e8f73,#c8e6bf,#2f674b)}
.al-color-ribbons i:nth-child(3){height:72%;background:linear-gradient(#b45282,#e9a7c5,#7a375c)}
.al-color-ribbons i:nth-child(4){height:88%;background:linear-gradient(#487b9b,#badfea,#285572)}
.al-color-sign{position:absolute;inset-inline-end:25px;bottom:20px;font:700 50px Georgia,serif;color:#ffffff55}.al-color-sign span{color:#e6c58b}
/* DNA */
.al-dna{background:#0b2921;color:#fff}
.al-dna-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:10%;align-items:center}
.al-dna .al-section-title{color:#f3f2ea}
.al-dna .al-body-copy{color:#b3c8bd}
.al-dna-controls{margin-top:50px;border-top:1px solid #ffffff26}
.al-dna-tab{width:100%;border:0;border-bottom:1px solid #ffffff26;background:transparent;color:#a8bcb0;display:flex;align-items:center;gap:18px;text-align:start;padding:21px 7px;font-size:16px;cursor:pointer;transition:color .3s,padding .3s}
.al-dna-tab span{font-size:10px;letter-spacing:.15em;color:#c7ac72}.al-dna-tab svg{margin-inline-start:auto}
.al-dna-tab:hover,.al-dna-selected{color:#f3d89a;padding-inline-start:16px}
.al-dna-visual{min-height:570px;position:relative;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#255443,#0a211b 65%);border:1px solid #ffffff21;overflow:hidden}
.al-dna-ring{position:absolute;border:1px solid #c9af743e;border-radius:50%;width:360px;height:360px;top:42px;left:50%;transform:translateX(-50%)}.al-ring-b{width:260px;height:260px;top:92px}
.al-dna-core{position:absolute;top:145px;left:50%;transform:translateX(-50%);color:#ead09a;z-index:1}
.al-dna-description{position:absolute;bottom:35px;inset-inline:38px;border-top:1px solid #ffffff33;padding-top:24px}
.al-dna-description span{font-size:10px;letter-spacing:.18em;color:#c9ae71}
.al-dna-description h3{font:400 28px Georgia,serif;margin:12px 0}
.al-dna-description p{color:#afc4b7;font-size:13px;line-height:1.8;margin:0}
/* MANIFESTO */
.al-manifesto{background:#f1f2eb}
.al-manifesto-lines{padding-top:28px}.al-manifesto-lines p{font:400 clamp(38px,6.4vw,90px)/1.18 'Playfair Display',Georgia,serif;letter-spacing:-.05em;margin:0;padding:28px 0;border-bottom:1px solid #cad5c9}
.al-manifesto-lines p:nth-child(2){font-style:italic;color:#a78a56}.al-manifesto-note{color:#697a70;font-size:12px;line-height:1.8;max-width:480px;margin:37px 0 0}
/* PEOPLE */
.al-human{background:#fff}.al-human-grid{display:grid;grid-template-columns:1fr 1fr;gap:9%;align-items:center}
.al-human-art{min-height:510px;position:relative}.al-human-photo{height:500px;overflow:hidden;background:#e5ede5}.al-human-photo img{width:100%;height:100%;object-fit:cover;filter:saturate(.75)}
.al-human-badge{position:absolute;bottom:-30px;inset-inline-end:-26px;background:#0a3026;color:#ebd19a;min-width:200px;padding:23px;display:flex;align-items:center;gap:18px;box-shadow:0 15px 40px #0d302c24;font-size:9px;letter-spacing:.18em;line-height:2}
.al-human-values{margin:38px 0;border-top:1px solid #dfe7dd}.al-human-values span{display:block;border-bottom:1px solid #dfe7dd;padding:14px 0;color:#335548;font-size:13px}
.al-text-action{background:none;border:0;color:#1b4c3b;font-size:12px;font-weight:800;display:inline-flex;align-items:center;gap:13px;text-transform:uppercase;letter-spacing:.08em;cursor:pointer;padding:6px 0}
/* FINALE */

/* PROHERB — Cinematic Ending */

.al-ending {
  position: relative;
  background:
    linear-gradient(
      180deg,
      rgba(5, 23, 18, 0.73) 0%,
      rgba(5, 28, 21, 0.68) 50%,
      rgba(4, 19, 15, 0.86) 100%
    ),
    url('/images/proherb.png') center center / cover no-repeat;

  color: #fff;
  text-align: center;
  padding: 150px 0 165px;
  min-height: 650px;
  overflow: hidden;
  isolation: isolate;

  display: flex;
  align-items: center;
  justify-content: center;
}

.al-ending-inner {
  position: relative;
  z-index: 2;
}

.al-ending h2 {
  text-shadow: 0 4px 25px rgba(0, 0, 0, 0.35);
}

@media (max-width: 760px) {
  .al-ending {
    min-height: 540px;
    padding: 100px 0;
    background-position: center;
  }
}

.al-ending-aura{width:500px;height:500px;border-radius:50%;border:1px solid #d3b47330;position:absolute;left:50%;top:-230px;transform:translateX(-50%);box-shadow:0 0 0 75px #d3b47308,0 0 0 160px #d3b47304;z-index:-1}
.al-ending-inner{display:flex;flex-direction:column;align-items:center}.al-ending-logo {
  display: block;
  width: 380px;
  max-width: 90%;
  max-height: none;
  height: auto;
  object-fit: contain;

  background: transparent;
  padding: 0;
  border: none;
  border-radius: 0;
  box-shadow: none;

  margin: 24px auto 40px;
}

@media (max-width: 760px) {
  .al-ending-logo {
    width: 280px;
    max-width: 85%;
  }
}
.al-ending h2{font:400 clamp(51px,7vw,100px)/1.15 'Playfair Display',Georgia,serif;letter-spacing:-.05em;margin:0}.al-ending h2 em{display:block;color:#dfc183;font-size:.68em;margin-top:10px}
.al-ending-inner>p:not(.al-kicker){color:#b8c8be;font-size:15px;margin:28px 0 35px}
.al-ending-button{display:inline-flex;align-items:center;gap:20px;background:#e4c684;color:#18362a;text-decoration:none;padding:17px 25px;font-size:12px;font-weight:800;letter-spacing:.08em;transition:background .3s,transform .3s}
.al-ending-button:hover{background:#f6dc9a;transform:translateY(-3px)}
.al-rtl .al-hero h1{letter-spacing:-.035em}.al-rtl .al-kicker{letter-spacing:0}.al-rtl .al-section-title{letter-spacing:-.015em}.al-rtl .al-hero-vertical{writing-mode:vertical-rl}.al-rtl .al-dna-tab{text-align:right}
@keyframes al-float{0%,100%{transform:rotate(-26deg) translateY(0)}50%{transform:rotate(-23deg) translateY(-16px)}}
/* Signature photograph: preserve the actual leaf photo supplied by the owner. */
.al-signature-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:0;filter:saturate(.94);transition:transform 1.1s ease}
.al-signature-art:hover .al-signature-photo{transform:scale(1.035)}
.al-signature-art:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 72%,#f6f7f129)}
.al-signature-art .al-art-orbit{z-index:1;border-color:#819e8c50}
.al-signature-art .al-signature-line,.al-signature-art .al-art-topleft,.al-signature-art .al-art-bottomright{z-index:2}
.al-signature-art .al-art-topleft,.al-signature-art .al-art-bottomright{color:#345b4a;text-shadow:0 1px 8px #ffffffbc}
.al-detail-color{display:block;background:#e9eee8}

/* PROHERB Honey — Show complete image */
.al-detail-color {
  background: #f5f6f2;
  overflow: hidden;
}

.al-detail-color img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  filter: none;
}

@media(max-width:1050px){.al-container{width:min(100% - 60px,1260px)}.al-detail-media{height:330px}.al-signature-art{height:440px}.al-art-orbit-outer{width:370px;height:370px}.al-art-orbit-inner{width:260px;height:260px}.al-dna-visual{min-height:510px}}
@media(max-width:760px){.al-container{width:calc(100% - 38px)}.al-section{padding-block:85px}.al-hero{min-height:700px}.al-hero-copy{width:100%;padding:135px 0 120px}.al-hero h1{font-size:clamp(54px,12vw,85px)}.al-hero-leaf{height:360px;width:165px;inset-inline-end:-32px;top:18%;opacity:.38}.al-hero-halo{height:450px;width:450px;inset-inline-end:-220px}.al-hero-vertical{display:none}.al-hero-intro{max-width:440px}.al-signature-grid,.al-name-grid,.al-dna-grid,.al-human-grid{grid-template-columns:1fr;gap:52px}.al-signature-art{height:440px}.al-name-copy{order:-1}.al-mark-stage{min-height:350px}.al-detail-grid{grid-template-columns:1fr;gap:35px}.al-detail-offset{margin-top:0}.al-detail-media{height:380px}.al-details-head{margin-bottom:35px}.al-dna-visual{min-height:500px}.al-human-art{min-height:420px}.al-human-photo{height:420px}.al-human-badge{inset-inline-end:0;bottom:-18px}.al-manifesto-lines p{font-size:clamp(32px,7vw,58px)}.al-ending{padding:100px 0}}
@media(max-width:420px){.al-hero{min-height:680px}.al-hero h1{font-size:53px}.al-section-title{font-size:40px}.al-signature-art{height:340px}.al-art-orbit-outer{width:310px;height:310px}.al-art-orbit-inner{width:220px;height:220px}.al-signature-leaf{height:235px;width:115px}.al-detail-media{height:310px}.al-dna-visual{min-height:440px}.al-dna-ring{width:270px;height:270px}.al-ring-b{width:190px;height:190px;top:80px}.al-dna-core{top:130px}.al-dna-description{inset-inline:20px}.al-ending h2{font-size:46px}}
@media(prefers-reduced-motion:reduce){.al-hero-leaf{animation:none}.al-reveal{opacity:1;transform:none;transition:none}.al-detail-media img,.al-ending-button,.al-scroll-circle,.al-dna-tab{transition:none}}
</style>
