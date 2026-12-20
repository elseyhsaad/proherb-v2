import { productContent } from './productContent'

export const brands = ['PROHERB','Pro Thera','Pro Active','Pro Like','Pro LYT','Pro Mask','Pro Muscle','Pro Red','Pro Scrub','Pro Shefa','Pro Slim','Pro Soft','Pro Spano','Pro Thera Power','Pro Vicks','Pro ZN','Pro Energy','Pro Fresh','PRP Herbal','Pro Med','Pro Collagene','Pro Honey','Pro Vit']
// All 53 user-supplied pictures, retained in their original sending order.
const entries = [
 ['Black Seed Oil','PROHERB','Herbal Oils','60 softgels · 1000 mg','#7456a3'],
 ['Flax Seed Oil ','PROHERB','Herbal Oils','60 softgels','#c45b4c'],
 ['Pumpkin Seed Oil','PROHERB','Herbal Oils','60 softgels · 1000 mg','#548c55'],
 ['Senna Saunf','PROHERB','Herbal Oils','30 tablets','#65b6d2'],
 ['Omega Pro B','PROHERB','Kids & Family','100 ml · orange & honey','#d34b38'],
 ['Omega Pro 3','PROHERB','Kids & Family','100 ml · strawberry','#283d89'],
 ['Prochicum Herbal Syrup','PROHERB','Kids & Family','120 ml','#81a84a'],
 ['Pro Spano Syrup','Pro Spano','Kids & Family','100 ml','#3e8d63'],
 ['Pro Con Active Syrup','PROHERB','Kids & Family','200 ml','#c63d35'],
 ['Baby Pro Calm','PROHERB','Kids & Family','100 ml','#ec5e9a'],
 ['Pro Antidol','Pro Thera','Kids & Family','100 ml · strawberry','#be4e93'],
 ['Pro Antidol Plus','Pro Thera','Kids & Family','100 ml · strawberry','#277552'],
 ['Pro ZN+2','Pro ZN','Vitamins & Minerals','30 tablets · zinc gluconate','#44926b'],
 ['Vitamin C Effervescent Duo','Pro Vit','Vitamins & Minerals','Vitamin C · effervescent','#f09a3c'],
 ['Vitamin C Pro','Pro Vit','Vitamins & Minerals','60 tablets · 1000 mg','#ba789b'],
 ['Vitamin C Pro Complex','Pro Vit','Vitamins & Minerals','30 tablets · 1000 mg','#e6b43f'],
 ['Vitamin E','Pro Vit','Vitamins & Minerals','400 IU · 50 softgels','#cfb94e'],
 ['Pro D3 Drops','Pro Vit','Vitamins & Minerals','20 ml','#f5a154'],
 ['B12 Forte','Pro Vit','Vitamins & Minerals','Liquid supplement · 10 vials','#b43c3c'],
 ['Vitamin Iron','Pro Vit','Vitamins & Minerals','10 vials · cherry','#bd4d9c'],
 ['Profol Folic Acid','Pro Med','Vitamins & Minerals','5 mg · 20 tablets','#c94949'],
 ['100% Whey Isolates','Pro Muscle','Sports & Energy','1825 g','#212b32'],
 ['Epi Gain','Pro Energy','Sports & Energy','12 capsules','#4c406e'],
 ['Pro Hair Serum','PROHERB','Beauty & Care','30 ml','#277b55'],
 ['Pro Active Kids Gummies','Pro Active','Gummies','60 gummies','#c77b3a'],
 ['Pro Beauty Gummies','PROHERB','Gummies','60 gummies · strawberry','#cd5394'],
 ['Pro Calcium & Vitamin D3 Gummies','Pro Vit','Gummies','60 gummies','#e89b51'],
 ['Pro Biotin 5000 Gummies','PROHERB','Gummies','60 gummies','#65a155'],
 ['Pro Eye Care Gummies','PROHERB','Gummies','60 gummies','#c96d36'],
 ['Pro Apple Cider Gummies','PROHERB','Gummies','60 gummies','#b5594c'],
 ['Pro Collagen 10,000','Pro Collagene','Beauty & Care','30 shots · 9 ml','#554277'],
 ['Black Cumin Seed Oil','PROHERB','Herbal Oils','60 softgels · 1000 mg','#7343a4'],
 ['Pro Glutathione + Vitamin C','PROHERB','Beauty & Care','30 capsules','#3ba8be'],
 ['Pro Sifa — Orange','Pro Shefa','Specialized Wellness','Herbal formula','#c8913d'],
 ['Pro Sifa — Blue','Pro Shefa','Specialized Wellness','Herbal formula','#4077ae'],
 ['Pro Sifa — Silver','Pro Shefa','Specialized Wellness','Herbal formula','#a5a49c'],
 ['Thyme Fresh Oil','PRP Herbal','Herbal Oils','50 ml','#658d45'],
 ['Flax Seed Oil','PROHERB','Herbal Oils','60 softgels · 1000 mg','#aa5c42'],
 ['Powerful Readiness & Delay','Pro Thera Power','Specialized Wellness','12 tablets','#d39433'],
 ['MS.PRO Gummies','PROHERB','Gummies','60 gummies','#7756ad'],
 ['MR.PRO Gummies','PROHERB','Gummies','60 gummies','#b43c45'],
 ['Pro Like Eau de Cologne','Pro Like','Beauty & Care','400 ml','#5aaeb0'],
 ['Red Pro Capsules','Pro Red','Sports & Energy','60 capsules','#e43e39'],
 ['White Pro Capsules','Pro Slim','Specialized Wellness','60 capsules','#a7be51'],
 ['Pro Scar Cream','Pro Scrub','Beauty & Care','50 ml','#5c6d83'],
 ['Slim Pro Capsules','Pro Slim','Specialized Wellness','60 capsules','#46b4ac'],
 ['Power Pro','Pro Thera Power','Specialized Wellness','5 pieces','#c9a252'],
 ['Procaine Oral Care Spray','Pro Thera','Personal Care','30 ml','#de9652'],
 ['Pro Fresh Mouthwash','Pro Fresh','Personal Care','300 ml','#3c9dc4'],
 ['Dr. Pro Cleansing Gel','Pro Med','Personal Care','500 ml','#61bcc1'],
 ['Dr. Pro Nasal Spray','Pro Med','Personal Care','60 ml','#469c9f'],
 ['Pro Active L-Carnitine + Zinc','Pro Active','Sports & Energy','30 softgels','#bd4b48'],
 ['L-Carnitine Pro Softgel','Pro Soft','Sports & Energy','30 softgels','#b14a4a']
]

const additionalEntries = [
  {
    id: 54,
    name: 'Throat Drops Orange',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Orange · Lozenges',
    color: '#e5a52f',
    productType: 'lozenges'
  },
  {
    id: 55,
    name: 'Pro B Complex',
    brand: 'PROHERB',
    category: 'Vitamins & Minerals',
    specification: 'Vitamin B Complex',
    color: '#bb4545',
    productType: 'capsules'
  },
  {
    id: 56,
    name: 'Pro Beta Vit A,C,E',
    brand: 'Pro Vit',
    category: 'Vitamins & Minerals',
    specification: 'Vitamins A, C & E',
    color: '#e5a82a',
    productType: 'capsules'
  },
  {
    id: 57,
    name: 'Pro Memo',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Memory & Cognitive Support',
    color: '#399b62',
    productType: 'capsules'
  },
  {
    id: 58,
    name: 'Pro Women',
    brand: 'PROHERB',
   category: "Women's Health",
    specification: "Women's Wellness",
    color: '#d35491',
    productType: 'liquids'
  },
  {
    id: 60,
    name: 'Hair Vital Men',
    brand: 'PROHERB',
    category: 'Beauty & Care',
    specification: 'Men · Hair Nutrition',
    color: '#242d34',
    productType: 'capsules'
  },
  {
    id: 61,
    name: 'Hair Vital Women',
    brand: 'PROHERB',
    category: 'Beauty & Care',
    specification: 'Women · Hair Nutrition',
    color: '#bf478c',
    productType: 'capsules'
  },
  {
    id: 62,
    name: 'KDA Prolin',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Kidney & Urinary Tract Support',
    color: '#42a262',
    productType: 'powders'
  },
  {
    id: 63,
    name: 'Throat Drops Propolis & Honey',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Propolis & Honey · Lozenges',
    color: '#d5a039',
    productType: 'lozenges'
  },
  {
    id: 64,
    name: 'Pro Shield',
    brand: 'PROHERB',
    category: 'Personal Care',
    specification: 'Mosquito Repellent Lotion',
    color: '#419e90',
    productType: 'lotions'
  },
  {
    id: 65,
    name: 'SunShield SPF 50',
    brand: 'PROHERB',
    category: 'Beauty & Care',
    specification: 'Sun Protection · SPF 50',
    color: '#ed9944',
    productType: 'sprays'
  },
  {
    id: 66,
    name: 'L-Ca Pro',
    brand: 'Pro Active',
    category: 'Specialized Wellness',
    specification: 'Metabolism & Weight Management Support',
    color: '#bb454c',
    productType: 'capsules'
  },
  {
    id: 67,
    name: 'Throat Drops Lemon & Honey',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Lemon & Honey · Lozenges',
    color: '#dab83e',
    productType: 'lozenges'
  },
  {
    id: 68,
    name: 'Pro Mini',
    brand: 'PROHERB',
    category: 'Vitamins & Minerals',
    specification: 'Essential Minerals · General Wellness',
    color: '#9064ac',
    productType: 'capsules'
  },
  {
    id: 69,
    name: 'Throat Drops Eucalyptus & Menthol',
    brand: 'PROHERB',
    category: 'Specialized Wellness',
    specification: 'Eucalyptus & Menthol · Lozenges',
    color: '#349b8c',
    productType: 'lozenges'
  },


{
  id: 70,
  name: 'Pro Honey Plus — Botanical Extract & Fig',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'Honey with Botanical Extract & Fig · 200 g',
  color: '#d8caa0',
  productType: 'honey'
},
{
  id: 71,
  name: 'Pro Honey Plus — Senna & Fennel',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'Honey with Senna & Fennel · 200 g',
  color: '#71944b',
  productType: 'honey'
},
{
  id: 72,
  name: 'Pro Honey Plus — United Herbs',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'United Herbs in One Dose · 200 g',
  color: '#343434',
  productType: 'honey'
},
{
  id: 73,
  name: 'Pro Honey Plus — Black Seed',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'Honey with Black Seed · 200 g',
  color: '#5b8dc9',
  productType: 'honey'
},
{
  id: 74,
  name: 'Pro Honey Plus — Indian Costus',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'Honey with Indian Costus · 200 g',
  color: '#813c49',
  productType: 'honey'
},
{
  id: 75,
  name: 'Pro Honey Plus — Chamomile',
  brand: 'Pro Honey',
  category: 'Herbal Oils',
  specification: 'Honey with Chamomile · 200 g',
  color: '#e9aa32',
  productType: 'honey'
},


{
  id: 76,
  name: 'Pro Vix Vapo Rub',
  brand: 'Pro Vicks',
  category: 'Personal Care',
  specification: 'Menthol, Camphor & Eucalyptus Oil · 100 g',
  color: '#1762a4',
  productType: 'ointments'
},
{
  id: 77,
  name: 'Pro Hair Serum Gold',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Intensive Nourishing Hair Serum · 50 ml',
  color: '#c9a238',
  productType: 'serums'
},
{
  id: 78,
  name: 'Pro Calamine Lotion 15%',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Calamine Soothing Lotion 15% · 500 ml',
  color: '#27b8ae',
  productType: 'lotions'
},
{
  id: 79,
  name: 'Pro DEET 30%',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Mosquito Repellent Spray · 50 ml',
  color: '#26bda2',
  productType: 'sprays'
},
{
  id: 80,
  name: 'Fertipro — Box',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Dietary Supplement · 30 Capsules',
  color: '#d73547',
  productType: 'capsules'
},
{
  id: 81,
  name: 'Pro Glutathione + Vitamin C Tablets',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'L-Glutathione & Vitamin C · 60 Tablets',
  color: '#209dc7',
  productType: 'tablets'
},
{
  id: 82,
  name: 'Pro Glutathione — Pink Box',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'L-Glutathione & Vitamin C · 30 Tablets',
  color: '#e14a96',
  productType: 'tablets'
},
{
  id: 83,
  name: 'Pro Coconut Oil',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Coconut Oil · 30 ml',
  color: '#b88638',
  productType: 'oils-drops'
},
{
  id: 84,
  name: 'Pro Castor Oil Soft Gel',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Castor Oil · 40 Softgels',
  color: '#779b30',
  productType: 'capsules'
},
{
  id: 85,
  name: 'Pro Chlorhexidine Digluconate Gel 2%',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Chlorhexidine Digluconate Gel 2% · 20 g',
  color: '#7278d6',
  productType: 'creams-gels'
},
{
  id: 86,
  name: 'Paradin C',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: '20 Effervescent Tablets',
  color: '#22a7d4',
  productType: 'effervescent'
},
{
  id: 87,
  name: 'Pro Collagen Gummies',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Collagen, Vitamins & Biotin · 60 Gummies',
  color: '#df647e',
  productType: 'gummies'
},
{
  id: 88,
  name: 'Pro Collagen Liquid',
  brand: 'Pro Collagene',
  category: 'Beauty & Care',
  specification: 'Hyaluronic Acid & Vitamin E · 100 ml',
  color: '#bd942f',
  productType: 'liquids'
},
{
  id: 89,
  name: 'Solpa Plus',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: '20 Effervescent Tablets',
  color: '#e65a27',
  productType: 'effervescent'
},
{
  id: 90,
  name: 'Cardio Pro',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Cardiovascular Wellness · 30 Capsules',
  color: '#43884b',
  productType: 'capsules'
},
{
  id: 91,
  name: 'Fertipro — Bottle',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Dietary Supplement · 30 Capsules',
  color: '#c93638',
  productType: 'capsules'
},
{
  id: 92,
  name: 'Aronia Pro Energy',
  brand: 'Pro Energy',
  category: 'Sports & Energy',
  specification: 'Aronia Drink · 250 ml',
  color: '#234ab3',
  productType: 'drinks'
},
{
  id: 93,
  name: 'Pro Soul Body Aroma',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Body Aroma',
  color: '#252a32',
  productType: 'fragrances'
},

{
  id: 94,
  name: 'White Pro Capsules',
  brand: 'Pro Slim',
  category: 'Specialized Wellness',
  specification: 'Weight Management Supplement',
  color: '#4c9a53',
  productType: 'capsules'
},
{
  id: 95,
  name: 'Pro D3',
  brand: 'Pro Vit',
  category: 'Vitamins & Minerals',
  specification: 'Vitamin D3 Supplement',
  color: '#286fc5',
  productType: 'tablets'
},
{
  id: 96,
  name: 'Promeb',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Topical Care Product',
  color: '#24a6b7',
  productType: 'other'
},

{
  id: 97,
  name: 'Pro Mentholax',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Mentholax Formula',
  color: '#53a449',
  productType: 'softgels',
  categoryId: 'softgels'
},

{
  id: 98,
  name: 'Instant Whitening Lotion',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Skin Care Lotion',
  color: '#cba84f',
  productType: 'lotions'
},
{
  id: 99,
  name: 'Rosemary Oil',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Rosemary Oil',
  color: '#b85e51',
  productType: 'oils-drops'
},
{
  id: 100,
  name: 'Biotol Hand Gel',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Hand Gel',
  color: '#5ba97e',
  productType: 'creams-gels'
},
{
  id: 101,
  name: 'Pro Sun SPF 50+',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Sun Protection SPF 50+',
  color: '#d9989f',
  productType: 'sprays'
},
{
  id: 102,
  name: 'Eyelash Duo',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Eyelash Care Duo',
  color: '#88b5bf',
  productType: 'other'
},
{
  id: 103,
  name: 'Evening Primrose Oil',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Evening Primrose Oil',
  color: '#294d94',
  productType: 'capsules'
},
{
  id: 104,
  name: 'Pro Castor Oil Softgel',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Castor Oil Softgels',
  color: '#a1a93c',
  productType: 'capsules'
},
{
  id: 105,
  name: 'Pro Collagen 10000 mg',
  brand: 'Pro Collagene',
  category: 'Beauty & Care',
  specification: 'Collagen Liquid Supplement',
  color: '#ae7444',
  productType: 'liquids'
},
{
  id: 106,
  name: 'Matcha with Collagen',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Matcha & Collagen',
  color: '#60a64f',
  productType: 'powders'
},

{
  id: 107,
  name: 'Hair Care Spray',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Hair Care Spray',
  color: '#a38f6c',
  productType: 'sprays',
  categoryId: 'ointments-creams'
},

{
  id: 108,
  name: 'Pro Care',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Personal Care Formula',
  color: '#69b2ba',
  productType: 'lotions'
},
{
  id: 109,
  name: 'Pro Scrub',
  brand: 'Pro Scrub',
  category: 'Beauty & Care',
  specification: 'Exfoliating Skin Scrub',
  color: '#e39b89',
  productType: 'creams-gels'
},
{
  id: 110,
  name: 'Pro Vit B6',
  brand: 'Pro Vit',
  category: 'Vitamins & Minerals',
  specification: 'Vitamin B6 Supplement',
  color: '#217f91',
  productType: 'tablets'
},
{
  id: 111,
  name: 'Pure Curcuma',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Curcuma Supplement',
  color: '#e6a43b',
  productType: 'capsules'
},
{
  id: 112,
  name: 'Pure Moringa',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Moringa Supplement',
  color: '#69a052',
  productType: 'capsules'
},
{
  id: 113,
  name: 'Ricinus',
  brand: 'PROHERB',
  category: 'Herbal Oils',
  specification: 'Ricinus Oil · 100 ml',
  color: '#ba5b79',
  productType: 'oils-drops'
},
{
  id: 114,
  name: 'Strepton Vitality Fresh Up',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Vitality Supplement',
  color: '#c08a3d',
  productType: 'capsules'
},
{
  id: 115,
  name: 'Omega Pro 3-6-9',
  brand: 'PROHERB',
  category: 'Vitamins & Minerals',
  specification: 'Omega 3-6-9 Supplement',
  color: '#d39d38',
  productType: 'capsules'
},
{
  id: 116,
  name: 'Omega Pro 3-6-9 Family Syrup',
  brand: 'PROHERB',
  category: 'Kids & Family',
  specification: 'Omega 3-6-9 Family Syrup',
  color: '#2753a3',
  productType: 'syrups'
},
{
  id: 117,
  name: 'Pro Soft Hair Inhibitor Serum',
  brand: 'Pro Soft',
  category: 'Beauty & Care',
  specification: 'Hair Inhibitor Serum',
  color: '#aa528c',
  productType: 'serums'
},
{
  id: 118,
  name: 'Whitening Cream',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Skin Care Cream',
  color: '#d7b69d',
  productType: 'creams-gels'
},
{
  id: 119,
  name: 'Pro D3 Liquid',
  brand: 'Pro Vit',
  category: 'Vitamins & Minerals',
  specification: 'Liquid Vitamin D3',
  color: '#325ca9',
  productType: 'liquids'
},
{
  id: 120,
  name: 'Procaine Extra',
  brand: 'Pro Thera',
  category: 'Specialized Wellness',
  specification: 'Specialized Formula',
  color: '#303238',
  productType: 'other'
},
{
  id: 121,
  name: 'Anti Lice Shampoo',
  brand: 'PROHERB',
  category: 'Personal Care',
  specification: 'Hair Care Shampoo',
  color: '#ce5b92',
  productType: 'shampoos'
},
{
  id: 122,
  name: 'No Migraine Pro',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: '60 Capsules',
  color: '#1d559a',
  productType: 'capsules'
},
{
  id: 123,
  name: 'Vitrina Hair Shampoo',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Hair Shampoo',
  color: '#d1b78a',
  productType: 'shampoos'
},
{
  id: 124,
  name: 'Pro Collagen Gold',
  brand: 'Pro Collagene',
  category: 'Beauty & Care',
  specification: 'Collagen Supplement',
  color: '#8052a5',
  productType: 'capsules'
},
{
  id: 125,
  name: 'Melatopro',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Melatonin Supplement',
  color: '#4854a0',
  productType: 'tablets'
},
{
  id: 126,
  name: 'Progar',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Specialized Product',
  color: '#397cba',
  productType: 'other'
},
{
  id: 127,
  name: 'Infapro Drops',
  brand: 'PROHERB',
  category: 'Kids & Family',
  specification: 'Drops',
  color: '#d75c90',
  productType: 'oils-drops'
},
{
  id: 128,
  name: 'Probiotic',
  brand: 'PROHERB',
  category: 'Specialized Wellness',
  specification: 'Probiotic Supplement',
  color: '#a87464',
  productType: 'other'
},
{
  id: 129,
  name: 'Moisturizing Cream',
  brand: 'PROHERB',
  category: 'Beauty & Care',
  specification: 'Skin Care Cream',
  color: '#d7b69d',
  productType: 'creams-gels'
},
{
  id: 130,
  name: 'Pro Collagen',
  brand: 'Pro Collagene',
  category: 'Beauty & Care',
  specification: 'Collagen Supplement',
  color: '#844ea5',
  productType: 'capsules'
}



]


// New products 131–248 — verified from supplied packaging images; some small print requires review.
const newProducts131to248 = [
  {"id": 131, "name": "OmeK Pro", "category": "Vitamins & Minerals", "specification": "Omega-3, Vitamin K2 & D3 · Softgel capsules", "categoryId": "softgels", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p131.webp", "slug": "omek-pro-131"},
  {"id": 132, "name": "MeboPro", "category": "Personal Care", "specification": "Topical cream · 30 g", "categoryId": "ointments-creams", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p132.webp", "slug": "mebopro-132"},
  {"id": 133, "name": "Arasal", "category": "Vitamins & Minerals", "specification": "Pure Salmon Oil · 1000 mg Omega-3", "categoryId": "softgels", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p133.webp", "slug": "arasal-133"},
  {"id": 134, "name": "Multi-pro Syrup", "category": "Kids & Family", "specification": "Vitamins & Zinc · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p134.webp", "slug": "multi-pro-syrup-134"},
  {"id": 135, "name": "D Kids Drops", "category": "Personal Care", "specification": "Vitamin D3 Drops · 20 ml", "categoryId": "drops-spray", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p135.webp", "slug": "d-kids-drops-135"},
  {"id": 136, "name": "O.R.S Plus Powder", "category": "Vitamins & Minerals", "specification": "Oral Rehydration Solution · 10 sachets", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p136.webp", "slug": "o-r-s-plus-powder-136"},
  {"id": 137, "name": "Meboscarpro", "category": "Personal Care", "specification": "Topical cream · 30 g", "categoryId": "ointments-creams", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p137.webp", "slug": "meboscarpro-137"},
  {"id": 138, "name": "Pro-Q10 Liquid", "category": "Kids & Family", "specification": "Coenzyme Q10 · 125 ml", "categoryId": "drops-spray", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p138.webp", "slug": "pro-q10-liquid-138"},
  {"id": 139, "name": "Pro Q10", "category": "Vitamins & Minerals", "specification": "Coenzyme Q10 · Capsules", "categoryId": "softgels", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p139.webp", "slug": "pro-q10-139"},
  {"id": 140, "name": "Pro Vicks Original Ointment", "category": "Personal Care", "specification": "Menthol, Camphor & Eucalyptus Oil", "categoryId": "ointments-creams", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p140.webp", "slug": "pro-vicks-original-ointment-140"},
  {"id": 141, "name": "Pro Clotrimazole", "category": "Personal Care", "specification": "Clotrimazole cream · 20 g", "categoryId": "ointments-creams", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p141.webp", "slug": "pro-clotrimazole-141"},
  {"id": 142, "name": "Pregna-pro", "category": "Vitamins & Minerals", "specification": "Prenatal supplement · 30 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p142.webp", "slug": "pregna-pro-142"},
  {"id": 143, "name": "Hemo-pro", "category": "Vitamins & Minerals", "specification": "Oral solution · 10 vials × 15 ml", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p143.webp", "slug": "hemo-pro-143"},
  {"id": 144, "name": "Proxi-pro", "category": "Vitamins & Minerals", "specification": "Effervescent granules · 60 g", "categoryId": "effervescent-powders", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p144.webp", "slug": "proxi-pro-144"},
  {"id": 145, "name": "OmeQ Pro", "category": "Vitamins & Minerals", "specification": "Omega-3 with CoQ10 · 60 capsules", "categoryId": "softgels", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p145.webp", "slug": "omeq-pro-145"},
  {"id": 146, "name": "Pronazol Shampoo", "category": "Beauty & Care", "specification": "Ketoconazole 2% · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p146.webp", "slug": "pronazol-shampoo-146"},
  {"id": 147, "name": "Pro-LYT Sachets", "category": "Vitamins & Minerals", "specification": "Oral rehydration salts · Orange · 10 sachets", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p147.webp", "slug": "pro-lyt-sachets-147"},
  {"id": 148, "name": "Mental Pro Syrup", "category": "Kids & Family", "specification": "Honey & Lemon flavor · 200 ml", "categoryId": "syrup", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p148.webp", "slug": "mental-pro-syrup-148"},
  {"id": 149, "name": "Pro D 60", "category": "Vitamins & Minerals", "specification": "Vitamin D3 · 8 sachets", "categoryId": "vials-sachets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p149.webp", "slug": "pro-d-60-149"},
  {"id": 150, "name": "Pro Soap Rose", "category": "Beauty & Care", "specification": "Rose Soap · 100 g", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p150.webp", "slug": "pro-soap-rose-150"},
  {"id": 152, "name": "Proov Cream", "category": "Personal Care", "specification": "Active Cream · 100 g", "categoryId": "ointments-creams", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p152.webp", "slug": "proov-cream-152"},
  {"id": 153, "name": "Pro Lact Plus Zinc", "category": "Vitamins & Minerals", "specification": "Kids probiotics · 10 oral vials", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p153.webp", "slug": "pro-lact-plus-zinc-153"},
  {"id": 154, "name": "Pro-Royal Kids Syrup", "category": "Kids & Family", "specification": "Royal Jelly & Pollen · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p154.webp", "slug": "pro-royal-kids-syrup-154"},
  {"id": 155, "name": "Pro-Perfictyl", "category": "Vitamins & Minerals", "specification": "Skin, Hair & Nails · 30 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p155.webp", "slug": "pro-perfictyl-155"},
  {"id": 156, "name": "Pro-Watinex", "category": "Vitamins & Minerals", "specification": "Capsules · 30 count", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p156.webp", "slug": "pro-watinex-156"},
  {"id": 157, "name": "Osteo-Pro", "category": "Vitamins & Minerals", "specification": "Calcium, Magnesium, Vitamin D3 & Zinc · 30 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p157.webp", "slug": "osteo-pro-157"},
  {"id": 158, "name": "Pro Zinc Liquid", "category": "Kids & Family", "specification": "Zinc · 100 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p158.webp", "slug": "pro-zinc-liquid-158"},
  {"id": 159, "name": "Lidocaine Throat Spray", "category": "Personal Care", "specification": "Local anesthetic spray · 30 ml", "categoryId": "drops-spray", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p159.webp", "slug": "lidocaine-throat-spray-159"},
  {"id": 160, "name": "Orsmax", "category": "Vitamins & Minerals", "specification": "Effervescent Tablets", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p160.webp", "slug": "orsmax-160"},
  {"id": 161, "name": "Pro-Vitamin B Complex Syrup Kids", "category": "Kids & Family", "specification": "Vitamin B Complex · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p161.webp", "slug": "pro-vitamin-b-complex-syrup-kids-161"},
  {"id": 162, "name": "Pro Vitamin B12", "category": "Vitamins & Minerals", "specification": "Vitamin B12 · 60 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p162.webp", "slug": "pro-vitamin-b12-162"},
  {"id": 163, "name": "Imuno Max Pro Syrup", "category": "Kids & Family", "specification": "Royal Jelly · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p163.webp", "slug": "imuno-max-pro-syrup-163"},
  {"id": 164, "name": "Pro Power", "category": "Vitamins & Minerals", "specification": "Dietary supplement · 30 sachets", "categoryId": "vials-sachets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p164.webp", "slug": "pro-power-164"},
  {"id": 165, "name": "Jointflex Pro", "category": "Vitamins & Minerals", "specification": "Joint support · 120 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p165.webp", "slug": "jointflex-pro-165"},
  {"id": 166, "name": "Pro Soap Green", "category": "Beauty & Care", "specification": "Botanical soap", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p166.webp", "slug": "pro-soap-green-166"},
  {"id": 167, "name": "Pro Soap Chamomile", "category": "Beauty & Care", "specification": "Chamomile extract soap · 100 g", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p167.webp", "slug": "pro-soap-chamomile-167"},
  {"id": 168, "name": "Pro Soap Blue", "category": "Beauty & Care", "specification": "Botanical soap · 100 g", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p168.webp", "slug": "pro-soap-blue-168"},
  {"id": 169, "name": "Osteo-Pro Plus", "category": "Kids & Family", "specification": "Calcium, Magnesium & Zinc · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p169.webp", "slug": "osteo-pro-plus-169"},
  {"id": 170, "name": "Proferta", "category": "Vitamins & Minerals", "specification": "Dietary supplement · 30 sachets", "categoryId": "vials-sachets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p170.webp", "slug": "proferta-170"},
  {"id": 171, "name": "L-Carnitine Plus Liquid", "category": "Kids & Family", "specification": "L-Carnitine 1000 mg · 500 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p171.webp", "slug": "l-carnitine-plus-liquid-171"},
  {"id": 172, "name": "Pro-Paril Tablets", "category": "Vitamins & Minerals", "specification": "50 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p172.webp", "slug": "pro-paril-tablets-172"},
  {"id": 173, "name": "Stevia Pro", "category": "Vitamins & Minerals", "specification": "Stevia Leaves Sweetener", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p173.webp", "slug": "stevia-pro-173"},
  {"id": 174, "name": "Pro-Trate 600+D Calcium", "category": "Vitamins & Minerals", "specification": "Calcium, Magnesium, Zinc & D3 · 60 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p174.webp", "slug": "pro-trate-600-d-calcium-174"},
  {"id": 175, "name": "Proctubex Gel", "category": "Personal Care", "specification": "Topical gel · 60 g", "categoryId": "ointments-creams", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p175.webp", "slug": "proctubex-gel-175"},
  {"id": 176, "name": "Manocaine Spray", "category": "Personal Care", "specification": "Delay Spray for Men · 30 ml", "categoryId": "drops-spray", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p176.webp", "slug": "manocaine-spray-176"},
  {"id": 177, "name": "Pro-Stone", "category": "Vitamins & Minerals", "specification": "60 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p177.webp", "slug": "pro-stone-177"},
  {"id": 178, "name": "Pro-LYT Syrup — Orange", "category": "Kids & Family", "specification": "Orange Flavor · 250 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p178.webp", "slug": "pro-lyt-syrup-orange-178"},
  {"id": 179, "name": "Pro-LYT Syrup — Grape", "category": "Kids & Family", "specification": "Grape Flavor · 250 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p179.webp", "slug": "pro-lyt-syrup-grape-179"},
  {"id": 180, "name": "Pro-LYT Syrup — Fruits", "category": "Kids & Family", "specification": "Fruits Flavor · 250 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p180.webp", "slug": "pro-lyt-syrup-fruits-180"},
  {"id": 181, "name": "Pro-LYT Syrup — Bubble Gum", "category": "Kids & Family", "specification": "Bubble Gum Flavor · 250 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p181.webp", "slug": "pro-lyt-syrup-bubble-gum-181"},
  {"id": 182, "name": "ProUtinal", "category": "Vitamins & Minerals", "specification": "15 chewable tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p182.webp", "slug": "proutinal-182"},
  {"id": 183, "name": "Pro PCOS Advanced", "category": "Vitamins & Minerals", "specification": "PCOS Formula · 120 coated capsules", "categoryId": "capsules", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p183.webp", "slug": "pro-pcos-advanced-183"},
  {"id": 184, "name": "Pro-lact", "category": "Vitamins & Minerals", "specification": "Lactation Support Formula · 120 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p184.webp", "slug": "pro-lact-184"},
  {"id": 185, "name": "Pro IBS", "category": "Vitamins & Minerals", "specification": "Colon & Digestive Health Formula", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p185.webp", "slug": "pro-ibs-185"},
  {"id": 186, "name": "Pro Collagen", "category": "Vitamins & Minerals", "specification": "Collagen powder", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p186.webp", "slug": "pro-collagen-186"},
  {"id": 187, "name": "Pro Power Plus", "category": "Vitamins & Minerals", "specification": "Nutrition powder", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p187.webp", "slug": "pro-power-plus-187"},
  {"id": 188, "name": "Pro Moringa", "category": "Vitamins & Minerals", "specification": "Moringa powder", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p188.webp", "slug": "pro-moringa-188"},
  {"id": 189, "name": "Pro Omega Kids", "category": "Vitamins & Minerals", "specification": "Kids nutrition powder", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p189.webp", "slug": "pro-omega-kids-189"},
  {"id": 190, "name": "Pro Appetit", "category": "Vitamins & Minerals", "specification": "Appetite & Tonic Supplement", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p190.webp", "slug": "pro-appetit-190"},
  {"id": 191, "name": "Pro Beauty", "category": "Vitamins & Minerals", "specification": "Beauty nutrition powder", "categoryId": "effervescent-powders", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p191.webp", "slug": "pro-beauty-191"},
  {"id": 192, "name": "Pregna-pro Plus Omega", "category": "Vitamins & Minerals", "specification": "Prenatal supplement · 30 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p192.webp", "slug": "pregna-pro-plus-omega-192"},
  {"id": 193, "name": "Neurol Pro", "category": "Vitamins & Minerals", "specification": "30 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p193.webp", "slug": "neurol-pro-193"},
  {"id": 194, "name": "Pro Pirorin", "category": "Vitamins & Minerals", "specification": "Hair & Nails Formula · 60 capsules", "categoryId": "capsules", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p194.webp", "slug": "pro-pirorin-194"},
  {"id": 195, "name": "Provario", "category": "Vitamins & Minerals", "specification": "Dietary supplement · 30 sachets", "categoryId": "vials-sachets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p195.webp", "slug": "provario-195"},
  {"id": 196, "name": "Pro Panthenol", "category": "Personal Care", "specification": "Dexpanthenol 5% · 30 g", "categoryId": "ointments-creams", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p196.webp", "slug": "pro-panthenol-196"},
  {"id": 197, "name": "Stem Cells Whitening Cream", "category": "Beauty & Care", "specification": "Whitening cream · 50 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p197.webp", "slug": "stem-cells-whitening-cream-197"},
  {"id": 198, "name": "Collagen Anti Aging Face Serum", "category": "Beauty & Care", "specification": "Collagen & Hyaluronic Acid · 30 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p198.webp", "slug": "collagen-anti-aging-face-serum-198"},
  {"id": 199, "name": "Pro Max Volume Serum", "category": "Beauty & Care", "specification": "Hair volume serum · 30 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p199.webp", "slug": "pro-max-volume-serum-199"},
  {"id": 200, "name": "Anti Age Serum", "category": "Beauty & Care", "specification": "Serum · 30 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p200.webp", "slug": "anti-age-serum-200"},
  {"id": 201, "name": "Bleaching Serum", "category": "Beauty & Care", "specification": "Serum · 30 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p201.webp", "slug": "bleaching-serum-201"},
  {"id": 202, "name": "Eyes Serum", "category": "Beauty & Care", "specification": "Eye serum · 30 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p202.webp", "slug": "eyes-serum-202"},
  {"id": 203, "name": "Helix Extra Ivy Syrup", "category": "Kids & Family", "specification": "Ivy syrup with honey · 125 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p203.webp", "slug": "helix-extra-ivy-syrup-203"},
  {"id": 204, "name": "HapiKids Drops", "category": "Personal Care", "specification": "Lactoferrin · 15 ml", "categoryId": "drops-spray", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p204.webp", "slug": "hapikids-drops-204"},
  {"id": 205, "name": "Prolax Granules", "category": "Vitamins & Minerals", "specification": "Herbal granules · 250 g", "categoryId": "effervescent-powders", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p205.webp", "slug": "prolax-granules-205"},
  {"id": 206, "name": "Soma-Pro", "category": "Personal Care", "specification": "Oral Solution Citicoline · 30 ml", "categoryId": "drops-spray", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p206.webp", "slug": "soma-pro-206"},
  {"id": 207, "name": "Pro Hair Complex", "category": "Vitamins & Minerals", "specification": "Hair, Skin & Nails · 30 chewable tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p207.webp", "slug": "pro-hair-complex-207"},
  {"id": 208, "name": "Pro Bone & Teeth Gummies", "category": "Gummies", "specification": "Calcium & Vitamin D3 · 60 gummies", "categoryId": "gummies", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p208.webp", "slug": "pro-bone-teeth-gummies-208"},
  {"id": 209, "name": "Guavachicum Herbal Cough Syrup", "category": "Kids & Family", "specification": "Guava Syrup · 120 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p209.webp", "slug": "guavachicum-herbal-cough-syrup-209"},
  {"id": 210, "name": "Profen Capsules — Pack A", "category": "Vitamins & Minerals", "specification": "30 capsules", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p210.webp", "slug": "profen-capsules-pack-a-210"},
  {"id": 211, "name": "Profen Capsules — Pack B", "category": "Vitamins & Minerals", "specification": "30 capsules", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p211.webp", "slug": "profen-capsules-pack-b-211"},
  {"id": 212, "name": "ProMag", "category": "Vitamins & Minerals", "specification": "30 chewable tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p212.webp", "slug": "promag-212"},
  {"id": 213, "name": "ProGinsa-Max Power", "category": "Vitamins & Minerals", "specification": "Ginseng Extract · 24 softgels", "categoryId": "softgels", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p213.webp", "slug": "proginsa-max-power-213"},
  {"id": 214, "name": "Pro Folic Tablets", "category": "Vitamins & Minerals", "specification": "Folic Acid 400 mcg · 60 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p214.webp", "slug": "pro-folic-tablets-214"},
  {"id": 215, "name": "ProLact Kids Probiotics", "category": "Vitamins & Minerals", "specification": "10 oral vials × 5 ml", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p215.webp", "slug": "prolact-kids-probiotics-215"},
  {"id": 216, "name": "ProMelatonin Drops", "category": "Personal Care", "specification": "For Kids · 30 ml", "categoryId": "drops-spray", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p216.webp", "slug": "promelatonin-drops-216"},
  {"id": 217, "name": "Progalon Fort", "category": "Vitamins & Minerals", "specification": "60 capsules", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p217.webp", "slug": "progalon-fort-217"},
  {"id": 218, "name": "Nue-Forte Pro", "category": "Vitamins & Minerals", "specification": "30 capsules", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p218.webp", "slug": "nue-forte-pro-218"},
  {"id": 219, "name": "ProMega", "category": "Vitamins & Minerals", "specification": "Omega 3, 6 & 9 · 60 chewable tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p219.webp", "slug": "promega-219"},
  {"id": 220, "name": "IC Moisturising Lotion", "category": "Beauty & Care", "specification": "Fragrance-free · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p220.webp", "slug": "ic-moisturising-lotion-220"},
  {"id": 221, "name": "IC Smoothing Cleanser", "category": "Beauty & Care", "specification": "Fragrance-free · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p221.webp", "slug": "ic-smoothing-cleanser-221"},
  {"id": 222, "name": "IC Acne Control Cleanser", "category": "Beauty & Care", "specification": "Oil absorbing · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p222.webp", "slug": "ic-acne-control-cleanser-222"},
  {"id": 223, "name": "IC Foaming Facial Cleanser", "category": "Beauty & Care", "specification": "Oil control · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p223.webp", "slug": "ic-foaming-facial-cleanser-223"},
  {"id": 224, "name": "Licorice Root", "category": "Beauty & Care", "specification": "Liquid extract · 50 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p224.webp", "slug": "licorice-root-224"},
  {"id": 225, "name": "Pro Gluta Whitening Cream", "category": "Beauty & Care", "specification": "Glutathione Whitening Cream · 60 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p225.webp", "slug": "pro-gluta-whitening-cream-225"},
  {"id": 226, "name": "Pro Gluta Clean & Clear Serum", "category": "Beauty & Care", "specification": "Chamomile & Lavender Water · 50 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p226.webp", "slug": "pro-gluta-clean-clear-serum-226"},
  {"id": 227, "name": "Pro Gluta Body Lotion", "category": "Beauty & Care", "specification": "Rose Water · 200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p227.webp", "slug": "pro-gluta-body-lotion-227"},
  {"id": 228, "name": "Pro Gyntima Gel", "category": "Personal Care", "specification": "Intimate care gel · 50 ml", "categoryId": "ointments-creams", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p228.webp", "slug": "pro-gyntima-gel-228"},
  {"id": 229, "name": "Pregna Pro Cream", "category": "Personal Care", "specification": "Cream · 100 g", "categoryId": "ointments-creams", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p229.webp", "slug": "pregna-pro-cream-229"},
  {"id": 230, "name": "Cavilor 24K Gold Caviar", "category": "Beauty & Care", "specification": "50 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p230.webp", "slug": "cavilor-24k-gold-caviar-230"},
  {"id": 231, "name": "Multi Pro + Iron", "category": "Personal Care", "specification": "Iron with Vitamins · 30 ml", "categoryId": "drops-spray", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p231.webp", "slug": "multi-pro-iron-231"},
  {"id": 232, "name": "Pro Brain", "category": "Vitamins & Minerals", "specification": "30 capsules", "categoryId": "capsules", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p232.webp", "slug": "pro-brain-232"},
  {"id": 233, "name": "Colo Clean Capsules", "category": "Vitamins & Minerals", "specification": "865 mg · 30 capsules", "categoryId": "capsules", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p233.webp", "slug": "colo-clean-capsules-233"},
  {"id": 234, "name": "ProDine Antiseptic Cream", "category": "Personal Care", "specification": "Povidone-iodine 5% · 50 g", "categoryId": "ointments-creams", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p234.webp", "slug": "prodine-antiseptic-cream-234"},
  {"id": 235, "name": "Pro Folic Syrup", "category": "Kids & Family", "specification": "Folic Acid 0.4 mg · 100 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p235.webp", "slug": "pro-folic-syrup-235"},
  {"id": 236, "name": "Anti Dandruff Shampoo", "category": "Beauty & Care", "specification": "200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p236.webp", "slug": "anti-dandruff-shampoo-236"},
  {"id": 237, "name": "Biotin & Caffeine Shampoo", "category": "Beauty & Care", "specification": "300 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p237.webp", "slug": "biotin-caffeine-shampoo-237"},
  {"id": 238, "name": "Creatine Shampoo", "category": "Beauty & Care", "specification": "300 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p238.webp", "slug": "creatine-shampoo-238"},
  {"id": 239, "name": "Rosemary Shampoo", "category": "Beauty & Care", "specification": "200 ml", "categoryId": "medical-cosmetics", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p239.webp", "slug": "rosemary-shampoo-239"},
  {"id": 240, "name": "Pro Floon", "category": "Vitamins & Minerals", "specification": "500 mg · 30 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p240.webp", "slug": "pro-floon-240"},
  {"id": 241, "name": "Pro Cys Relief Sachet", "category": "Vitamins & Minerals", "specification": "Cranberry extract · 20 sachets", "categoryId": "vials-sachets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p241.webp", "slug": "pro-cys-relief-sachet-241"},
  {"id": 242, "name": "Ferro Pro Tonic Syrup", "category": "Kids & Family", "specification": "Iron, Vitamins B12 & C, Folic Acid · 200 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p242.webp", "slug": "ferro-pro-tonic-syrup-242"},
  {"id": 243, "name": "Pro Ferta Max", "category": "Vitamins & Minerals", "specification": "120 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p243.webp", "slug": "pro-ferta-max-243"},
  {"id": 244, "name": "Pro Biotin 500 mcg", "category": "Vitamins & Minerals", "specification": "60 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p244.webp", "slug": "pro-biotin-500-mcg-244"},
  {"id": 245, "name": "Pro L-Carnitine 1000 mg", "category": "Vitamins & Minerals", "specification": "30 tablets", "categoryId": "tablets", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p245.webp", "slug": "pro-l-carnitine-1000-mg-245"},
  {"id": 246, "name": "Centra Pro Tablets", "category": "Vitamins & Minerals", "specification": "With Lutein · 60 tablets", "categoryId": "tablets", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p246.webp", "slug": "centra-pro-tablets-246"},
  {"id": 247, "name": "Couf-Let Pro Cough Syrup", "category": "Kids & Family", "specification": "100 ml", "categoryId": "syrup", "reviewNeeded": false, "brand": "PROHERB", "color": "#176047", "image": "/products/p247.webp", "slug": "couf-let-pro-cough-syrup-247"},
  {"id": 248, "name": "Diabetic Control Capsules", "category": "Vitamins & Minerals", "specification": "30 capsules", "categoryId": "capsules", "reviewNeeded": true, "brand": "PROHERB", "color": "#176047", "image": "/products/p248.webp", "slug": "diabetic-control-capsules-248"}
]


// Gym/sports products p250–p265. Verify package details against original high-resolution images.
const sportsProducts250to265 = [
  {
    "id": 250,
    "name": "Gold Standard Whey Isolate",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p250.webp",
    "slug": "gold-standard-whey-isolate-250"
  },
  {
    "id": 251,
    "name": "Pro Gainer+",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p251.webp",
    "slug": "pro-gainer-251"
  },
  {
    "id": 252,
    "name": "Mass Gainer",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p252.webp",
    "slug": "mass-gainer-252"
  },
  {
    "id": 253,
    "name": "Hydrolyzed Whey",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p253.webp",
    "slug": "hydrolyzed-whey-253"
  },
  {
    "id": 254,
    "name": "Gold Standard Whey Isolate — Jar",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p254.webp",
    "slug": "gold-standard-whey-isolate-jar-254"
  },
  {
    "id": 255,
    "name": "Pro Gainer++",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p255.webp",
    "slug": "pro-gainer-255"
  },
  {
    "id": 256,
    "name": "Mass Gainer — Jar",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p256.webp",
    "slug": "mass-gainer-jar-256"
  },
  {
    "id": 257,
    "name": "Hydroxy Cut",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p257.webp",
    "slug": "hydroxy-cut-257"
  },
  {
    "id": 258,
    "name": "Extreme Energy",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p258.webp",
    "slug": "extreme-energy-258"
  },
  {
    "id": 259,
    "name": "Woman Arginine",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p259.webp",
    "slug": "woman-arginine-259"
  },
  {
    "id": 260,
    "name": "Hydrolyzed Whey — Jar",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p260.webp",
    "slug": "hydrolyzed-whey-jar-260"
  },
  {
    "id": 261,
    "name": "Creatine Monohydrate",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p261.webp",
    "slug": "creatine-monohydrate-261"
  },
  {
    "id": 262,
    "name": "Collagen & Glucosamine",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p262.webp",
    "slug": "collagen-glucosamine-262"
  },
  {
    "id": 263,
    "name": "Arginine & Glutamine",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p263.webp",
    "slug": "arginine-glutamine-263"
  },
  {
    "id": 264,
    "name": "BCAA Pro+",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p264.webp",
    "slug": "bcaa-pro-264"
  },
  {
    "id": 265,
    "name": "Pre-Workout",
    "category": "Sports Nutrition & Fitness",
    "specification": "Sports nutrition product",
    "categoryId": "sports-nutrition",
    "reviewNeeded": true,
    "brand": "PROHERB",
    "color": "#202020",
    "image": "/products/p265.webp",
    "slug": "pre-workout-265"
  }
]

// New syrup product — supply original p266.webp in public/products/.
const syrupProduct266 = {
  id: 266,
  name: 'Argvit Mega',
  brand: 'PROHERB',
  category: 'Kids & Family',
  specification: 'Multivitamin & Mineral Syrup for Kids · 150 ml',
  categoryId: 'syrup',
  productType: 'syrups',
  reviewNeeded: false,
  color: '#b33e3e',
  image: '/products/p266.webp',
  slug: 'argvit-mega-266'
}

// Throat Drops flavours p267–p277. Images supplied separately under public/products/.
const newThroatDrops267to277 = [
  {
    "id": 267,
    "name": "Throat Drops Strawberry",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Strawberry · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#d75b63",
    "image": "/products/p267.webp",
    "slug": "throat-drops-strawberry-267"
  },
  {
    "id": 268,
    "name": "Throat Drops Blackcurrant",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Blackcurrant · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#834b85",
    "image": "/products/p268.webp",
    "slug": "throat-drops-blackcurrant-268"
  },
  {
    "id": 269,
    "name": "Throat Drops Ginger",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Ginger · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#be994b",
    "image": "/products/p269.webp",
    "slug": "throat-drops-ginger-269"
  },
  {
    "id": 270,
    "name": "Throat Drops Cherry",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Cherry · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#b94650",
    "image": "/products/p270.webp",
    "slug": "throat-drops-cherry-270"
  },
  {
    "id": 271,
    "name": "Throat Drops Echinacea",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Echinacea · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#bb72a5",
    "image": "/products/p271.webp",
    "slug": "throat-drops-echinacea-271"
  },
  {
    "id": 272,
    "name": "Throat Drops Chamomile & Honey",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Chamomile & Honey · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#d6a94c",
    "image": "/products/p272.webp",
    "slug": "throat-drops-chamomile-honey-272"
  },
  {
    "id": 273,
    "name": "Throat Drops Licorice",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Licorice · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#735442",
    "image": "/products/p273.webp",
    "slug": "throat-drops-licorice-273"
  },
  {
    "id": 274,
    "name": "Throat Drops Thyme & Honey",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Thyme & Honey · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#9da657",
    "image": "/products/p274.webp",
    "slug": "throat-drops-thyme-honey-274"
  },
  {
    "id": 275,
    "name": "Throat Drops Sage",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Sage · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#759a64",
    "image": "/products/p275.webp",
    "slug": "throat-drops-sage-275"
  },
  {
    "id": 276,
    "name": "Throat Drops Black Elderberry",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Black Elderberry · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#63477f",
    "image": "/products/p276.webp",
    "slug": "throat-drops-black-elderberry-276"
  },
  {
    "id": 277,
    "name": "Throat Drops Lemon & Ginger",
    "brand": "PROHERB",
    "category": "Specialized Wellness",
    "specification": "Lemon & Ginger · 24 lozenges",
    "categoryId": "lozenges",
    "productType": "lozenges",
    "reviewNeeded": false,
    "color": "#d4b340",
    "image": "/products/p277.webp",
    "slug": "throat-drops-lemon-ginger-277"
  }
]

const removedProductIds = [22, 32, 34, 35, 36, 38, 104, 151]
export const products = [
  ...entries.map((e, i) => ({
    id: i + 1,
    slug: `${e[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${i + 1}`,
    name: e[0],
    brand: e[1],
    category: e[2],
    specification: e[3],
    color: e[4],
    image: `/products/p${String(i + 1).padStart(2, '0')}.webp`
  })),

  ...additionalEntries.map(p => ({
    ...p,
    slug: `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${p.id}`,
    image: `/products/p${String(p.id).padStart(2, '0')}.webp`
  })),
  ...newProducts131to248,
  ...sportsProducts250to265,
  syrupProduct266,
  ...newThroatDrops267to277
] .filter(p => !removedProductIds.includes(p.id))
  .map(p => ({
    ...p,
    descriptionTitleAr: productContent[p.id]?.descriptionTitleAr || '',
    descriptionAr: productContent[p.id]?.descriptionAr || '',
    descriptionEn: productContent[p.id]?.descriptionEn || '',
    descriptionTr: productContent[p.id]?.descriptionTr || '',
    formulation: productContent[p.id]?.formulation || ''
  }))

export const categories = [
  'All products',
  ...new Set(products.map(p => p.category))
]


