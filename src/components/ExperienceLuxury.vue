<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ExperienceWorldMap from './ExperienceWorldMap.vue'
import { ArrowUpRight, ArrowDown, Leaf, Layers3, Sparkles, HeartHandshake, Globe2, ShieldCheck, Baby, UsersRound, ArrowRight, CheckCircle2 } from 'lucide-vue-next'

const props = defineProps({ lang: { type: String, default: 'en' } })
const emit = defineEmits(['quote'])
const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
const t = computed(() => content[props.lang] || content.en)
const rtl = computed(() => props.lang === 'ar')

const content = {
  en: {
    eyebrow:'PROHERB / OUR EXPERIENCE', heroA:'Built with', heroB:'purpose.', heroC:'Growing with trust.', heroP:'Since 2018, we have shaped a diverse world of PROHERB products and brands — bringing natural inspiration, careful presentation and long-term partnerships together.', discover:'Discover our journey', heroLabel:'FROM OUR FIRST STEPS TO A GROWING BRAND FAMILY',
    ribbonA:'SINCE 2018', ribbonB:'20 BRANDS IN OUR CURRENT SHOWCASE', ribbonC:'CONNECTED TO INTERNATIONAL MARKETS',
    storyTag:'01 / THE JOURNEY', storyTitle:'Experience is built, one thoughtful step at a time.', storyP:'PROHERB began with an ambition to bring a diverse wellness portfolio under one recognizable identity. Over time, the collection has expanded across formats, brand expressions and markets — guided by an ongoing focus on presentation, consistency and trusted relationships.', storyQuote:'Growth is more than reaching new places. It is giving every product a place in a clear, coherent brand family.',
    craftTag:'02 / THE CRAFT', craftTitle:'One company. Many ways to bring an idea to life.', craftP:'From product concepts to distinctive packaging and brand expression, PROHERB connects different product lines with a shared visual language.', craftItems:[['01','PRODUCT THINKING','A range of formats and product concepts for diverse preferences.'],['02','BRAND CREATION','Distinct names and identities designed to remain part of the PROHERB family.'],['03','PRESENTATION & DETAIL','Thoughtful packaging, legibility, color and a consistent brand signature.']],
    brandsTag:'03 / THE BRAND FAMILY', brandsTitle:'Different identities. One PROHERB.', brandsP:'The brand family brings multiple visual worlds together under the original PROHERB umbrella.', brandsCount:'BRANDS', brandsFoot:'The 20 logos currently featured on our homepage',
    peopleTag:'04 / FOR DIFFERENT GENERATIONS', peopleTitle:'A broader idea of everyday wellbeing.', peopleP:'Our portfolio includes formats and product lines that speak to different preferences and life stages. We aim for a welcoming, understandable experience for families, younger audiences and older generations alike.', kidsTitle:'For families & little ones', kidsBody:'Colorful presentations and familiar formats help make the collection approachable for families. Age suitability and use must always follow each product’s approved labeling.', seniorsTitle:'For older generations', seniorsBody:'Clear communication, easy-to-recognize packaging and a range of formats can support a more accessible browsing experience. Suitability depends on each product’s official instructions.', peopleNote:'Product suitability, safety and age recommendations must be verified against official product documentation; these are brand-design goals, not medical claims.',
    reachTag:'05 / BEYOND BORDERS', reachTitle:'A story that extends beyond one market.', reachP:'PROHERB reports business relationships across Türkiye, the Gulf, Iraq, Bosnia & Herzegovina, Lebanon and Georgia. Each connection has been part of its broader journey into international markets.', locations:['Türkiye','Gulf markets','Iraq','Bosnia & Herzegovina','Lebanon','Georgia'],
    principleTag:'06 / WHAT DRIVES US', principleTitle:'The values behind the experience.', principles:[['Consistency','A recognizable identity across a diverse product family.'],['Care in detail','Considered visuals, packaging and clear communication.'],['Long-term connections','A preference for lasting relationships over one-time introductions.']],
    endingTag:'THE JOURNEY CONTINUES', endingTitle:'A growing family. A lasting signature.', endingP:'Explore the products behind the story or start a conversation about working together.', explore:'Explore our products', contact:'Start a partnership', source:'Company history and reach described using company-provided information; quality and safety claims require supporting documentation.'
  },
  ar: {
    eyebrow:'PROHERB / خبرتنا', heroA:'خبرة صُنعت',heroB:'بهدف.',heroC:'ونموّ بُني على الثقة.',heroP:'منذ عام 2018، نعمل على بناء عالم متنوع من منتجات وعلامات PROHERB، يجمع الإلهام من الطبيعة والاهتمام بالتفاصيل والشراكات طويلة الأمد.',discover:'اكتشف رحلتنا',heroLabel:'من خطواتنا الأولى إلى عائلة علامات متنامية',
    ribbonA:'منذ 2018',ribbonB:'20 علامة في معرضنا الحالي',ribbonC:'حضور في أسواق دولية',
    storyTag:'01 / رحلتنا',storyTitle:'الخبرة تتكوّن خطوة مدروسة بعد خطوة.',storyP:'انطلقت PROHERB بطموح جمع مجموعة متنوعة من منتجات العناية تحت هوية واحدة مميزة. ومع الوقت توسّعت المجموعة لتشمل أشكال منتجات وعلامات وأسواقاً مختلفة، مع التركيز على وضوح الهوية والاستمرارية وبناء العلاقات.',storyQuote:'النمو ليس الوصول إلى أماكن جديدة فقط، بل منح كل منتج مكاناً ضمن عائلة متناسقة وواضحة.',
    craftTag:'02 / خبرتنا',craftTitle:'شركة واحدة. طرق متعددة لتحويل الفكرة إلى منتج.',craftP:'من مفهوم المنتج إلى تصميم العبوة وهوية البراند، تجمع PROHERB خطوط منتجات متنوعة تحت لغة بصرية مشتركة.',craftItems:[['01','تطوير أفكار المنتجات','تنوّع في الأشكال والمفاهيم لتناسب تفضيلات مختلفة.'],['02','صناعة هوية البراند','أسماء وهويات مميزة تظل جزءاً من عائلة PROHERB.'],['03','العبوة والتفاصيل','الاهتمام بتصميم العبوات والوضوح والألوان وبصمة العلامة الموحدة.']],
    brandsTag:'03 / عائلة البراندات',brandsTitle:'هويات مختلفة. ومظلة واحدة: PROHERB.',brandsP:'تجمع عائلة العلامات عوالم بصرية متعددة تحت الشركة الأم PROHERB.',brandsCount:'علامة',brandsFoot:'الشعارات العشرون المعروضة حالياً على صفحتنا الرئيسية',
    peopleTag:'04 / لكل الأجيال',peopleTitle:'مفهوم أوسع للعناية اليومية.',peopleP:'تتضمن مجموعتنا أشكالاً وخطوط منتجات تخاطب تفضيلات ومراحل عمرية متنوعة. نطمح لتقديم تجربة واضحة وودودة للعائلات والصغار وكبار السن.',kidsTitle:'للعائلات والصغار',kidsBody:'تساعد الألوان والتصاميم المرحة وأشكال المنتجات المألوفة في تقديم تجربة أقرب للعائلات. أما ملاءمة المنتج للعمر واستخدامه فتُحدَّد حصراً وفق تعليمات العبوة المعتمدة.',seniorsTitle:'لكبار السن',seniorsBody:'وضوح المعلومات وسهولة تمييز العبوات وتنوع الأشكال عناصر تساعد على تصفح المنتجات براحة أكبر. وتبقى ملاءمة كل منتج مرتبطة بتعليماته الرسمية.',peopleNote:'يجب التحقق من السلامة وملاءمة العمر وتعليمات الاستخدام من وثائق كل منتج الرسمية؛ هذه أهداف في تصميم التجربة وليست ادعاءات طبية.',
    reachTag:'05 / خارج الحدود',reachTitle:'حكاية تمتد إلى أكثر من سوق.',reachP:'تشير معلومات الشركة إلى علاقات تجارية في تركيا والخليج والعراق والبوسنة والهرسك ولبنان وجورجيا، ضمن رحلة توسّعها في الأسواق الدولية.',locations:['تركيا','أسواق الخليج','العراق','البوسنة والهرسك','لبنان','جورجيا'],
    principleTag:'06 / ما يقودنا',principleTitle:'قيم تصنع هذه التجربة.',principles:[['الاستمرارية','هوية واضحة تجمع عائلة منتجات متنوعة.'],['الاهتمام بالتفاصيل','تصميم مدروس وعبوات واضحة وتواصل مفهوم.'],['علاقات طويلة الأمد','السعي لشراكات تستمر وتتطور مع الوقت.']],
    endingTag:'رحلتنا مستمرة',endingTitle:'عائلة تنمو. وبصمة تبقى.',endingP:'اكتشف منتجاتنا أو ابدأ حواراً حول فرص التعاون.',explore:'استكشف المنتجات',contact:'ابدأ شراكة',source:'تاريخ الشركة وانتشارها مبنيّان على المعلومات المقدمة منها؛ ادعاءات الجودة والسلامة تحتاج إلى وثائق داعمة.'
  },
  tr: {
    eyebrow:'PROHERB / DENEYİMİMİZ',heroA:'Özenle',heroB:'geliştirildi.',heroC:'Güvenle büyüyor.',heroP:'2018’den bu yana doğal ilhamı, özenli sunumu ve uzun vadeli iş birliklerini bir araya getirerek PROHERB ürün ve markalarından oluşan geniş bir dünya kuruyoruz.',discover:'Yolculuğumuzu keşfedin',heroLabel:'İLK ADIMLARDAN BÜYÜYEN MARKA AİLESİNE',
    ribbonA:'2018’DEN BERİ',ribbonB:'GÜNCEL VİTRİNİMİZDE 20 MARKA',ribbonC:'ULUSLARARASI PAZAR BAĞLANTILARI',
    storyTag:'01 / YOLCULUK',storyTitle:'Deneyim, her seferinde özenli bir adımla oluşur.',storyP:'PROHERB, farklı iyi yaşam ürünlerini tanınabilir bir kimlik altında buluşturma hedefiyle yola çıktı. Zamanla portföy; farklı ürün formları, marka kimlikleri ve pazarlara yayıldı. Sunumda tutarlılık ve uzun vadeli ilişkiler bu sürecin merkezinde yer aldı.',storyQuote:'Büyümek yalnızca yeni pazarlara ulaşmak değil, her ürüne tutarlı bir marka ailesinde yer açmaktır.',
    craftTag:'02 / UZMANLIK',craftTitle:'Tek şirket. Bir fikri hayata geçirmenin birçok yolu.',craftP:'Ürün fikirlerinden özgün ambalaj ve marka kimliğine kadar PROHERB, çeşitli ürün serilerini ortak bir görsel dille birleştirir.',craftItems:[['01','ÜRÜN YAKLAŞIMI','Farklı tercihlere yönelik çeşitli format ve ürün fikirleri.'],['02','MARKA OLUŞTURMA','PROHERB ailesine ait, kendine özgü isim ve kimlikler.'],['03','SUNUM VE DETAY','Ambalaj, okunaklılık, renk ve tutarlı marka imzasına özen.']],
    brandsTag:'03 / MARKA AİLESİ',brandsTitle:'Farklı kimlikler. Tek PROHERB.',brandsP:'Marka ailemiz, farklı görsel dünyaları PROHERB çatısı altında buluşturuyor.',brandsCount:'MARKA',brandsFoot:'Ana sayfamızda şu anda sergilenen 20 marka logosu',
    peopleTag:'04 / FARKLI NESİLLER İÇİN',peopleTitle:'Günlük iyi yaşama daha geniş bir bakış.',peopleP:'Portföyümüzde farklı tercih ve yaşam evrelerine hitap eden ürün biçimleri ve serileri bulunuyor. Aileler, gençler ve ileri yaştaki kullanıcılar için anlaşılır ve sıcak bir deneyim amaçlıyoruz.',kidsTitle:'Aileler ve çocuklar için',kidsBody:'Renkli tasarımlar ve tanıdık ürün biçimleri, aileler için yaklaşılabilir bir deneyime katkı sağlar. Yaşa uygunluk ve kullanım her ürünün onaylı etiketine göre belirlenmelidir.',seniorsTitle:'İleri yaş grupları için',seniorsBody:'Açık iletişim, kolay ayırt edilen ambalajlar ve farklı ürün biçimleri daha erişilebilir bir inceleme deneyimi sunabilir. Uygunluk ürünün resmî talimatlarına bağlıdır.',peopleNote:'Ürün güvenliği, yaşa uygunluk ve kullanım bilgileri resmî belgelerle doğrulanmalıdır; bunlar tıbbi iddia değil, deneyim tasarımı hedefleridir.',
    reachTag:'05 / SINIRLARIN ÖTESİNDE',reachTitle:'Bir pazardan daha öteye uzanan hikâye.',reachP:'Şirket bilgilerine göre PROHERB; Türkiye, Körfez ülkeleri, Irak, Bosna Hersek, Lübnan ve Gürcistan’da ticari ilişkiler geliştirmiştir.',locations:['Türkiye','Körfez ülkeleri','Irak','Bosna Hersek','Lübnan','Gürcistan'],
    principleTag:'06 / BİZİ YÖNLENDİRENLER',principleTitle:'Deneyimin arkasındaki değerler.',principles:[['Tutarlılık','Çeşitli ürünleri birleştiren tanınabilir marka kimliği.'],['Detaylara özen','Düşünülmüş görseller, ambalajlar ve açık iletişim.'],['Uzun vadeli bağlar','Tek seferlik tanışmalar yerine kalıcı ilişkiler.']],
    endingTag:'YOLCULUK DEVAM EDİYOR',endingTitle:'Büyüyen bir aile. Kalıcı bir imza.',endingP:'Hikâyenin arkasındaki ürünleri keşfedin veya iş birliği için iletişime geçin.',explore:'Ürünleri keşfedin',contact:'İş birliği başlatın',source:'Şirket geçmişi ve pazar bilgileri şirket beyanına dayanır; kalite ve güvenlik iddiaları destekleyici belgeler gerektirir.'
  }
}
</script>

<template>
  <div class="ex-page" :dir="rtl ? 'rtl' : 'ltr'">
    <section class="ex-hero">
      <div class="ex-hero-glow" aria-hidden="true"></div>
      <div class="ex-wrap ex-hero-layout">
        <div class="ex-hero-copy">
          <div class="ex-kicker ex-light"><span></span>{{t.eyebrow}}</div>
          <h1>{{t.heroA}} <em>{{t.heroB}}</em><br/><strong>{{t.heroC}}</strong></h1>
          <p>{{t.heroP}}</p>
          <a href="#ex-journey" class="ex-scroll">{{t.discover}} <ArrowDown :size="18"/></a>
        </div>
        <div class="ex-hero-visual" aria-hidden="true">
          <div class="ex-visual-halo"></div>
          <img :src="asset('/images/proherb1.png')" alt=""/>
          <div class="ex-visual-mark"><span></span></div>
          <div class="ex-visual-caption">{{t.heroLabel}}</div>
        </div>
      </div>
      <div class="ex-hero-bottom ex-wrap"><span>PROHERB® · THE NATURAL LIFE</span><span></span></div>
    </section>

    <section class="ex-ribbon">
      <div class="ex-wrap ex-ribbon-row"><span>{{t.ribbonA}}</span><i></i><span>{{t.ribbonB}}</span><i></i><span>{{t.ribbonC}}</span></div>
    </section>

    <section id="ex-journey" class="ex-section ex-journey">
      <div class="ex-wrap ex-split">
        <div class="ex-narrative"><div class="ex-kicker"><span></span>{{t.storyTag}}</div><h2>{{t.storyTitle}}</h2><p>{{t.storyP}}</p><blockquote>“{{t.storyQuote}}”</blockquote></div>
        <div class="ex-journey-art"><img :src="asset('/images/proherb2.png')" alt="" loading="lazy"/><div class="ex-year-chip"><b>2018</b><small>PROHERB</small></div></div>
      </div>
    </section>

    <section class="ex-section ex-craft">
      <div class="ex-wrap"><div class="ex-section-head"><div class="ex-kicker ex-light"><span></span>{{t.craftTag}}</div><h2>{{t.craftTitle}}</h2><p>{{t.craftP}}</p></div><div class="ex-craft-grid"><article v-for="item in t.craftItems" :key="item[0]"><span class="ex-card-num">{{item[0]}}</span><Layers3 v-if="item[0]==='01'" :size="34" :stroke-width="1.3"/><Sparkles v-else-if="item[0]==='02'" :size="34" :stroke-width="1.3"/><ShieldCheck v-else :size="34" :stroke-width="1.3"/><h3>{{item[1]}}</h3><p>{{item[2]}}</p></article></div></div>
    </section>



<section class="ex-section ex-brands-premium">

  <div class="ex-wrap ex-brands-premium-grid">

    <!-- المحتوى -->
    <div class="ex-brands-premium-content">

      <div class="ex-brands-premium-kicker">
        <span class="ex-gold-line"></span>
        {{ t.brandsTag }}
      </div>

      <h2>{{ t.brandsTitle }}</h2>

      <p class="ex-brands-premium-description">
        {{ t.brandsP }}
      </p>

      <div class="ex-brands-premium-divider"></div>

      <div class="ex-brands-premium-statement">
        <span class="ex-statement-symbol">✦</span>

        <div>
          <strong>
            {{ lang === 'ar'
              ? 'هويات متعددة. رؤية واحدة.'
              : lang === 'tr'
              ? 'Farklı Kimlikler. Tek Vizyon.'
              : 'Different Identities. One Vision.' }}
          </strong>

          <small>
            {{ lang === 'ar'
              ? 'تحت مظلة PROHERB'
              : lang === 'tr'
              ? 'PROHERB çatısı altında'
              : 'United under PROHERB' }}
          </small>
        </div>
      </div>

      <small class="ex-brands-premium-foot">
        {{ t.brandsFoot }}
      </small>

    </div>

    <!-- صورة عائلة البراندات -->
    <div class="ex-brands-premium-visual">

      <div class="ex-brands-premium-frame">

        <div class="ex-brands-premium-image">
          <img
            :src="asset('/images/proherb.png')"
            alt="PROHERB brand family"
            loading="lazy"
          />
        </div>

        <div class="ex-brands-premium-label">
          <span class="ex-label-dot"></span>
          PROHERB / BRAND FAMILY
        </div>

      </div>

      <div class="ex-brands-premium-corner">
        PROHERB®
        <span>THE NATURAL LIFE</span>
      </div>

    </div>

  </div>

</section>



    <section class="ex-section ex-people">
      <div class="ex-wrap"><div class="ex-section-head"><div class="ex-kicker"><span></span>{{t.peopleTag}}</div><h2>{{t.peopleTitle}}</h2><p>{{t.peopleP}}</p></div><div class="ex-people-grid"><article class="ex-people-card ex-kids"><div class="ex-people-icon"><Baby :size="30" :stroke-width="1.4"/></div><span class="ex-people-n">01 / FAMILY</span><h3>{{t.kidsTitle}}</h3><p>{{t.kidsBody}}</p><div class="ex-people-orb" aria-hidden="true"></div></article><article class="ex-people-card ex-seniors"><div class="ex-people-icon"><UsersRound :size="30" :stroke-width="1.4"/></div><span class="ex-people-n">02 / GENERATIONS</span><h3>{{t.seniorsTitle}}</h3><p>{{t.seniorsBody}}</p><div class="ex-people-orb" aria-hidden="true"></div></article></div><p class="ex-note">{{t.peopleNote}}</p></div>
    </section>

    <section class="ex-section ex-reach">
      <div class="ex-wrap ex-reach-map-grid">
        <div class="ex-reach-map-copy">
          <div class="ex-kicker ex-light"><span></span>{{ t.reachTag }}</div>
          <h2>{{ t.reachTitle }}</h2>
          <p>{{ t.reachP }}</p>
        </div>
        <ExperienceWorldMap :lang="props.lang" />
      </div>
    </section>

    <section class="ex-section ex-principles"><div class="ex-wrap"><div class="ex-section-head"><div class="ex-kicker"><span></span>{{t.principleTag}}</div><h2>{{t.principleTitle}}</h2></div><div class="ex-principles-grid"><article v-for="(p,i) in t.principles" :key="i"><span>0{{i+1}}</span><CheckCircle2 :size="24" :stroke-width="1.3"/><h3>{{p[0]}}</h3><p>{{p[1]}}</p></article></div></div></section>

    <section class="ex-finale"><div class="ex-wrap ex-finale-inner"><div class="ex-kicker ex-light"><span></span>{{t.endingTag}}</div><h2>{{t.endingTitle}}</h2><p>{{t.endingP}}</p><div class="ex-actions"><RouterLink to="/products" class="ex-primary">{{t.explore}} <ArrowUpRight :size="18"/></RouterLink><button type="button" class="ex-secondary" @click="emit('quote')">{{t.contact}} <ArrowRight :size="18"/></button></div><small>{{t.source}}</small></div></section>
  </div>
</template>

<style scoped>
.ex-page{--ex-green:#10392c;--ex-deep:#08231c;--ex-gold:#d8b879;--ex-line:#dce6da;color:var(--ex-green);font-family:'DM Sans',Arial,sans-serif;overflow:hidden;background:#f8f9f4}
.ex-page *{box-sizing:border-box}.ex-wrap{width:min(1220px,calc(100% - 96px));margin-inline:auto}
.ex-kicker{display:flex;align-items:center;gap:12px;font-size:10px;font-weight:800;letter-spacing:.2em;color:#ab8046;text-transform:uppercase;line-height:1.7}.ex-kicker>span{display:block;width:30px;height:1px;background:currentColor;flex:none}.ex-light{color:#e0c48f}
.ex-hero{position:relative;isolation:isolate;min-height:750px;background:radial-gradient(ellipse at 82% 35%,#275d47 0,#103c2d 36%,#071e19 78%);color:#fff;overflow:hidden}.ex-hero-glow{position:absolute;inset:0;background:linear-gradient(110deg,#061c17ab 0%,transparent 70%);z-index:-1}.ex-hero-layout{min-height:740px;display:grid;grid-template-columns:1.15fr .85fr;align-items:center;gap:4%;position:relative}.ex-hero-copy{z-index:2;padding:105px 0 95px}.ex-hero h1{font:400 clamp(58px,6.3vw,99px)/1.04 'Playfair Display',Georgia,serif;letter-spacing:-.055em;margin:35px 0 24px}.ex-hero h1 em{font-weight:400;color:#dfc08a}.ex-hero h1 strong{font-weight:400;color:#f4f5e9}.ex-hero-copy>p{color:#d0dfd4;font-size:clamp(16px,1.3vw,18px);line-height:1.95;max-width:580px;margin:0 0 35px}.ex-scroll{display:inline-flex;align-items:center;gap:15px;font-size:12px;color:#f2d49b;text-decoration:none;font-weight:700;letter-spacing:.03em}.ex-scroll:hover{color:#fff}.ex-hero-visual{height:510px;position:relative;isolation:isolate;border:1px solid #f1d6a52e;box-shadow:0 26px 90px #0004}.ex-hero-visual>img{width:100%;height:100%;object-fit:cover;filter:brightness(.63) saturate(.8)}.ex-hero-visual:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#071d17bd,transparent 43%)}.ex-visual-halo{position:absolute;width:540px;height:540px;border:1px solid #d3b4734d;border-radius:50%;top:-35px;inset-inline-start:-60px;z-index:-1;box-shadow:0 0 0 66px #d3b4730b}.ex-visual-mark{position:absolute;inset-inline-start:38px;top:26px;font:700 90px/1 Arial,sans-serif;color:#ffffff91;letter-spacing:-.07em}.ex-visual-mark span{color:#e7cd8c}.ex-visual-caption{position:absolute;bottom:28px;inset-inline:30px;font-size:10px;color:#e8d3a4;font-weight:700;letter-spacing:.11em;z-index:2}.ex-hero-bottom{position:absolute;bottom:25px;inset-inline:0;display:flex;justify-content:space-between;border-top:1px solid #ffffff3a;padding-top:15px;color:#decba5;font-size:10px;letter-spacing:.14em}
.ex-ribbon{background:#e4c992;color:#19392e}.ex-ribbon-row{min-height:73px;display:flex;align-items:center;justify-content:space-between;gap:18px;font-size:11px;letter-spacing:.08em;font-weight:800;text-align:center}.ex-ribbon-row i{width:5px;height:5px;background:#1b4b3c;border-radius:50%;flex:none}
.ex-section{padding:clamp(90px,11vw,155px) 0}.ex-section h2{font:400 clamp(39px,5vw,72px)/1.12 'Playfair Display',Georgia,serif;letter-spacing:-.04em;margin:22px 0 28px;max-width:900px}.ex-section p{font-size:clamp(15px,1.15vw,17px);line-height:1.92;color:#65796c;max-width:680px;margin:0}.ex-split{display:grid;grid-template-columns:1fr 1fr;gap:9%;align-items:center}.ex-journey{background:#fbfcf9}.ex-narrative blockquote{border-inline-start:2px solid #c8a668;padding-inline-start:24px;color:#a07b49;font:italic 24px/1.55 Georgia,serif;margin:37px 0 0}.ex-journey-art{min-height:540px;position:relative;background:#e4ece3;overflow:hidden}.ex-journey-art>img{width:100%;height:540px;object-fit:cover;filter:saturate(.7)}.ex-year-chip{position:absolute;bottom:22px;inset-inline-start:22px;background:#113b2cf0;color:#f3e5c3;padding:23px 32px;display:flex;flex-direction:column}.ex-year-chip b{font-size:48px;line-height:1}.ex-year-chip small{font-size:10px;letter-spacing:.18em;margin-top:10px}
.ex-section-head{max-width:800px;margin-bottom:55px}.ex-craft{background:#09281f;color:#f5f6ed}.ex-craft h2,.ex-reach h2{color:#f5f6ed}.ex-craft .ex-section-head p,.ex-reach p{color:#afc6b9}.ex-craft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.ex-craft-grid article{border:1px solid #ffffff24;background:linear-gradient(145deg,#19433488,#0c2d2388);padding:36px 29px 42px;min-height:315px;display:flex;flex-direction:column;align-items:flex-start}.ex-card-num{font-size:10px;color:#ddbc80;letter-spacing:.2em;margin-bottom:48px}.ex-craft-grid svg{color:#dfc18d}.ex-craft-grid h3{font-size:18px;margin:24px 0 12px;color:#f5f6ef;letter-spacing:.03em}.ex-craft-grid p{font-size:14px;color:#b5c9bc;line-height:1.8}
.ex-brands{background:#f0f3ed}.ex-brand-layout{display:grid;grid-template-columns:1.3fr .7fr;align-items:center;gap:7%}.ex-brand-layout>div>p{max-width:650px}.ex-brand-counter{min-height:340px;border:1px solid #cddace;background:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px;text-align:center;box-shadow:0 18px 70px #163c2510}.ex-brand-counter strong{font:400 150px/.95 'Playfair Display',Georgia,serif;letter-spacing:-.1em;color:#164735}.ex-brand-counter strong span{font-size:.45em;color:#bd9858;vertical-align:top}.ex-brand-counter>span{font-size:12px;letter-spacing:.26em;font-weight:800;color:#98784c;margin:15px 0 28px}.ex-brand-dots{display:grid;grid-template-columns:repeat(10,7px);gap:10px}.ex-brand-dots i{width:7px;height:7px;background:#b39b66;border-radius:50%}.ex-brand-foot{display:block;color:#88988c;font-size:12px;margin-top:20px}
.ex-people{background:#fff}.ex-people-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}.ex-people-card{position:relative;overflow:hidden;min-height:435px;padding:47px 43px;background:#e8f0e7;isolation:isolate}.ex-seniors{background:#edece2}.ex-people-icon{height:63px;width:63px;display:grid;place-items:center;border:1px solid #b5c9b1;color:#275b3a;border-radius:50%;margin-bottom:65px}.ex-seniors .ex-people-icon{border-color:#cfc29c;color:#8f733d}.ex-people-n{color:#a08458;font-size:10px;font-weight:800;letter-spacing:.15em}.ex-people-card h3{font:400 clamp(29px,3vw,42px)/1.15 'Playfair Display',Georgia,serif;margin:15px 0 18px;max-width:390px}.ex-people-card p{position:relative;z-index:2;max-width:440px;font-size:14px;line-height:1.8;color:#476456}.ex-people-orb{position:absolute;width:260px;height:260px;border-radius:50%;border:1px solid #779e8560;top:-80px;inset-inline-end:-60px;z-index:-1;box-shadow:0 0 0 55px #567e6110}.ex-seniors .ex-people-orb{border-color:#bca57155;box-shadow:0 0 0 55px #bdac8110}.ex-note{font-size:12px!important;color:#87958b!important;max-width:850px!important;margin-top:27px!important}
.ex-reach{background:radial-gradient(ellipse at 20% 60%,#225540,#09291f 75%);color:#fff}.ex-reach-grid{gap:12%}.ex-country-list{border-top:1px solid #ffffff3b}.ex-country-list>div{display:flex;gap:20px;align-items:center;border-bottom:1px solid #ffffff30;padding:21px 12px;color:#e7eee7}.ex-country-list>div svg:first-child{color:#d8b879}.ex-country-list>div svg:last-child{margin-inline-start:auto;color:#92b3a1}.ex-country-list>div span{font-size:16px}
.ex-principles{background:#f5f7f1}.ex-principles-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px}.ex-principles-grid article{padding:28px 0 20px;border-top:1px solid #b5cbb9}.ex-principles-grid article>span{display:block;font-size:11px;color:#ad8b56;margin-bottom:30px}.ex-principles-grid svg{color:#c4a66a}.ex-principles-grid h3{font:400 27px/1.3 Georgia,serif;margin:18px 0 12px}.ex-principles-grid p{font-size:14px}
.ex-finale{position:relative;background:#07241b;color:#fff;text-align:center;padding:115px 0 100px;overflow:hidden}.ex-finale:before{content:'';position:absolute;width:670px;height:670px;border:1px solid #d6b97638;top:-390px;left:50%;transform:translateX(-50%);border-radius:50%;box-shadow:0 0 0 80px #d6b97608,0 0 0 170px #d6b97605}.ex-finale-inner{position:relative;display:flex;flex-direction:column;align-items:center}.ex-finale .ex-kicker{justify-content:center}.ex-finale h2{font:400 clamp(45px,6.1vw,90px)/1.14 'Playfair Display',Georgia,serif;letter-spacing:-.045em;margin:25px 0;max-width:880px}.ex-finale p{font-size:16px;color:#b9cbbf;line-height:1.8;max-width:570px}.ex-actions{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin:34px 0 55px}.ex-actions a,.ex-actions button{display:inline-flex;align-items:center;gap:12px;padding:16px 24px;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;font-family:inherit}.ex-primary{background:#dcbf82;color:#11392b;border:1px solid #dcbf82}.ex-secondary{background:transparent;border:1px solid #b7bcad;color:#fff}.ex-finale small{font-size:11px;color:#708a7d;max-width:700px;line-height:1.7}
.ex-page[dir='rtl'] .ex-hero h1{letter-spacing:0}.ex-page[dir='rtl'] .ex-kicker{letter-spacing:0}.ex-page[dir='rtl'] .ex-ribbon-row{letter-spacing:0}
@media(max-width:960px){.ex-wrap{width:calc(100% - 52px)}.ex-hero-layout{grid-template-columns:1fr .65fr}.ex-hero h1{font-size:clamp(48px,7vw,76px)}.ex-hero-visual{height:430px}.ex-journey-art,.ex-journey-art>img{min-height:420px;height:420px}}
@media(max-width:720px){.ex-wrap{width:calc(100% - 38px)}.ex-hero{min-height:750px}.ex-hero-layout{min-height:735px;display:flex;align-items:center}.ex-hero-copy{padding:100px 0;max-width:100%}.ex-hero h1{font-size:clamp(49px,11vw,69px)}.ex-hero-visual{position:absolute;inset-inline-end:-110px;top:75px;width:72%;height:520px;opacity:.2;z-index:-1}.ex-hero-bottom{bottom:21px}.ex-ribbon-row{flex-direction:column;padding:25px 0;gap:10px}.ex-ribbon-row i{display:none}.ex-section{padding:82px 0}.ex-split,.ex-brand-layout,.ex-people-grid,.ex-reach-grid{grid-template-columns:1fr;gap:38px}.ex-section-head{margin-bottom:35px}.ex-craft-grid,.ex-principles-grid{grid-template-columns:1fr}.ex-craft-grid article{min-height:230px}.ex-card-num{margin-bottom:28px}.ex-journey-art,.ex-journey-art>img{min-height:360px;height:360px}.ex-brand-counter{min-height:260px}.ex-brand-counter strong{font-size:115px}.ex-people-card{padding:35px 28px;min-height:390px}.ex-people-icon{margin-bottom:45px}.ex-finale{padding:90px 0}.ex-actions{flex-direction:column;width:100%}.ex-actions a,.ex-actions button{justify-content:center}}
@media(prefers-reduced-motion:reduce){.ex-scroll{scroll-behavior:auto}}

/* =========================================
   PROHERB EXPERIENCE — PREMIUM BRAND FAMILY
========================================= */

/* ============================================
   PROHERB EXPERIENCE — PREMIUM BRAND FAMILY
   LIGHT LUXURY DESIGN
============================================ */

.ex-brands-premium {
  position: relative;
  background: #f1f3ed;
  color: #123d30;
  padding: 110px 0;
  overflow: hidden;
}

/* Subtle background detail */
.ex-brands-premium::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle at 85% 20%,
      rgba(192, 170, 121, 0.07),
      transparent 38%
    );
  pointer-events: none;
}

/* MAIN LAYOUT */

.ex-brands-premium-grid {
  position: relative;
  z-index: 1;

  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
  gap: clamp(45px, 6vw, 100px);
  align-items: center;
}

/* ============================================
   TEXT CONTENT
============================================ */

.ex-brands-premium-content {
  min-width: 0;
}

.ex-brands-premium-kicker {
  display: flex;
  align-items: center;
  gap: 14px;

  color: #a98448;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;

  margin-bottom: 28px;
}

.ex-gold-line {
  display: block;
  width: 36px;
  height: 1px;
  flex-shrink: 0;
  background: #b79559;
}

/* MAIN HEADING */

.ex-brands-premium-content h2 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(42px, 4.5vw, 72px);
  line-height: 1.18;
  font-weight: 500;
  letter-spacing: -0.035em;

  color: #103b2d;
  margin: 0 0 28px;
  max-width: 680px;

  text-wrap: balance;
}

/* DESCRIPTION */

.ex-brands-premium-description {
  max-width: 550px;
  color: #60796b;

  font-size: 16px;
  line-height: 1.95;
  margin: 0;
}

/* DIVIDER */

.ex-brands-premium-divider {
  width: 100%;
  height: 1px;
  background: rgba(16, 59, 45, 0.16);
  margin: 36px 0 28px;
}

/* ============================================
   BRAND STATEMENT
============================================ */

.ex-brands-premium-statement {
  display: flex;
  align-items: center;
  gap: 18px;
}

.ex-statement-symbol {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 58px;
  height: 58px;
  flex-shrink: 0;

  border: 1px solid rgba(181, 143, 77, 0.4);
  border-radius: 50%;

  background: rgba(181, 143, 77, 0.07);
  color: #b18b4f;
  font-size: 25px;
}

.ex-brands-premium-statement strong {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: #153f31;
  margin-bottom: 7px;
}

.ex-brands-premium-statement small {
  display: block;
  color: #71897b;
  font-size: 12px;
  letter-spacing: 0.04em;
}

.ex-brands-premium-foot {
  display: block;
  margin-top: 36px;
  color: #85988b;
  font-size: 11px;
  line-height: 1.8;
}

/* ============================================
   IMAGE PRESENTATION
============================================ */

.ex-brands-premium-visual {
  min-width: 0;
  position: relative;
  padding: 15px;
}

.ex-brands-premium-frame {
  position: relative;

  background: #ffffff;
  padding: 12px;

  border: 1px solid rgba(184, 151, 89, 0.3);
  border-radius: 6px;

  box-shadow:
    0 25px 65px rgba(27, 61, 43, 0.12),
    0 5px 15px rgba(27, 61, 43, 0.04);

  transition: transform 0.5s ease;
}

.ex-brands-premium-frame:hover {
  transform: translateY(-5px);
}

/* Gold corners */

.ex-brands-premium-frame::before,
.ex-brands-premium-frame::after {
  content: "";
  position: absolute;

  width: 36px;
  height: 36px;

  border-color: #c3a063;
  pointer-events: none;
  z-index: 2;
}

.ex-brands-premium-frame::before {
  top: -10px;
  left: -10px;
  border-top: 2px solid;
  border-left: 2px solid;
}

.ex-brands-premium-frame::after {
  bottom: -10px;
  right: -10px;
  border-bottom: 2px solid;
  border-right: 2px solid;
}

/* Image itself */

.ex-brands-premium-image {
  width: 100%;
  background: #ffffff;
  overflow: hidden;
  border-radius: 3px;
}

.ex-brands-premium-image img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;

  transition: transform 0.7s ease;
}

.ex-brands-premium-frame:hover img {
  transform: scale(1.025);
}

/* Image label */

.ex-brands-premium-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 18px 8px 6px;

  color: #476958;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.15em;
}

.ex-label-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c5a36b;
}

/* PROHERB badge */

.ex-brands-premium-corner {
  position: absolute;
  right: 0;
  bottom: -24px;

  display: flex;
  flex-direction: column;
  gap: 5px;

  padding: 16px 26px;

  background: #d4b575;
  color: #123d30;

  font-size: 17px;
  font-weight: 800;
  letter-spacing: 0.06em;

  box-shadow: 0 10px 25px rgba(30, 56, 40, 0.1);
}

.ex-brands-premium-corner span {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.15em;
}

/* ============================================
   ARABIC RTL
============================================ */

[dir="rtl"] .ex-brands-premium-content {
  text-align: right;
}

[dir="rtl"] .ex-brands-premium-kicker {
  letter-spacing: 0;
}

[dir="rtl"] .ex-brands-premium-content h2 {
  letter-spacing: 0;
}

[dir="rtl"] .ex-brands-premium-corner {
  right: auto;
  left: 0;
}

/* ============================================
   RESPONSIVE
============================================ */

@media (max-width: 900px) {
  .ex-brands-premium {
    padding: 75px 0;
  }

  .ex-brands-premium-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  .ex-brands-premium-content h2 {
    font-size: clamp(38px, 8vw, 58px);
  }

  .ex-brands-premium-description {
    max-width: none;
  }

  .ex-brands-premium-visual {
    padding: 12px;
  }
}

@media (max-width: 480px) {
  .ex-brands-premium {
    padding: 60px 0;
  }

  .ex-brands-premium-content h2 {
    font-size: 38px;
  }

  .ex-brands-premium-description {
    font-size: 15px;
  }

  .ex-brands-premium-frame {
    padding: 8px;
  }

  .ex-brands-premium-visual {
    padding: 5px 5px 20px;
  }

  .ex-brands-premium-label {
    font-size: 8px;
    letter-spacing: 0.07em;
  }

  .ex-brands-premium-statement {
    gap: 13px;
  }

  .ex-statement-symbol {
    width: 48px;
    height: 48px;
  }

  .ex-brands-premium-corner {
    padding: 12px 18px;
    font-size: 14px;
  }
}



/* Reach: preserve the original dark background and introduce the map */
.ex-reach-map-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.25fr);align-items:center;gap:clamp(36px,5vw,78px)}
.ex-reach-map-copy{min-width:0}
.ex-reach-map-copy h2{color:#f5f6ed}
.ex-reach-map-copy p{color:#afc6b9}
@media(max-width:950px){.ex-reach-map-grid{grid-template-columns:1fr;gap:35px}}
</style>
