// PROHERB sidebar categories. All Products uses independent display groups.
export const wellnessCategories = [
  { id: 'syrup', en: 'Syrup', ar: 'الشراب', tr: 'Şuruplar' },
  { id: 'drops-spray', en: 'Drops & Spray', ar: 'القطرات والبخاخات', tr: 'Damla ve Spreyler' },
  { id: 'vials-sachets', en: 'Vails & Twist-off & sachets', ar: 'الأمبولات والعبوات الصغيرة والأكياس', tr: 'Flakon, Twist-off ve Saşeler' },
  { id: 'effervescent-powders', en: 'Effervescents & powders', ar: 'الفوّارات والمساحيق', tr: 'Efervesanlar ve Tozlar' },
  { id: 'tablets', en: 'Tables', ar: 'الأقراص', tr: 'Tabletler' },
  { id: 'lozenges', en: 'Lozenges', ar: 'أقراص المص', tr: 'Pastiller' },
  { id: 'capsules', en: 'Capsules', ar: 'الكبسولات', tr: 'Kapsüller' },
  { id: 'softgels', en: 'Soft Gels Capsules', ar: 'الكبسولات الجيلاتينية الطرية', tr: 'Yumuşak Jel Kapsüller' },
  { id: 'ointments-creams', en: 'Ointment & Creams', ar: 'المراهم والكريمات', tr: 'Merhemler ve Kremler' },
  { id: 'gummies', en: 'Gummies', ar: 'الحلوى الجيلاتينية', tr: 'Çiğnenebilir Jel Takviyeler' },
  { id: 'honey-energetics', en: 'Honey & Energetics', ar: 'العسل ومنتجات الطاقة', tr: 'Bal ve Enerji Ürünleri' },
  { id: 'medical-cosmetics', en: 'Medical Cosmetics', ar: 'مستحضرات التجميل الطبية', tr: 'Medikal Kozmetik' },
  { id: 'sports-nutrition', en: 'Sports Nutrition & Fitness', ar: 'التغذية الرياضية واللياقة البدنية', tr: 'Sporcu Beslenmesi ve Fitness' }
]
export const labelForCategory = (id, lang = 'en') =>
  wellnessCategories.find(c => c.id === id)?.[lang] ||
  wellnessCategories.find(c => c.id === id)?.en || id
const legacyGroups = {
  syrup: [5,6,7,8,9,10,11,12,116,266],
  'drops-spray': [18,37,48,51,65,79,83,99,107,113,119,127],
  'vials-sachets': [19,20,31,58,88,105,128],
  'effervescent-powders': [14,62,86,89,106],
  tablets: [4,13,15,16,21,39,55,56,57,68,81,82,97,110,125],
  lozenges: [54,63,67,69,...Array.from({length:11},(_,i)=>267+i)],
  capsules: [23,33,43,44,46,60,61,66,80,90,91,94,111,112,114,120,122,124,126,130],
  softgels: [1,2,3,17,52,53,84,95,103,115],
  'ointments-creams': [45,50,76,78,85,96,98,100,108,109,118,129],
  gummies: [25,26,27,28,29,30,40,41,87],
  'honey-energetics': [47,70,71,72,73,74,75,92],
  'medical-cosmetics': [24,42,49,64,77,93,101,102,117,121,123],
  'sports-nutrition': Array.from({length:16}, (_,i) => i+250)
}
export const categoryById = Object.fromEntries(
  Object.entries(legacyGroups).flatMap(([type, ids]) => ids.map(id => [id, type]))
)
// Owner-authorized placements have priority over automatic recognition.
const categoryOverrides = {
  93: 'honey-energetics',
  14: 'effervescent-powders',
  54: 'lozenges', 63: 'lozenges', 67: 'lozenges', 69: 'lozenges',
  62: 'vials-sachets',
  89: 'effervescent-powders',
  65: 'ointments-creams', 97: 'softgels', 107: 'ointments-creams',
  198: 'drops-spray', 130: 'tablets', 124: 'tablets',
  87: 'gummies', 88: 'syrup', 105: 'syrup', 31: 'vials-sachets',
  186: 'effervescent-powders', 106: 'vials-sachets', 120: 'drops-spray',
  60: 'tablets', 61: 'tablets', 125: 'gummies', 173: 'vials-sachets',
  266: 'syrup',
  ...Object.fromEntries(Array.from({length:11}, (_,i) => [267+i, 'lozenges'])),
  ...Object.fromEntries(Array.from({length:16}, (_,i) => [250+i, 'sports-nutrition']))
}
Object.assign(categoryById, categoryOverrides)
for (const id of [22, 104]) {
  delete categoryById[id]
}
export const needsReview = new Set([5,6,7,8,9,10,11,12,23,29,30,34,35,36,39,40,41,44,46,47,48,49,50,51])
export const groupForProduct = product =>
  categoryOverrides[Number(product.id)] ||
  (product.categoryId && wellnessCategories.some(c => c.id === product.categoryId)
    ? product.categoryId
    : categoryById[Number(product.id)] || 'medical-cosmetics')
export const slugForProduct = product => product.slug
