
export const wellnessCategories = [
  {
    id: 'syrup',
    en: 'Syrup',
    ar: 'الشراب',
    tr: 'Şuruplar'
  },
  {
    id: 'drops-spray',
    en: 'Drops & Spray',
    ar: 'القطرات والبخاخات',
    tr: 'Damla ve Spreyler'
  },
  {
    id: 'vials-sachets',
    en: 'Vials, Twist-off & Sachets',
    ar: 'الأمبولات والعبوات الصغيرة والأكياس',
    tr: 'Flakon, Twist-off ve Saşeler'
  },
  {
    id: 'effervescent-powders',
    en: 'Effervescents & Powders',
    ar: 'الفوّارات والمساحيق',
    tr: 'Efervesanlar ve Tozlar'
  },
  {
    id: 'tablets',
    en: 'Tablets',
    ar: 'الأقراص',
    tr: 'Tabletler'
  },
  {
    id: 'capsules',
    en: 'Capsules',
    ar: 'الكبسولات',
    tr: 'Kapsüller'
  },
  {
    id: 'softgels',
    en: 'Soft Gel Capsules',
    ar: 'الكبسولات الجيلاتينية الطرية',
    tr: 'Yumuşak Jel Kapsüller'
  },
  {
    id: 'ointments-creams',
    en: 'Ointments & Creams',
    ar: 'المراهم والكريمات',
    tr: 'Merhemler ve Kremler'
  },
  {
    id: 'gummies',
    en: 'Gummies',
    ar: 'الحلوى الجيلاتينية',
    tr: 'Çiğnenebilir Jel Takviyeler'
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


// Provisional catalog/navigation groupings, not medical claims.
// Review category assignment against official product documentation before publishing.
const productsByCategory = {
  "herbal": [
    1,
    2,
    3,
    7,
    8,
    9,
    11,
    12,
    32,
    34,
    35,
    36,
    37,
    38
  ],
  "gut": [
    4,
    30
  ],
  "vitamins": [
    5,
    6,
    13,
    14,
    15,
    16,
    17,
    19,
    20,
    21,
    25,
    29
  ],
  "bones": [
    18,
    27
  ],
  "beauty": [
    24,
    26,
    28,
    31,
    33,
    42,
    45,
    48,
    49,
    50
  ],
  "brain": [
    10
  ],
  "energy": [
    23,
    44,
    46
  ],
  "sport": [
    22,
    43,
    52,
    53
  ],
  "women": [
    40,
    58
  ],
  "men": [
    39,
    41,
    47
  ],
  "immunity": [
    51
  ],
  "heart": []
}
export const categoryById = Object.fromEntries(Object.entries(productsByCategory).flatMap(([category, ids]) => ids.map(id => [id,category])))
export const needsReview = new Set([5, 6, 7, 8, 9, 10, 11, 12, 23, 29, 30, 34, 35, 36, 39, 40, 41, 44, 46, 47, 48, 49, 50, 51])
export const labelForCategory = (id,lang='en') => wellnessCategories.find(c=>c.id===id)?.[lang] || wellnessCategories.find(c=>c.id===id)?.en || id
export const groupForProduct = (product) => categoryById[product.id] || 'vitamins'
export const slugForProduct = product => product.slug
