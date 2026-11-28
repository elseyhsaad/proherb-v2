<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import * as am5 from '@amcharts/amcharts5'
import * as am5map from '@amcharts/amcharts5/map'
import worldLow from '@amcharts/amcharts5-geodata/worldLow'

const props = defineProps({ lang: { type: String, default: 'en' } })
const mapElement = ref(null)
let root = null
const title = computed(() => ({
  ar: 'مواقع علاقاتنا التجارية',
  en: 'Our connected markets',
  tr: 'Bağlantılı pazarlarımız'
}[props.lang] || 'Our connected markets'))

const places = [
  { name: 'Türkiye', lat: 39.0, lng: 35.2 },
  { name: 'Bosnia & Herzegovina', lat: 44.1, lng: 17.7 },
  { name: 'Georgia', lat: 42.1, lng: 43.5 },
  { name: 'Iraq', lat: 33.2, lng: 43.7 },
  { name: 'Lebanon', lat: 33.9, lng: 35.8 },
  // Gulf is a region, not a single country. Marker shows the region approximately.
  { name: 'Gulf region', lat: 25.4, lng: 51.0 }
]

onMounted(() => {
  if (!mapElement.value) return
  root = am5.Root.new(mapElement.value)

  const chart = root.container.children.push(am5map.MapChart.new(root, {
    projection: am5map.geoMercator(),
    panX: 'none', panY: 'none',
    wheelX: 'none', wheelY: 'none',
    homeGeoPoint: { longitude: 35, latitude: 35 },
    homeZoomLevel: 2.0
  }))

  const countries = chart.series.push(am5map.MapPolygonSeries.new(root, {
    geoJSON: worldLow,
    exclude: ['AQ']
  }))
  countries.mapPolygons.template.setAll({
    fill: am5.color(0x224c3c),
    stroke: am5.color(0x547563),
    strokeWidth: 0.65,
    interactive: false
  })

  const points = chart.series.push(am5map.MapPointSeries.new(root, {}))
  points.bullets.push(() => {
    const marker = am5.Container.new(root, {
      centerX: am5.p50, centerY: am5.p50,
      width: 30, height: 30,
      tooltipText: '{name}',
      interactive: true,
      cursorOverStyle: 'pointer'
    })
    marker.children.push(am5.Circle.new(root, {
      x: am5.p50, y: am5.p50, centerX: am5.p50, centerY: am5.p50,
      radius: 14, fill: am5.color(0xff4255), fillOpacity: 0.14,
      stroke: am5.color(0xff6c7b), strokeOpacity: 0.28
    }))
    marker.children.push(am5.Label.new(root, {
      text: '♥', x: am5.p50, y: am5.p50,
      centerX: am5.p50, centerY: am5.p50,
      fontSize: 22, fontWeight: '700',
      fill: am5.color(0xf32640),
      paddingTop: 0, paddingBottom: 0,
      paddingLeft: 0, paddingRight: 0
    }))
    return am5.Bullet.new(root, { sprite: marker })
  })
  points.data.setAll(places.map(p => ({
    name: p.name,
    geometry: { type: 'Point', coordinates: [p.lng, p.lat] }
  })))
  countries.events.once('datavalidated', () => chart.goHome(0))
})

onBeforeUnmount(() => {
  root?.dispose()
  root = null
})
</script>

<template>
  <div class="ex-world-map" role="group" :aria-label="title">
    <div class="ex-world-map__top">
      <span class="ex-world-map__pulse"></span>
      <span>{{ title }}</span>
      <small>PROHERB · GLOBAL CONNECTIONS</small>
    </div>
    <div ref="mapElement" class="ex-world-map__chart"></div>
    <div class="ex-world-map__bottom">
      <span>♥</span>
      {{ lang === 'ar' ? 'مواقع تقريبية للأسواق، وليست عناوين مكاتب' : lang === 'tr' ? 'Yaklaşık pazar konumları; ofis adresleri değildir' : 'Approximate market locations, not office addresses' }}
    </div>
  </div>
</template>

<style scoped>
.ex-world-map{width:100%;min-width:0;background:linear-gradient(145deg,#143c2e,#092a21);border:1px solid rgba(220,192,128,.35);border-radius:18px;overflow:hidden;box-shadow:0 25px 55px rgba(0,0,0,.18);direction:ltr}
.ex-world-map__top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:18px 22px 10px;color:#f0e9dc;font-size:12px;font-weight:700}
.ex-world-map__top small{margin-left:auto;color:#d6b879;font-size:9px;letter-spacing:.12em}
.ex-world-map__pulse{width:7px;height:7px;border-radius:50%;background:#dbb879;box-shadow:0 0 0 5px rgba(219,184,121,.13)}
.ex-world-map__chart{width:100%;height:420px}
.ex-world-map__bottom{display:flex;align-items:center;gap:9px;padding:9px 22px 18px;color:#aac6b6;font-size:11px}
.ex-world-map__bottom span{color:#f32640;font-size:17px}
@media(max-width:760px){.ex-world-map__chart{height:320px}.ex-world-map__top small{width:100%;margin-left:17px}.ex-world-map__bottom{font-size:10px}}
</style>
