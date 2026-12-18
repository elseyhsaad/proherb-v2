// Usage: from the root of your local proherb-v2 project, run:
// node scripts/install-product-details.mjs
// Safely inserts the details component into an existing App.vue.
import fs from 'node:fs'
import path from 'node:path'

const appFile = path.resolve('src/App.vue')
if (!fs.existsSync(appFile)) {
  console.error('Could not find src/App.vue. Run this from the project root.')
  process.exit(1)
}
const original = fs.readFileSync(appFile, 'utf8')
if (original.includes('<ProductDetailsContent')) {
  console.log('Product details component is already installed. Nothing changed.')
  process.exit(0)
}
if (!original.includes('activeProduct') || !original.includes('detail-copy')) {
  console.error('Product details area was not recognized. App.vue was NOT changed. See README for manual steps.')
  process.exit(1)
}
const importLine = "import ProductDetailsContent from './components/ProductDetailsContent.vue'"
let updated = original
if (!updated.includes(importLine)) {
  const scriptStart=updated.indexOf('<script setup>')
  if (scriptStart<0) { console.error('Missing <script setup>. No changes made.');process.exit(1) }
  updated=updated.slice(0,scriptStart+'<script setup>'.length)+'\n'+importLine+updated.slice(scriptStart+'<script setup>'.length)
}
// Insert into product detail content after the product title, without altering the existing layout.
const heading=/<h1>\s*\{\{\s*activeProduct\.name\s*\}\}\s*<\/h1>/
if (!heading.test(updated)) {console.error('Detail heading not recognized. App.vue was NOT changed.');process.exit(1)}
updated=updated.replace(heading, match => match + '<ProductDetailsContent :product="activeProduct" :lang="lang" />')
fs.copyFileSync(appFile,appFile+'.before-details.bak')
fs.writeFileSync(appFile,updated,'utf8')
console.log('Updated src/App.vue successfully. Backup: src/App.vue.before-details.bak')
