const products = [
  {"name": "Leather walk set", "detail": "Leather · 5 ft leash", "metal": "Brass plate", "color": "#80452f", "url": "https://darkpawpet.com/products/personalized-genuine-leather-dog-collar-leash-set", "ranges": [[20, 28], [24, 32], [28, 38], [35, 45], [43, 55], [50, 62]], "key": "leather"},
  {"name": "Velvet walk set", "detail": "Padded velvet · 4 ft leash", "metal": "Buckle", "color": "#46645c", "url": "https://darkpawpet.com/products/personalized-velvet-pet-collar-leash-set-custom-engraved-for-cats-small-to-medium-dogs", "ranges": [[20, 30], [30, 40], [35, 50], [40, 60]], "key": "velvet"},
  {"name": "Vegan leather", "detail": "PU · neoprene lining", "metal": "Steel plate", "color": "#be806c", "url": "https://darkpawpet.com/products/personalized-vegan-leather-pet-collar", "ranges": [[18, 27], [23, 32], [28, 37], [35, 45], [42, 55]], "key": "vegan"},
  {"name": "Plaid & denim", "detail": "Woven fabric · mesh lining", "metal": "Buckle", "color": "#425775", "url": "https://darkpawpet.com/products/personalized-plaid-denim-dog-collar-custom-engraved-quick-release-buckle-with-breathable-padded-mesh", "ranges": [[26, 42], [31, 50], [38, 60]], "key": "plaid"},
  {"name": "Cowhide collar", "detail": "Brown cowhide · contrast stitching", "metal": "Buckle", "color": "#68341e", "url": "https://darkpawpet.com/products/genuine-leather-dog-collar-quick-release-buckle", "ranges": [], "key": "cowhide"}
]
const $ = id => document.getElementById(id)
const link = (p, source) => p.url + '?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=' + source + '_' + p.key

function followLegacyLink() {
  const id = location.hash.slice(1)
  if (id === 'engrave' || id === 'compare') {
    location.replace(document.querySelector('nav [data-id="' + id + '"]').href)
  }
}

function matchingSizes(product, cm) {
  const labels = ['XS', 'S', 'M', 'L', 'XL', '2XL']
  const offset = product.key === 'plaid' ? 1 : 0
  return product.ranges.flatMap(([lo, hi], j) => {
    if (cm < lo - 1e-9 || cm > hi + 1e-9) return []
    return [labels[j + offset] + ' (' + lo + '–' + hi + ' cm)']
  })
}

if ($('size')) {
  followLegacyLink()
  window.addEventListener('hashchange', followLegacyLink)
  const input = $('measure'), unit = $('unit'), box = $('matches')
  let cm
  function render() {
    for (const row of document.querySelectorAll('[data-inches]')) {
      row.toggleAttribute('data-active', Math.abs(cm - Number(row.dataset.inches) * 2.54) < 1e-9)
    }
    if (!(cm > 0 && Number.isFinite(cm))) {
      box.textContent = 'Enter a positive neck measurement to compare four size charts.'
      return
    }
    const lines = []
    for (const p of products) {
      const hits = matchingSizes(p, cm)
      if (hits.length) lines.push(`<div>
        <a href="${link(p,'size')}">${p.name} ↗</a>
        <small>${hits.join(' · ')}</small>
        <a class="preview" href="pet-collar-engraving-preview.html#style-${p.key}" aria-label="Preview engraving on ${p.name}">Preview engraving →</a>
      </div>`)
    }
    box.innerHTML = '<h3>' + Number(cm.toFixed(3)) + ' cm · ' + Number((cm/2.54).toFixed(3)) + ' in</h3>'
      + (lines.join('') || 'Outside the available 18–62 cm range. Check your units and measure again.')
  }
  function calculate() {
    cm = input.valueAsNumber * (unit.value === 'in' ? 2.54 : 1)
    render()
  }
  input.oninput = calculate
  unit.onchange = () => {
    if (Number.isFinite(cm)) input.value = Number((cm / (unit.value === 'in' ? 2.54 : 1)).toFixed(5))
    render()
  }
  $('sample').onclick = () => {
    unit.value = 'in'
    input.value = 13.4
    calculate()
  }
  calculate()
}

if ($('compare')) {
  const filter = $('filter')
  filter.disabled = false
  filter.onchange = () => {
    for (const row of document.querySelectorAll('#styles .item')) {
      row.hidden = filter.value !== 'all' && row.dataset.group !== filter.value
    }
  }
  filter.onchange()
}

if ($('engrave')) {
  const choice = $('styleChoice')
  products.forEach((p,i) => choice.add(new Option(p.name,i)))
  function chooseStyle() {
    choice.selectedIndex = Math.max(0, products.findIndex(p => location.hash === '#style-' + p.key))
    preview()
  }
  function preview(){
   const p=products[$('styleChoice').selectedIndex]
   $('order').hidden = false
   $('order').textContent = 'View ' + p.name.toLowerCase() + ' ↗'
   document.querySelector('.plate').classList.toggle('buckle', p.metal === 'Buckle')
   $('order').href=link(p,'engraving')
   $('place').textContent=p.name+' · '+p.metal
   document.querySelector('.strap').style.background=p.color
   document.querySelector('.plate').style.filter=p.metal==='Steel plate'?'grayscale(1)':''
   let tight=false
   for(const [id,key,base] of [['topLine','pet',32],['bottomLine','phone',22]]){
   const node=$(id)
   node.textContent=$('pet').value.trim()||$('phone').value.trim()?$(key).value.trim():$(key).placeholder
   node.setAttribute('font-size',base)
   const scale=Math.min(1,226/(node.getComputedTextLength()||1))
   node.setAttribute('font-size',base*scale)
   if(scale<.72)tight=true
   }
   $('hint').textContent=tight?'Text looks crowded. Try a shorter line.':''
  }
  for (const key of ['styleChoice','pet','phone']) $(key).oninput = preview
  choice.onchange = preview
  window.addEventListener('hashchange', chooseStyle)
  chooseStyle()
}
