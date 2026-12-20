<script setup>
import ProductDetailsContent from './components/ProductDetailsContent.vue'
import {ref,computed,watch,onMounted,onUnmounted} from 'vue'
import {RouterLink,useRoute,useRouter} from 'vue-router'
import {ArrowRight,ArrowUpRight,ChevronDown,Menu,X,Globe2,CalendarDays,ChartNoAxesColumnIncreasing,Layers3,Leaf,FlaskConical,ShieldCheck,Package,HeartPulse,Instagram,Facebook,Linkedin,Youtube,Mail,MapPin,Phone,MessageCircle,Dumbbell,Baby,Flower2,Pill,Droplets,Search,Check,Copy,ArrowLeft,MoveDown,Play,Send,Grid2X2,SprayCan,GlassWater,Candy,CircleDot,HandHeart,Sparkles,Tablet,Boxes} from 'lucide-vue-next'
import {products,brands,categories} from './data'
import AboutLuxury from './components/AboutLuxury.vue'
import PortfolioWideSlider from './components/PortfolioWideSlider.vue'
import ExperienceLuxury from './components/ExperienceLuxury.vue'
import ProductsLuxury from './components/ProductsLuxury.vue'
import HomeDiscovery from './components/HomeDiscovery.vue'
import MedicationCategoryIcon from './components/MedicationCategoryIcon.vue'
import ProductMenuArtIcon from './components/ProductMenuArtIcon.vue'
import { wellnessCategories } from './wellnessCategories'
import './products-luxury.css'
const asset = (path) => {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  return import.meta.env.BASE_URL + cleanPath
}

const flagsOpen = ref(false)
const productsMenuOpen = ref(false)
const mobileProductsOpen = ref(false)
const productsNavRef = ref(null)
const mobileNavRef = ref(null)
// Icons and color themes only: all links and localized names come from wellnessCategories.
const categoryStyle = [
  { icon: Droplets, color: '#C17A33', bg: '#FFF1DF' },
  { icon: SprayCan, color: '#347BA8', bg: '#E6F2FC' },
  { icon: FlaskConical, color: '#8A62B5', bg: '#F0EAF9' },
  { icon: GlassWater, color: '#228D87', bg: '#E3F5F0' },
  { icon: Pill, color: '#B85A77', bg: '#FCE9EF' }, // Tablets: custom scored round pill icon below
  { icon: Candy, color: '#C37D43', bg: '#FFF0E5' },
  { icon: Pill, color: '#6975B7', bg: '#E9EDFC' }, // Capsules: custom two-tone capsule icon below
  { icon: CircleDot, color: '#9E852F', bg: '#F9F1D8' }, // Softgels: custom 3 gel ovals icon below
  { icon: HandHeart, color: '#AD638F', bg: '#F7E8F2' },
  { icon: Sparkles, color: '#B76A59', bg: '#FAE9E7' },
  { icon: HeartPulse, color: '#B78B28', bg: '#FFF3D6' },
  { icon: Leaf, color: '#4D8A66', bg: '#EAF5E9' },
  { icon: Sparkles, color: '#8464BB', bg: '#EFE9F9' },
  { icon: Dumbbell, color: '#526D84', bg: '#E7EDF3' },
  { icon: Boxes, color: '#527B72', bg: '#E5F2ED' },
]
// The four custom menu illustrations are matched by category name/id, not array order.
const specialMenuIcon = (category) => {
  const key = `${category?.id || ''} ${category?.en || ''}`.toLowerCase()
  if (/gumm/.test(key)) return 'gummy'
  if (/soft[ -]?gel/.test(key)) return 'softgel'
  if (/honey|energetic/.test(key)) return 'honey'
  if (/vial|sachet|twist/.test(key)) return 'sachet'
  return ''
}
const allProductsStyle = { icon: Grid2X2, color: '#24755F', bg: '#E8F4EE' }
const styleForCategory = (index, category) => {
  if (category?.id === 'sport' || category?.id === 'sports-nutrition' || /sports? nutrition|fitness|sport/i.test(category?.en || '')) {
    return { icon: Dumbbell, color: '#8464BB', bg: '#EFE9F9' }
  }
  return categoryStyle[index % categoryStyle.length]
}
function closeProductMenus() {
  productsMenuOpen.value = false
  mobileProductsOpen.value = false
  navOpen.value = false
}
function toggleMobileNav() {
  navOpen.value = !navOpen.value
  mobileProductsOpen.value = false
  productsMenuOpen.value = false
}
function handleMenuOutside(event) {
  if (productsMenuOpen.value && !productsNavRef.value?.contains(event.target)) productsMenuOpen.value = false
  if (navOpen.value && !mobileNavRef.value?.contains(event.target) && !event.target.closest('.menu-toggle')) {
    navOpen.value = false
    mobileProductsOpen.value = false
  }
}
function handleMenuEscape(event) {
  if (event.key === 'Escape') {
    closeProductMenus()
  }
}
const foundedCount = ref(0)
const salesCount = ref(0)
const brandCount = ref(0)
const statsRef = ref(null)
let counterFrame = null
let statsAnimated = false
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
function checkStatsOnScroll() {
  if (statsAnimated || route.path !== '/' || !statsRef.value) return
  // Opening the page at scrollY = 0 must never launch the animation.
  if (window.scrollY < 100) return

  const box = statsRef.value.getBoundingClientRect()
  // Start when the top of the card reaches 72% of the viewport height.
  if (box.top <= window.innerHeight * 0.72 && box.bottom >= 0) {
    animateStats()
    window.removeEventListener('scroll', checkStatsOnScroll)
  }
}

function animateStats() {
  if (statsAnimated) return
  statsAnimated = true
  if (reducedMotion) {
    foundedCount.value = 2018
    salesCount.value = 2.5
    brandCount.value = 20
    return
  }
  const begin = performance.now()
  const duration = 1650
  const tick = now => {
    const p = Math.min(1, (now - begin) / duration)
    const eased = 1 - Math.pow(1-p, 3)
    foundedCount.value = Math.round(2018 * eased)
    salesCount.value = Number((2.5 * eased).toFixed(1))
    brandCount.value = Math.round(20 * eased)
    if (p < 1) counterFrame = requestAnimationFrame(tick)
  }
  counterFrame = requestAnimationFrame(tick)
}
onMounted(() => {
  // Do not start counting when the home page first opens.
  // Wait for an actual downward scroll and for the stats card to come into view.
  window.addEventListener('scroll', checkStatsOnScroll, { passive: true })
  document.addEventListener('pointerdown', handleMenuOutside)
  document.addEventListener('keydown', handleMenuEscape)
})
onUnmounted(() => {
  if (counterFrame) cancelAnimationFrame(counterFrame)
  window.removeEventListener('scroll', checkStatsOnScroll)
  document.removeEventListener('pointerdown', handleMenuOutside)
  document.removeEventListener('keydown', handleMenuEscape)
})

const route=useRoute(),router=useRouter()
const lang=ref(localStorage.getItem('proherb-v2-lang')||'en'),navOpen=ref(false),brandFilter=ref('All'),categoryFilter=ref('All'),term=ref(''),copied=ref(false)
// Add VERIFIED company information here when available. No invented contacts.
const company={email:'',whatsapp:'',phone:'',address:'Türkiye'}
const menu=[['home','/'],['about','/about'],['experience','/experience'],['products','/products'],['contact','/contact']]
const i18n={
 en:{home:'Home',about:'About',experience:'Experience',products:'Products',contact:'Contact',quote:'Contact Us',eyebrow:'NUTRACEUTICALS · WELLNESS · GLOBAL HEALTH',hero1:'Medical Wellness.',hero2:'Natural Life.',hero3:'Global Trust.',heroCopy:'Since 2018, PROHERB has brought together diverse nutritional supplements, wellness solutions and opportunities for international partnerships.',explore:'Explore Our Products',story:'Discover Our Story',founded:'Founded',sales:'Cumulative Sales',brandLines:'Brand Lines',presence:'Regional Presence',catSmall:'OUR PRODUCT CATEGORIES',catTitle:'Comprehensive Health Solutions',allCategories:'View All Categories',aboutSmall:'ABOUT PROHERB',aboutTitle:'Science, Quality & Global Wellbeing',aboutCopy:'Established in 2018, PROHERB brings a diverse portfolio of nutritional supplements, herbal oils, wellness and personal care products to partners and customers across Türkiye and international markets.',aboutMore:'Learn More About Us',trust1:'Quality-Focused Portfolio',trust2:'International Partnerships',trust3:'Diverse Product Range',featured:'FEATURED PRODUCTS',featuredTitle:'Our Signature Products',viewAll:'View All Products',marketsTitle:'Our Markets & Distributors',marketsSmall:'OUR GLOBAL CONNECTIONS',ctaTitle:'Looking for a distribution partner?',ctaCopy:'Explore the PROHERB product portfolio and send us an inquiry for your market.',start:'Start an Inquiry',footerText:'A diverse wellness and nutraceutical portfolio, connecting products and partners since 2018.',footerCategories:'Product Categories',quick:'Quick Links',inquiry:'Distributor Inquiry',inquiryText:'Interested in bringing PROHERB products to your market?',rights:'All rights reserved.',portfolio:'Explore the Full Portfolio',search:'Search products...',allBrands:'All brands',allProducts:'All products',result:'products',detail:'Product Details',spec:'Packaging',category:'Category',brand:'Brand',ask:'Request This Product',disclaimer:'',related:'Related Products',aboutIntro:'Our Company',aboutHeadline:'A trusted approach to wellness.',aboutPara:'Founded in 2018, PROHERB has developed a broad range of products and relationships with customers and distributors in Türkiye, the Arab world and other international markets.',mission:'What moves us forward',missionText:'Product diversity, accessible communication, a quality-focused approach and long-term relationships with our partners.',experienceIntro:'OUR EXPERIENCE',experienceHeadline:'Built in Türkiye. Connected worldwide.',experiencePara:'Over eight years, PROHERB reports more than $2.5 million in cumulative sales and relationships across the Gulf, Iraq, Bosnia and Herzegovina, Lebanon, Georgia and Türkiye.',salesNote:'Company-reported sales figure; not independently audited here.',vision:'OUR VISION',visionText:'We believe lasting growth begins with trust, continues through quality, and reaches beyond borders through meaningful partnerships.',visionNote:'Proposed brand statement — subject to owner approval.',contactHeadline:'Let’s Build a Partnership.',contactCopy:'Tell us about your market and the products you are interested in. You can prepare an inquiry for email or WhatsApp.',name:'Full Name',company:'Company',country:'Country / Market',email:'Email Address',phone:'WhatsApp / Phone',product:'Products of Interest',quantity:'Estimated Quantity',message:'Your Message',sendEmail:'Prepare Email',sendWa:'Prepare WhatsApp',copy:'Copy Inquiry',copySuccess:'Copied',contactMissing:'Configure the official company email and WhatsApp number in src/App.vue before publishing. Until then, copy the inquiry to send it manually.',noResults:'No matching products.',scroll:'SCROLL TO EXPLORE'},
 ar:{home:'الرئيسية',about:'من نحن',experience:'خبراتنا',products:'المنتجات',contact:'تواصل معنا',quote:'تواصل معنا',eyebrow:'مكملات غذائية · عناية · أسواق عالمية',hero1:'عناية متقدمة.',hero2:'حياة طبيعية.',hero3:'ثقة عالمية.',heroCopy:'منذ عام 2018 تجمع PROHERB مجموعة واسعة من المكملات الغذائية ومنتجات العناية وفرص الشراكة في الأسواق الدولية.',explore:'استكشف المنتجات',story:'تعرّف علينا',founded:'تأسست',sales:'المبيعات التراكمية',brandLines:'خطوط المنتجات',presence:'حضور إقليمي',catSmall:'تصنيفات منتجاتنا',catTitle:'حلول شاملة للصحة والعناية',allCategories:'جميع التصنيفات',aboutSmall:'عن PROHERB',aboutTitle:'العلم والجودة والعناية العالمية',aboutCopy:'تأسست PROHERB سنة 2018 وتقدم مجموعة متنوعة من المكملات الغذائية والزيوت الطبيعية ومنتجات العناية عبر تركيا والأسواق الدولية.',aboutMore:'اعرف المزيد عنا',trust1:'منتجات تركّز على الجودة',trust2:'شراكات دولية',trust3:'تنوع كبير في المنتجات',featured:'منتجات مختارة',featuredTitle:'منتجاتنا المميزة',viewAll:'كل المنتجات',marketsTitle:'أسواقنا وشركاؤنا',marketsSmall:'تواصلنا العالمي',ctaTitle:'هل تبحث عن شريك لتوزيع المنتجات؟',ctaCopy:'استكشف مجموعة PROHERB وأرسل استفسارك عن منتجاتنا في سوقك.',start:'إرسال استفسار',footerText:'مجموعة متكاملة من المكملات ومنتجات العناية تربط المنتجات والشركاء منذ 2018.',footerCategories:'فئات المنتجات',quick:'روابط سريعة',inquiry:'طلبات الوكالة والتوزيع',inquiryText:'هل ترغب في توزيع منتجات PROHERB في سوقك؟',rights:'جميع الحقوق محفوظة.',portfolio:'تصفح كل المنتجات',search:'ابحث عن منتج...',allBrands:'كل العلامات',allProducts:'كل المنتجات',result:'منتج',detail:'تفاصيل المنتج',spec:'العبوة',category:'التصنيف',brand:'العلامة',ask:'اطلب هذا المنتج',disclaimer:'',related:'منتجات مشابهة',aboutIntro:'الشركة',aboutHeadline:'نهج موثوق في عالم العناية.',aboutPara:'انطلقت PROHERB عام 2018 ووسّعت منتجاتها وعلاقاتها مع العملاء والموزعين في تركيا والعالم العربي وأسواق أخرى.',mission:'ما الذي يميزنا',missionText:'تنوع المنتجات وسهولة التواصل والاهتمام بالجودة وبناء علاقات طويلة الأمد مع الشركاء.',experienceIntro:'خبرتنا',experienceHeadline:'انطلقنا من تركيا ووصلنا إلى العالم.',experiencePara:'خلال ثماني سنوات، تشير بيانات الشركة إلى مبيعات تراكمية تزيد عن 2.5 مليون دولار وعلاقات في الخليج والعراق والبوسنة والهرسك ولبنان وجورجيا وتركيا.',salesNote:'الأرقام مقدمة من الشركة ولم تخضع هنا لتدقيق مستقل.',vision:'رؤيتنا',visionText:'نؤمن أن النمو الحقيقي يبدأ بالثقة، ويستمر بالجودة، ويتجاوز الحدود عبر شراكات قوية.',visionNote:'نص مقترح يحتاج موافقة صاحب الشركة.',contactHeadline:'لنبدأ شراكة ناجحة.',contactCopy:'أخبرنا عن سوقك والمنتجات التي تهمك. يمكنك تجهيز الاستفسار لإرساله عبر البريد أو واتساب.',name:'الاسم الكامل',company:'الشركة',country:'الدولة / السوق',email:'البريد الإلكتروني',phone:'واتساب / هاتف',product:'المنتجات المطلوبة',quantity:'الكمية المتوقعة',message:'رسالتك',sendEmail:'تجهيز البريد',sendWa:'تجهيز واتساب',copy:'نسخ الطلب',copySuccess:'تم النسخ',contactMissing:'يجب إضافة البريد الإلكتروني ورقم واتساب الرسميين للشركة في src/App.vue قبل النشر. حالياً يمكن نسخ الطلب وإرساله يدوياً.',noResults:'لا توجد نتائج.',scroll:'مرّر للاستكشاف'},
 tr:{home:'Ana Sayfa',about:'Hakkımızda',experience:'Deneyim',products:'Ürünler',contact:'İletişim',quote:'Bize Ulaşın',eyebrow:'TAKVİYE EDİCİ GIDA · SAĞLIK · KÜRESEL PAZAR',hero1:'Sağlıklı Yaşam.',hero2:'Doğal Hayat.',hero3:'Küresel Güven.',heroCopy:'PROHERB, 2018 yılından beri besin takviyelerini, kişisel bakım ürünlerini ve uluslararası iş ortaklıklarını bir araya getiriyor.',explore:'Ürünleri Keşfet',story:'Hikâyemizi Keşfet',founded:'Kuruluş',sales:'Toplam Satış',brandLines:'Ürün Serileri',presence:'Bölgesel Varlık',catSmall:'ÜRÜN KATEGORİLERİ',catTitle:'Kapsamlı Sağlık Çözümleri',allCategories:'Tüm Kategoriler',aboutSmall:'PROHERB HAKKINDA',aboutTitle:'Bilim, Kalite ve Küresel İyi Yaşam',aboutCopy:'2018 yılında kurulan PROHERB; besin takviyesi, bitkisel yağ, sağlık ve kişisel bakım ürünlerinden oluşan geniş portföyünü Türkiye ve uluslararası pazarlara sunuyor.',aboutMore:'Daha Fazlası',trust1:'Kalite Odaklı Ürünler',trust2:'Uluslararası İş Ortaklıkları',trust3:'Geniş Ürün Portföyü',featured:'ÖNE ÇIKAN ÜRÜNLER',featuredTitle:'Seçkin Ürünlerimiz',viewAll:'Tüm Ürünler',marketsTitle:'Pazarlarımız ve Distribütörlerimiz',marketsSmall:'KÜRESEL BAĞLANTILARIMIZ',ctaTitle:'Distribütörlük için iş ortağı mı arıyorsunuz?',ctaCopy:'PROHERB portföyünü keşfedin ve pazarınız için bizimle iletişime geçin.',start:'Bilgi Talep Et',footerText:'2018’den beri ürünleri ve iş ortaklarını buluşturan çeşitli takviye ve sağlık ürünleri portföyü.',footerCategories:'Ürün Kategorileri',quick:'Hızlı Bağlantılar',inquiry:'Distribütörlük',inquiryText:'PROHERB ürünlerini pazarınıza getirmek ister misiniz?',rights:'Tüm hakları saklıdır.',portfolio:'Tüm Ürünleri Keşfet',search:'Ürün ara...',allBrands:'Tüm markalar',allProducts:'Tüm ürünler',result:'ürün',detail:'Ürün Detayı',spec:'Ambalaj',category:'Kategori',brand:'Marka',ask:'Ürün Teklifi Al',disclaimer:'',related:'Benzer Ürünler',aboutIntro:'ŞİRKETİMİZ',aboutHeadline:'Sağlıklı yaşama güvenilir yaklaşım.',aboutPara:'2018’de kurulan PROHERB, Türkiye, Arap dünyası ve uluslararası pazarlarda ürün ve dağıtım ağını geliştirmektedir.',mission:'Bizi ileri taşıyan',missionText:'Geniş ürün yelpazesi, kolay iletişim, kaliteye odaklanma ve uzun vadeli iş ortaklıkları.',experienceIntro:'DENEYİMİMİZ',experienceHeadline:'Türkiye’de doğdu. Dünyaya bağlandı.',experiencePara:'PROHERB, sekiz yılda 2,5 milyon ABD dolarını aşan kümülatif satış ve Körfez, Irak, Bosna Hersek, Lübnan, Gürcistan ve Türkiye’de ticari bağlantılar bildirmektedir.',salesNote:'Şirket beyanıdır; bağımsız denetim yapılmamıştır.',vision:'VİZYONUMUZ',visionText:'Kalıcı büyümenin güvenle başladığına, kaliteyle sürdüğüne ve güçlü iş ortaklıklarıyla sınırları aştığına inanıyoruz.',visionNote:'Onay bekleyen öneri marka ifadesi.',contactHeadline:'Birlikte İş Geliştirelim.',contactCopy:'Pazarınız ve ilgilendiğiniz ürünler hakkında bilgi verin. E-posta veya WhatsApp için talep hazırlayın.',name:'Ad Soyad',company:'Firma',country:'Ülke / Pazar',email:'E-posta',phone:'WhatsApp / Telefon',product:'İlgilendiğiniz Ürünler',quantity:'Tahmini Miktar',message:'Mesajınız',sendEmail:'E-postayı Hazırla',sendWa:'WhatsApp Hazırla',copy:'Talebi Kopyala',copySuccess:'Kopyalandı',contactMissing:'Yayınlamadan önce src/App.vue dosyasına resmi e-posta ve WhatsApp bilgilerini ekleyin. Şimdilik talebi kopyalayabilirsiniz.',noResults:'Ürün bulunamadı.',scroll:'KEŞFETMEK İÇİN KAYDIR'}
}
const T=computed(()=>i18n[lang.value]||i18n.en)
const isRTL=computed(()=>lang.value==='ar')
const featured=[32,31,14,4].map(id=>products.find(p=>p.id===id)).filter(Boolean)
const tiles=[{title:'Vitamins & Minerals',image:13,icon:Pill,category:'Vitamins & Minerals'},{title:'Gummies',image:26,icon:HeartPulse,category:'Gummies'},{title:'Herbal Oils',image:37,icon:Droplets,category:'Herbal Oils'},{title:'Sports Nutrition',image:22,icon:Dumbbell,category:'Sports & Energy'},{title:'Kids & Syrups',image:6,icon:Baby,category:'Kids & Family'},{title:'Beauty & Personal Care',image:45,icon:Flower2,category:'Beauty & Care'}]
// Show the 20 selected brands under the PROHERB family.
const excludedBrandIds = new Set([1, 5, 6, 12, 14, 20])
const brandLogos = Array.from({ length: 26 }, (_, i) => i + 1)
  .filter(id => !excludedBrandIds.has(id))
  .map(id => ({
    id,
    image: `/images/br${id}.png`
  }))

const markets=[['Gulf','GCC'],['Iraq','IQ'],['Bosnia & Herzegovina','BA'],['Lebanon','LB'],['Georgia','GE'],['Türkiye','TR']]
const activeProduct=computed(()=>products.find(p=>p.slug===route.params.slug))
const filtered=computed(()=>products.filter(p=>(categoryFilter.value==='All'||p.category===categoryFilter.value)&&(brandFilter.value==='All'||p.brand===brandFilter.value)&&(`${p.name} ${p.brand} ${p.category}`).toLowerCase().includes(term.value.toLowerCase())))
const related=computed(()=>products.filter(p=>p.id!==activeProduct.value?.id&&p.category===activeProduct.value?.category).slice(0,4))
const form=ref({name:'',company:'',country:'',email:'',phone:'',product:'',quantity:'',message:''})
function setLang(v){closeProductMenus();lang.value=v;localStorage.setItem('proherb-v2-lang',v)}
function goQuote(product=''){form.value.product=product||form.value.product;router.push('/contact')}
function openCat(cat) {
  const legacyToNew = {
    'Vitamins & Minerals':'vitamins', 'Gummies':'vitamins',
    'Herbal Oils':'herbal', 'Sports & Energy':'sport',
    'Kids & Family':'vitamins', 'Beauty & Care':'beauty'
  }
  const id = legacyToNew[cat] || cat
  router.push({path:'/products', query:id==='All' ? {} : {category:id}})
}
const homeCategory = ref('all')
function browseHomeCategory() {
  router.push({path:'/products', query:homeCategory.value==='all' ? {} : {category:homeCategory.value}})
}
function inquiry(){return `PROHERB — Request a Quote\nName: ${form.value.name}\nCompany: ${form.value.company}\nCountry: ${form.value.country}\nEmail: ${form.value.email}\nPhone: ${form.value.phone}\nProducts: ${form.value.product}\nQuantity: ${form.value.quantity}\nMessage: ${form.value.message}`}
function prepareEmail(){if(!company.email)return copyInquiry();window.location.href=`mailto:${company.email}?subject=${encodeURIComponent('PROHERB — Request a Quote')}&body=${encodeURIComponent(inquiry())}`}
function prepareWa(){if(!company.whatsapp)return copyInquiry();window.open(`https://wa.me/${company.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(inquiry())}`,'_blank','noopener,noreferrer')}
async function copyInquiry(){try{await navigator.clipboard.writeText(inquiry());copied.value=true;setTimeout(()=>copied.value=false,2200)}catch(e){window.prompt('Copy your request:',inquiry())}}
function openFloat(){if(company.whatsapp)window.open(`https://wa.me/${company.whatsapp.replace(/\D/g,'')}`,'_blank','noopener,noreferrer');else goQuote()}
watch(()=>route.fullPath,()=>{closeProductMenus();document.title=`PROHERB | ${route.name==='home'?'The Natural Life':T.value[route.name]||'Products'}`})
watch(isRTL,v=>{document.documentElement.dir=v?'rtl':'ltr';document.documentElement.lang=lang.value})
watch(lang,()=>{document.documentElement.lang=lang.value})
onMounted(()=>{document.documentElement.dir=isRTL.value?'rtl':'ltr';document.documentElement.lang=lang.value})
</script>

<template>
<div class="site-shell" :class="{'is-rtl':isRTL}">
  <header class="site-header">
    <RouterLink to="/" class="logo-link" aria-label="PROHERB home"><img :src="asset('/logo-header.png')" alt="PROHERB — The Natural Life" /></RouterLink>
    <nav class="nav-desktop">
      <template v-for="[key,path] in menu" :key="key">
        <div
          v-if="key==='products'"
          ref="productsNavRef"
          class="pc-nav-parent pc-mega-parent"
          @mouseenter="productsMenuOpen = true"
          @mouseleave="productsMenuOpen = false"
        >
          <button
            type="button"
            class="pc-mega-trigger"
            :class="{ 'nav-active': route.path==='/products' || productsMenuOpen }"
            :aria-expanded="productsMenuOpen"
            aria-controls="pc-mega-panel"
            @click="productsMenuOpen = !productsMenuOpen"
          >{{T[key]}} <ChevronDown :size="14" :class="{'pc-chevron-open':productsMenuOpen}" /></button>
          <Transition name="pc-mega-fade">
            <div v-if="productsMenuOpen" id="pc-mega-panel" class="pc-nav-dropdown pc-mega-panel" @keydown.esc.stop="productsMenuOpen=false">
              <div class="pc-mega-head">
                <div>
                  <small>PROHERB / {{lang==='ar'?'مجموعات المنتجات':lang==='tr'?'ÜRÜN KOLEKSİYONLARI':'PRODUCT COLLECTIONS'}}</small>
                  <strong>{{lang==='ar'?'اكتشف منتجاتنا':lang==='tr'?'Ürünlerimizi keşfedin':'Explore our products'}}</strong>
                </div>
                <span class="pc-mega-headmark">THE NATURAL LIFE</span>
              </div>
              <div class="pc-mega-grid">
                <RouterLink class="pc-mega-item" to="/products" @click="closeProductMenus" :style="{'--pc-tint':allProductsStyle.bg,'--pc-ink':allProductsStyle.color}">
                  <span class="pc-mega-icon"><component :is="allProductsStyle.icon" :size="21" :stroke-width="1.75"/></span>
                  <span class="pc-mega-label">{{lang==='ar'?'كل المنتجات':lang==='tr'?'Tüm Ürünler':'All Products'}}</span>
                  <ArrowUpRight class="pc-mega-arrow" :size="15" />
                </RouterLink>
                <RouterLink v-for="(c,i) in wellnessCategories" :key="c.id" class="pc-mega-item"
                  :to="{path:'/products',query:{category:c.id}}" @click="closeProductMenus"
                  :style="{'--pc-tint':styleForCategory(i,c).bg,'--pc-ink':styleForCategory(i,c).color}">
                  <span class="pc-mega-icon"><ProductMenuArtIcon v-if="specialMenuIcon(c)" :kind="specialMenuIcon(c)" :size="24"/><MedicationCategoryIcon v-else-if="i===4 || i===6" :kind="i===4 ? 'tablet' : 'capsule'" :size="24"/><component v-else :is="styleForCategory(i,c).icon" :size="21" :stroke-width="1.75"/></span>
                  <span class="pc-mega-label">{{c[lang] || c.en}}</span>
                  <ArrowUpRight class="pc-mega-arrow" :size="15" />
                </RouterLink>
              </div>
              <div class="pc-mega-foot">PROHERB <span>✦</span> THE NATURAL LIFE</div>
            </div>
          </Transition>
        </div>
        <RouterLink v-else :to="path" :class="{'nav-active':route.path===path}">{{T[key]}}</RouterLink>
      </template>
    </nav>
    <div class="header-actions"><button class="gold-button header-quote" @click="goQuote()">{{T.quote}} <ArrowRight :size="17"/></button><span class="header-separator"></span><Globe2 :size="18"/>
<div class="flag-select">
  <button
    type="button"
    class="flag-selected"
    @click="flagsOpen = !flagsOpen"
    aria-label="Select language"
  >
  
<img
  :src="`https://flagcdn.com/w80/${lang === 'en' ? 'us' : lang === 'ar' ? 'sa' : 'tr'}.png`"
  alt="Selected language"
/>

    <ChevronDown :size="14" />
  </button>

<Transition name="flag-dropdown">
  <div v-if="flagsOpen" class="flag-options">
    <button
      v-for="item in [
        { code: 'en', flag: 'us' },
        { code: 'ar', flag: 'sa' },
        { code: 'tr', flag: 'tr' }
      ]"
      :key="item.code"
      type="button"
      @click="setLang(item.code); flagsOpen = false"
    >
      
<img
  :src="`https://flagcdn.com/w80/${item.flag}.png`"
  alt="Language flag"
/>

    </button>
  </div>
</Transition>
</div>
<button class="menu-toggle" @click="toggleMobileNav" :aria-expanded="navOpen" aria-label="Toggle menu"><X v-if="navOpen"/><Menu v-else/></button></div>
    <nav v-if="navOpen" ref="mobileNavRef" class="nav-mobile pc-mobile-nav" aria-label="Mobile navigation">
      <template v-for="[key,path] in menu" :key="key">
        <div v-if="key==='products'" class="pc-mobile-products">
          <button type="button" class="pc-mobile-products-trigger" :aria-expanded="mobileProductsOpen" @click="mobileProductsOpen=!mobileProductsOpen">
            <span>{{T.products}}</span><ChevronDown :size="18" :class="{'pc-chevron-open':mobileProductsOpen}"/>
          </button>
          <div v-if="mobileProductsOpen" class="pc-mobile-grid" :dir="isRTL ? 'rtl' : 'ltr'">
            <RouterLink class="pc-mobile-cat" to="/products" @click="closeProductMenus" :style="{'--pc-tint':allProductsStyle.bg,'--pc-ink':allProductsStyle.color}">
              <span class="pc-mobile-icon"><component :is="allProductsStyle.icon" :size="19"/></span><span>{{lang==='ar'?'كل المنتجات':lang==='tr'?'Tüm Ürünler':'All Products'}}</span>
            </RouterLink>
            <RouterLink v-for="(c,i) in wellnessCategories" :key="c.id" class="pc-mobile-cat"
              :to="{path:'/products',query:{category:c.id}}" @click="closeProductMenus"
              :style="{'--pc-tint':styleForCategory(i,c).bg,'--pc-ink':styleForCategory(i,c).color}">
              <span class="pc-mobile-icon"><ProductMenuArtIcon v-if="specialMenuIcon(c)" :kind="specialMenuIcon(c)" :size="23"/><MedicationCategoryIcon v-else-if="i===4 || i===6" :kind="i===4 ? 'tablet' : 'capsule'" :size="23"/><component v-else :is="styleForCategory(i,c).icon" :size="19"/></span><span>{{c[lang] || c.en}}</span>
            </RouterLink>
          </div>
        </div>
        <RouterLink v-else :to="path" @click="closeProductMenus">{{T[key]}}</RouterLink>
      </template>
      <button type="button" @click="closeProductMenus();goQuote()">{{T.quote}}</button>
    </nav>
  </header>
  <!-- Soft-focus backdrop when the Products mega menu is open. -->
  <Transition name="pc-backdrop-fade">
    <div
      v-if="productsMenuOpen || (navOpen && mobileProductsOpen)"
      class="pc-menu-backdrop"
      aria-hidden="true"
      @click="closeProductMenus"
    ></div>
  </Transition>
  <main>
    <template v-if="route.name==='home'">
      <section class="ph-video-hero" aria-label="PROHERB introduction">
        <video
          class="ph-video-hero__video"
          :src="asset('/videos/proherb-hero.mp4')"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          aria-hidden="true"
          tabindex="-1"
        ></video>
        <div class="ph-video-hero__shade" aria-hidden="true"></div>
        <div class="ph-video-hero__content">
          <div class="ph-video-hero__eyebrow"><span class="gold-line"></span>{{ T.eyebrow }}</div>
          <h1>{{ T.hero1 }}<br />{{ T.hero2 }}<br /><em>{{ T.hero3 }}</em></h1>
          <p>{{ T.heroCopy }}</p>
          <div class="ph-video-hero__buttons">
            <RouterLink to="/products" class="green-button">{{ T.explore }} <ArrowRight :size="18" /></RouterLink>
            <RouterLink to="/about" class="outline-button"><Play :size="18" /> {{ T.story }}</RouterLink>
          </div>
          <div class="ph-video-hero__scroll">{{ T.scroll }} <MoveDown :size="18" /></div>
        </div>
      </section>
      <section ref="statsRef" class="metrics container"><div class="metric"><CalendarDays/><span><small>{{T.founded}}</small><strong class="count-value">{{foundedCount}}</strong></span></div><div class="metric"><ChartNoAxesColumnIncreasing/><span><strong class="count-value">${{salesCount.toFixed(1)}}M+</strong><small>{{T.sales}}</small></span></div><div class="metric"><Layers3/><span><strong class="count-value">{{brandCount}}</strong><small>{{T.brandLines}}</small></span></div><div class="metric last"><Globe2/><span><b>{{T.presence}}</b><small>Gulf · Iraq · Bosnia & Herzegovina<br/>Lebanon · Georgia · Türkiye</small></span></div></section>

      <!-- Brand family: seamless, continuously moving logo strip -->
      <section class="ph-brand-family" aria-label="PROHERB brand family">
        <div class="ph-brand-family__heading container">
          <div class="ph-brand-family__eyebrow">
            <span class="ph-brand-family__rule"></span>
            {{ lang === 'ar' ? 'عائلة علامات PROHERB' : lang === 'tr' ? 'PROHERB MARKA AİLESİ' : 'THE PROHERB BRAND FAMILY' }}
          </div>
          <h2>
            {{ lang === 'ar' ? '20 علامة تجارية. هوية واحدة.' : lang === 'tr' ? '20 Marka. Tek Bir Çatı.' : '20 Brands. One PROHERB.' }}
          </h2>
          <p>
            {{ lang === 'ar' ? 'علاماتنا التجارية، جميعها تحت مظلة PROHERB.' : lang === 'tr' ? 'Tüm markalarımız PROHERB çatısı altında.' : 'Our brands, united under the PROHERB umbrella.' }}
          </p>
        </div>

        <div class="ph-brand-family__viewport" dir="ltr">
          <div class="ph-brand-family__track">
            <div v-for="copy in 2" :key="copy" class="ph-brand-family__group" :aria-hidden="copy === 2 ? 'true' : undefined">
              <div v-for="brand in brandLogos" :key="`${copy}-${brand.id}`" class="ph-brand-family__item">
                <img :src="asset(brand.image)" :alt="copy === 1 ? `PROHERB brand ${brand.id}` : ''" loading="lazy" draggable="false" />
              </div>
            </div>
          </div>
        </div>
        <div class="ph-brand-family__footer" aria-hidden="true">PROHERB <span>✦</span> THE NATURAL LIFE</div>
      </section>

     
    <PortfolioWideSlider :lang="lang" :asset="asset" />

<HomeDiscovery mode="discover" :lang="lang" :products="products" :asset="asset" />

      <section class="ph-editorial container section-space">
        
<div class="ph-editorial-photo">
<img :src="asset('/images/pro1.png')"
    alt="PROHERB - From Nature to Global Markets"
    loading="lazy"
  />


</div>

        <div class="ph-editorial-copy"><div class="section-kicker"><span class="gold-line"></span>{{T.aboutSmall}}</div>
          <h2>{{lang==='ar'?'من الطبيعة إلى أسواق العالم':lang==='tr'?'Doğadan Dünya Pazarlarına':'From Nature to Global Markets'}}</h2>
          <p>{{T.aboutCopy}}</p>
          <div class="ph-values">
            <div><ShieldCheck :size="25"/><span><b>{{T.trust1}}</b><small>{{lang==='ar'?'نهج يضع جودة المنتجات في الأولوية':lang==='tr'?'Ürün kalitesini öne alan yaklaşım':'A portfolio built with a quality-first mindset'}}</small></span></div>
            <div><Globe2 :size="25"/><span><b>{{T.trust2}}</b><small>{{lang==='ar'?'تعاون مع شركاء في أسواق متعددة':lang==='tr'?'Farklı pazarlarda iş ortaklıkları':'Relationships across diverse international markets'}}</small></span></div>
            <div><Layers3 :size="25"/><span><b>{{T.trust3}}</b><small>{{lang==='ar'?'مجموعة واسعة من فئات العناية والمكملات':lang==='tr'?'Geniş ürün kategorileri':'Multiple wellness and supplement categories'}}</small></span></div>
          </div>
          <RouterLink to="/about" class="outline-gold">{{T.aboutMore}} <ArrowRight :size="17"/></RouterLink>
        </div>
      </section>
      <HomeDiscovery mode="insights" :lang="lang" :products="products" :asset="asset" />

      <section class="markets-band"><div class="container markets-inner"><div class="market-name"><div class="section-kicker">{{T.marketsSmall}}</div><h2>{{T.marketsTitle}}</h2></div><div class="markets-list"><div v-for="[name,iso] in markets" :key="iso"><Globe2 :size="23" stroke-width="1.4"/><span>{{name}}</span></div></div></div></section>
      <section class="home-cta"><div class="container home-cta-inner"><div><div class="section-kicker"><span class="gold-line"></span>PROHERB / PARTNERSHIPS</div><h2>{{T.ctaTitle}}</h2><p>{{T.ctaCopy}}</p></div><button @click="goQuote()" class="green-button">{{T.start}} <ArrowUpRight :size="18"/></button></div></section>
    </template>
<template v-else-if="route.name==='about'">
  <AboutLuxury
    :lang="lang"
    @quote="goQuote()"
  />
</template>
    <template v-else-if="route.name==='experience'">
      <ExperienceLuxury :lang="lang" @quote="goQuote()" />
    </template>
    <template v-else-if="route.name==='products'">
      <ProductsLuxury :lang="lang" :products="products" :asset="asset" @quote="goQuote" />
    </template>
    <template v-else-if="route.name==='detail'&&activeProduct"><section class="product-detail container"><div class="product-detail-art" :style="{'--accent':activeProduct.color}"><button class="detail-back" @click="router.push('/products')"><ArrowLeft :size="16"/> {{T.products}}</button><img :src="asset(activeProduct.image)" :alt="activeProduct.name"/></div><div class="detail-copy"><span class="section-kicker"><span class="gold-line"></span>{{activeProduct.brand}} / {{T.detail}}</span><h1>{{activeProduct.name}}</h1><ProductDetailsContent :product="activeProduct" :lang="lang" /><p>{{T.disclaimer}}</p><dl><div><dt>{{T.spec}}</dt><dd>{{activeProduct.specification}}</dd></div><div><dt>{{T.category}}</dt><dd>{{activeProduct.category}}</dd></div><div><dt>{{T.brand}}</dt><dd>{{activeProduct.brand}}</dd></div></dl><button class="green-button" @click="goQuote(activeProduct.name)">{{T.ask}} <ArrowRight :size="18"/></button></div></section><section class="related container section-space"><div class="section-top"><h2>{{T.related}}</h2><RouterLink to="/products" class="subtle-link">{{T.viewAll}} <ArrowRight :size="16"/></RouterLink></div><div class="catalog-grid"><RouterLink v-for="p in related" :key="p.id" class="catalog-product" :to="`/products/${p.slug}`"><div class="catalog-img"><img :src="asset(p.image)" :alt="p.name"/></div><h3>{{p.name}}</h3><p>{{p.specification}}</p></RouterLink></div></section></template>
    <template v-else-if="route.name==='contact'"><section class="interior-hero contact-hero"><div class="container"><div class="section-kicker"><span class="gold-line"></span>CONTACT / BUSINESS PARTNERSHIPS</div><h1>{{T.contactHeadline}}</h1><p>{{T.contactCopy}}</p></div></section><section class="contact-section container"><div class="contact-side"><div class="section-kicker"><span class="gold-line"></span>PROHERB · THE NATURAL LIFE</div><h2>{{T.inquiry}}</h2><p>{{T.inquiryText}}</p><div class="contact-facts"><span><MapPin :size="20"/> Türkiye</span><span><Globe2 :size="20"/> International Markets</span></div></div><form class="quote-form" @submit.prevent="prepareEmail"><div class="quote-form-title">{{T.quote}} <ArrowUpRight :size="24"/></div><div class="form-grid"><label>{{T.name}} *<input v-model.trim="form.name" required autocomplete="name"/></label><label>{{T.company}}<input v-model.trim="form.company" autocomplete="organization"/></label><label>{{T.country}} *<input v-model.trim="form.country" required/></label><label>{{T.email}} *<input v-model.trim="form.email" required type="email" autocomplete="email"/></label><label>{{T.phone}}<input v-model.trim="form.phone" type="tel" autocomplete="tel"/></label><label>{{T.quantity}}<input v-model.trim="form.quantity"/></label></div><label>{{T.product}}<input v-model.trim="form.product"/></label><label>{{T.message}}<textarea v-model.trim="form.message" rows="5"></textarea></label><div class="form-actions"><button type="submit" class="green-button"><Mail :size="18"/> {{T.sendEmail}}</button><button type="button" class="outline-button" @click="prepareWa"><MessageCircle :size="18"/> {{T.sendWa}}</button><button type="button" class="outline-button" @click="copyInquiry"><Check v-if="copied" :size="18"/><Copy v-else :size="18"/> {{copied?T.copySuccess:T.copy}}</button></div><p class="form-disclaimer">{{T.contactMissing}}</p></form></section></template>
  </main>
  <footer class="footer"><div class="container footer-main"><div class="footer-company"><RouterLink to="/" class="footer-logo"><img :src="asset('/logo-footer.png')" alt="PROHERB"/></RouterLink><p>{{T.footerText}}</p><div class="social-line"><span aria-label="Instagram"><Instagram :size="20"/></span><span aria-label="LinkedIn"><Linkedin :size="20"/></span><span aria-label="Facebook"><Facebook :size="20"/></span><span aria-label="YouTube"><Youtube :size="20"/></span></div></div><div class="footer-column"><h3>{{T.footerCategories}}</h3><button v-for="c in tiles.slice(0,6)" :key="c.title" @click="openCat(c.category)">{{c.title}} <ArrowRight :size="15"/></button></div><div class="footer-column"><h3>{{T.quick}}</h3><RouterLink v-for="[key,path] in menu.slice(1)" :key="key" :to="path">{{T[key]}} <ArrowRight :size="15"/></RouterLink></div><div class="footer-column contact-col"><h3>{{T.contact}}</h3><span><MapPin :size="17"/> Türkiye · International</span><span><Mail :size="17"/> {{company.email||'info@proherbmd.com'}}</span><span><Phone :size="17"/> {{company.phone||'+90 553 935 55 59'}}</span></div><div class="footer-quote"><h3>{{T.inquiry}}</h3><p>{{T.inquiryText}}</p><button class="gold-button" @click="goQuote()">{{T.quote}} <ArrowRight :size="16"/></button></div></div><div class="footer-brand-backdrop" aria-hidden="true"><span v-for="b in brands.slice(0,12)" :key="b">{{b}}</span></div><div class="container footer-bottom"><span>© {{new Date().getFullYear()}} PROHERB®. {{T.rights}}</span><b>THE NATURAL LIFE · EST. 2018</b></div></footer>
  <button class="whatsapp-float" @click="openFloat" aria-label="WhatsApp / Request quote"><MessageCircle :size="25"/></button>
</div>
</template>


<style>
/* Homepage hero video — isolated from the former image-slider styles. */
.ph-video-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: min(820px, 94svh);
  min-height: max(620px, calc(100svh - 82px));
  width: 100%;
  overflow: hidden;
  background: #102d25;
  color: #fff;
}
.ph-video-hero__video,
.ph-video-hero__shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.ph-video-hero__video {
  z-index: -2;
  object-fit: cover;
  object-position: center;
}
.ph-video-hero__shade {
  z-index: -1;
  background: linear-gradient(90deg, rgba(4, 22, 18, .78) 0%, rgba(4, 22, 18, .56) 48%, rgba(4, 22, 18, .32) 100%);
}

.ph-video-hero__content {
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  margin: 0;

  padding: 96px 5% 110px;

  position: relative;
  z-index: 1;

  text-align: left;
  direction: ltr;

  text-shadow: 0 2px 15px rgba(0, 0, 0, .32);
}

/* اللغة العربية تبقى على اليمين */
.is-rtl .ph-video-hero__content {
  text-align: right;
  direction: rtl;
}

.ph-video-hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #e9d5a5;
  font-size: clamp(10px, 1vw, 13px);
  letter-spacing: .15em;
  font-weight: 700;
  text-transform: uppercase;
}
.ph-video-hero h1 {
  margin: 24px 0;
  color: #fff;
  font-size: clamp(46px, 6.1vw, 94px);
  line-height: 1.07;
  font-weight: 700;
  letter-spacing: -.045em;
  max-width: 940px;
}
.ph-video-hero h1 em { color: #ddc18a; font-style: italic; }
.ph-video-hero__content > p {
  color: #f3f3ed;
  margin: 0 0 32px;
  max-width: 640px;
  font-size: clamp(15px, 1.45vw, 18px);
  line-height: 1.8;
}
.ph-video-hero__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}
.ph-video-hero__buttons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-shadow: none;
}
.ph-video-hero__buttons .outline-button {
  border: 1px solid rgba(255,255,255,.65);
  color: #fff;
  background: rgba(0,0,0,.12);
}
.ph-video-hero__scroll {
  position: absolute;
  bottom: 33px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  letter-spacing: .16em;
  color: rgba(255,255,255,.88);
}
.is-rtl .ph-video-hero__shade,
[dir="rtl"] .ph-video-hero__shade {
  background: linear-gradient(270deg, rgba(4, 22, 18, .78) 0%, rgba(4, 22, 18, .56) 48%, rgba(4, 22, 18, .32) 100%);
}
@media (max-width: 700px) {
  .ph-video-hero { min-height: max(650px, calc(100svh - 70px)); }
  .ph-video-hero__content { padding: 80px 24px 92px; }
  .ph-video-hero__shade { background: rgba(4, 22, 18, .65); }
  .ph-video-hero h1 { font-size: clamp(42px, 11vw, 60px); }
  .ph-video-hero__buttons { align-items: stretch; }
  .ph-video-hero__scroll { bottom: 26px; }
}
@media (prefers-reduced-motion: reduce) {
  .ph-video-hero__video { display: none; }
  .ph-video-hero { background: linear-gradient(115deg, #102d25, #284e3a); }
}

/* PROHERB brand family — logo-only, seamless horizontal marquee */
.ph-brand-family {
  position: relative;
  padding: 76px 0 58px;
  overflow: hidden;
  background: linear-gradient(180deg, #fff 0%, #f8faf7 58%, #fff 100%);
  color: #103e32;
  text-align: center;
}
.ph-brand-family__heading { padding: 0 22px 31px; }
.ph-brand-family__eyebrow {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  color: #af863c;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .18em;
}
.ph-brand-family__rule { width: 26px; height: 1px; background: #c7a468; }
.ph-brand-family h2 {
  margin: 14px 0 9px;
  color: #103e32;
  font-size: clamp(27px, 3.3vw, 44px);
  line-height: 1.15;
  letter-spacing: -.035em;
}
.ph-brand-family__heading p { margin: 0; color: #718179; font-size: 14px; }
.ph-brand-family__viewport {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 17px 0 20px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
}
.ph-brand-family__track {
  display: flex;
  width: max-content;
animation: ph-brand-marquee 95s linear infinite;
  will-change: transform;
}
.ph-brand-family__viewport:hover .ph-brand-family__track,
.ph-brand-family__viewport:focus-within .ph-brand-family__track {
  animation-duration: 105s;
}
.ph-brand-family__group {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 16px;
  padding-right: 16px;
}
.ph-brand-family__item {
  display: flex;
  flex: 0 0 210px;
  width: 210px;
  height: 138px;
  align-items: center;
  justify-content: center;
  padding: 14px 16px;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid rgba(16, 62, 50, .09);
  border-radius: 18px;
  box-shadow: 0 8px 28px rgba(14, 50, 41, .07);
  transition: box-shadow .3s ease,
              transform .3s ease,
              border-color .3s ease;
}
.ph-brand-family__item:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(14,50,41,.12);
  border-color: rgba(177,137,66,.32);
}
.ph-brand-family__item img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}
@keyframes ph-brand-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.ph-brand-family__footer {
  margin-top: 17px;
  color: #a6b2ab;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .21em;
}
.ph-brand-family__footer span { color: #bb9556; margin: 0 8px; }
@media (max-width: 700px) {
  .ph-brand-family { padding: 52px 0 42px; }
  .ph-brand-family__heading { padding-bottom: 21px; }
  .ph-brand-family__group { gap: 11px; padding-right: 11px; }
.ph-brand-family__item {
  flex-basis: 162px;
  width: 162px;
  height: 110px;
  padding: 12px;
  border-radius: 15px;
}
  .ph-brand-family__track { animation-duration: 85s; }
  .ph-brand-family__viewport { -webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent); mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent); }
}
@media (prefers-reduced-motion: reduce) {
  .ph-brand-family__track { animation: none; }
  .ph-brand-family__viewport { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
  .ph-brand-family__group:nth-child(2) { display: none; }
}



/* PROHERB premium responsive mega menu: desktop + touch navigation */
.pc-mega-parent { position:static!important; display:flex; align-items:center; height:100%; }
.pc-mega-trigger { height:100%; display:flex; align-items:center; gap:7px; padding:0; border:0; background:transparent; color:#183d36; font-size:13px; font-weight:700; cursor:pointer; }
.pc-mega-trigger svg, .pc-mobile-products-trigger svg { transition:transform .24s ease; }
.pc-chevron-open { transform:rotate(180deg); }
.pc-mega-trigger:hover,.pc-mega-trigger.nav-active { color:#9b7634; }
.site-header .pc-mega-panel.pc-nav-dropdown { position:absolute!important; z-index:100; display:block!important; top:calc(100% - 2px)!important; left:50%!important; right:auto!important; width:min(1050px, calc(100vw - 46px))!important; max-width:none!important; max-height:min(78vh, 780px)!important; overflow-y:auto!important; transform:translateX(-50%)!important; margin:0!important; padding:24px!important; background:#fff!important; border:1px solid #e1e9e3!important; border-radius:0 0 22px 22px!important; box-shadow:0 24px 70px rgba(4,45,33,.17)!important; opacity:1!important; visibility:visible!important; pointer-events:auto!important; }
.pc-mega-head { display:flex; justify-content:space-between; gap:16px; align-items:center; padding:0 3px 19px; border-bottom:1px solid #e8eee8; margin-bottom:17px; }
.pc-mega-head div { display:flex; flex-direction:column; gap:6px; }
.pc-mega-head small { color:#ae8e58; font-size:10px; font-weight:800; letter-spacing:.14em; }
.pc-mega-head strong { color:#153e32; font-family:'Playfair Display',Georgia,serif; font-size:clamp(24px,2.4vw,32px); font-weight:600; }
.pc-mega-headmark { font-size:10px; color:#9bab9f; letter-spacing:.18em; white-space:nowrap; }
.pc-mega-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:11px; }
.site-header .pc-mega-panel .pc-mega-item { height:auto!important; min-height:69px; display:flex!important; flex-direction:row!important; gap:11px; align-items:center; padding:11px 12px!important; border:1px solid color-mix(in srgb,var(--pc-ink) 14%,white)!important; border-radius:13px!important; color:#254338!important; background:var(--pc-tint)!important; font-size:12px!important; line-height:1.4!important; font-weight:750!important; text-align:start; transition:transform .22s ease,box-shadow .22s ease,filter .22s ease; }
.site-header .pc-mega-panel .pc-mega-item::after { display:none!important; }
.site-header .pc-mega-panel .pc-mega-item:hover,.site-header .pc-mega-panel .pc-mega-item:focus-visible { transform:translateY(-3px); filter:saturate(1.13); box-shadow:0 9px 24px rgba(12,52,39,.11); outline:none; }
.pc-mega-icon { display:grid; place-items:center; background:rgba(255,255,255,.78); border-radius:10px; height:43px; width:43px; flex:none; color:var(--pc-ink); }
.pc-mega-label { min-width:0; flex:1; }
.pc-mega-arrow { color:var(--pc-ink); opacity:.6; flex:none; transition:transform .2s; }
.pc-mega-item:hover .pc-mega-arrow { transform:translate(2px,-2px); }
.pc-mega-foot { text-align:center; font-size:10px; color:#91a39a; letter-spacing:.16em; margin-top:19px; }
.pc-mega-foot span { color:#c29a54; }
.pc-mega-fade-enter-active,.pc-mega-fade-leave-active { transition:opacity .18s ease,translate .18s ease; }
.pc-mega-fade-enter-from,.pc-mega-fade-leave-to { opacity:0; translate:0 -8px; }
/* Mobile/tablet: Products is a true accordion, not an instant navigation link. */
@media(max-width:900px) {
  .site-header .pc-mobile-nav.nav-mobile { display:flex; flex-direction:column; gap:11px; top:76px; padding:20px; max-height:calc(100dvh - 76px); overflow-y:auto; overscroll-behavior:contain; z-index:80; }
  .pc-mobile-products { width:100%; }
  .pc-mobile-products-trigger { display:flex; justify-content:space-between; align-items:center; width:100%; background:#f0f6f2!important; border:1px solid #d9e7dc!important; border-radius:12px; padding:14px 15px!important; font-weight:800; color:#163f34; text-align:start; }
  .pc-mobile-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; padding:12px 0 5px; }
  .pc-mobile-nav .pc-mobile-cat { display:flex; align-items:center; gap:9px; border:1px solid #e0e9e1; border-radius:11px; padding:10px!important; background:var(--pc-tint)!important; color:#234137!important; font-weight:750!important; font-size:12px; line-height:1.35; min-height:65px; white-space:normal; }
  .pc-mobile-icon { height:35px; width:35px; border-radius:9px; display:grid; place-items:center; flex:none; background:#ffffffc8; color:var(--pc-ink); }
  .pc-mobile-cat:active { transform:scale(.98); }
}
@media(max-width:480px) {
  .site-header .pc-mobile-nav.nav-mobile { padding:14px; gap:12px; }
  .pc-mobile-grid { gap:7px; }
  .pc-mobile-nav .pc-mobile-cat { font-size:11px; gap:7px; padding:8px!important; min-height:62px; }
  .pc-mobile-icon { width:30px; height:33px; }
}
@media(prefers-reduced-motion:reduce) { .pc-mega-item,.pc-chevron-open,.pc-mega-fade-enter-active,.pc-mega-fade-leave-active { transition:none!important; } }


/* Products menu: blur the page behind the open menu, never the menu itself. */
.site-shell > .site-header {
  z-index: 1001;
}
.pc-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(8, 26, 22, .30);
  -webkit-backdrop-filter: blur(7px);
  backdrop-filter: blur(7px);
  cursor: default;
}
.pc-backdrop-fade-enter-active,
.pc-backdrop-fade-leave-active { transition: opacity .25s ease; }
.pc-backdrop-fade-enter-from,
.pc-backdrop-fade-leave-to { opacity: 0; }
@media (max-width: 900px) {
  .pc-menu-backdrop {
    background: rgba(8, 26, 22, .26);
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pc-backdrop-fade-enter-active,
  .pc-backdrop-fade-leave-active { transition: none; }
}

</style>
