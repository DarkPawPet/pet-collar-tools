const products = [
  {"name": "Leather walk set", "detail": "Leather · 5 ft leash", "metal": "Brass plate", "color": "#80452f", "url": "https://darkpawpet.com/products/personalized-genuine-leather-dog-collar-leash-set", "ranges": [[20, 28], [24, 32], [28, 38], [35, 45], [43, 55], [50, 62]], "key": "leather", "widths": [], "sizes": ["XS", "S", "M", "L", "XL", "2XL"]},
  {"name": "Velvet walk set", "detail": "Padded velvet · 4 ft leash", "metal": "Buckle", "color": "#46645c", "url": "https://darkpawpet.com/products/personalized-velvet-pet-collar-leash-set-custom-engraved-for-cats-small-to-medium-dogs", "ranges": [[20, 30], [30, 40], [35, 50], [40, 60]], "key": "velvet", "widths": [15, 20, 20, 25], "sizes": ["XS", "S", "M", "L"]},
  {"name": "Vegan leather", "detail": "PU · neoprene lining", "metal": "Steel plate", "color": "#be806c", "url": "https://darkpawpet.com/products/personalized-vegan-leather-pet-collar", "ranges": [[18, 27], [23, 32], [28, 37], [35, 45], [42, 55]], "key": "vegan", "widths": [15, 15, 20, 25, 25], "sizes": ["XS", "S", "M", "L", "XL"]},
  {"name": "Plaid & denim", "detail": "Woven fabric · mesh lining", "metal": "Buckle", "color": "#425775", "url": "https://darkpawpet.com/products/personalized-plaid-denim-dog-collar-custom-engraved-quick-release-buckle-with-breathable-padded-mesh", "ranges": [[26, 42], [31, 50], [38, 60]], "key": "plaid", "widths": [15, 20, 20], "sizes": ["S", "M", "L"]},
  {"name": "Cowhide collar", "detail": "Brown cowhide · contrast stitching", "metal": "Buckle", "color": "#68341e", "url": "https://darkpawpet.com/products/genuine-leather-dog-collar-quick-release-buckle", "ranges": [], "key": "cowhide", "widths": [15, 18, 23], "sizes": ["M", "L", "XL"]}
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
  return product.ranges.flatMap(([lo, hi], j) => {
    if (!Number.isFinite(cm) || cm < lo - 1e-9 || cm > hi + 1e-9) return []
    return [product.sizes[j] + ' (' + lo + '–' + hi + ' cm)']
  })
}

if ($('size')) {
  followLegacyLink()
  window.addEventListener('hashchange', followLegacyLink)
  const input = $('measure'), unit = $('unit'), box = $('matches')
  let cm
  const breed = $('breed')
  function compareBreed() {
    const result = $('breedResult')
    const plaid = products.find(p => p.key === 'plaid')
    if (!breed.value) {
      result.textContent = 'These examples apply only to the plaid and denim chart. Always measure first.'
      return
    }
    const index = plaid.sizes.indexOf(breed.value)
    const [lo, hi] = plaid.ranges[index]
    const example = breed.selectedOptions[0].text + ' appears under ' + breed.value + ' (' + lo + '–' + hi + ' cm). '
    const hits = matchingSizes(plaid, cm)
    let note = 'Enter your measurement above to check it.'
    if (cm > 0 && Number.isFinite(cm)) {
      note = hits.length ? 'Your measurement matches ' + hits.join(' or ') + '.'
        : 'Your measurement falls outside this style’s chart.'
      if (!hits.some(hit => hit.startsWith(breed.value + ' '))) {
        note += ' The breed example doesn’t fit your measurement.'
      }
    }
    result.textContent = example + note
  }
  breed.onchange = compareBreed
  function render() {
    compareBreed()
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
        ${p.widths.length ? '<small>' + hits.map(hit => {
          const size = hit.split(' ')[0]
          return size + ' strap · ' + p.widths[p.sizes.indexOf(size)] + ' mm'
        }).join(' &nbsp; / &nbsp; ') + '</small>' : ''}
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

function nearestWidths(mm) {
  const widths = [...new Set(products.flatMap(p => p.widths))]
  const distance = Math.min(...widths.map(w => Math.abs(w - mm)))
  return widths.filter(w => Math.abs(w - mm) <= distance + 1e-9).sort((a,b) => a - b)
}

if ($('width')) {
  const field = $('strapWidth'), unit = $('strapUnit')
  const factors = {in:25.4, mm:1, cm:10}
  const rounded = n => Number(n.toFixed(4))
  let mm
  function compareWidths() {
    const summary = $('converted'), box = $('widthMatches')
    if (!Number.isFinite(mm) || mm <= 0) {
      summary.textContent = 'Enter a positive width or try one of the examples.'
      box.textContent = 'Compare the widths in the chart below.'
      return
    }
    summary.textContent = rounded(mm) + ' mm · ' + rounded(mm/10) + ' cm · ' + rounded(mm/25.4) + ' in'
    if (mm < 10 || mm > 35) {
      box.textContent = 'The chart covers straps from 15 to 25 mm. Check the unit and measure across the strap.'
      return
    }
    box.innerHTML = nearestWidths(mm).map(w => {
      const delta = rounded(Math.abs(w-mm))
      const note = delta ? delta + ' mm ' + (w > mm ? 'wider' : 'narrower') : 'same width'
      const styles = products.filter(p => p.widths.includes(w)).map(p => {
        const sizes = p.sizes.filter((s,j) => p.widths[j] === w).join(' / ')
        return '<li><a href="' + link(p,'width_result') + '">' + p.name + ' ↗</a> · ' + sizes + '</li>'
      })
      return '<h3>' + w + ' mm</h3><small>' + note + '</small><ul>' + styles.join('') + '</ul>'
    }).join('')
  }
  field.oninput = () => {
    mm = field.valueAsNumber * factors[unit.value]
    compareWidths()
  }
  unit.onchange = () => {
    if (Number.isFinite(mm)) field.value = Number((mm / factors[unit.value]).toFixed(7))
    compareWidths()
  }
  for (const btn of document.querySelectorAll('[data-fraction]')) {
    btn.onclick = () => {
      unit.value = 'in'
      field.value = btn.dataset.fraction
      field.oninput()
    }
  }
  $('printWidth').onclick = () => window.print()
  field.oninput()
}

if ($('tags')) {
  // Draw the silhouette in a 100 by 100 box, then scale both axes to the listing.
  const bone = 'M4 50 C-9 14 13 -21 23 19 H77 C87 -21 109 14 96 50 C109 86 87 121 77 81 H23 C13 121 -9 86 4 50Z'
  const outlines = {
    bone, paw:bone,
    fish:'M0 50 C13 -9 55 -14 77 31 L99 10 Q92 50 99 90 L77 69 C55 114 13 109 0 50 Z',
    cat:'M6 42 L5 7 Q5 0 11 4 L33 19 Q50 15 67 19 L89 4 Q95 0 95 7 L94 42 C118 116 -18 116 6 42Z'
  }
  const shape = $('shape'), finish = $('finish'), nameInput = $('tagName'), phoneInput = $('tagPhone')
  const status = $('copied'), copy = $('copyTag'), manual = $('manual')
  const lines = () => [nameInput.value.trim(),phoneInput.value.trim()]
  let version = 0
  function drawTag() {
    version++
    const [name,phone] = lines()
    const option = shape.selectedOptions[0]
    const {shape:key,w,h} = option.dataset
    const width = 6*w, height = 6*h
    const left = 170 - width/2, top = 110 - height/2
    $('silhouette').setAttribute('transform','translate('+left+' '+top+') scale('+width/100+' '+height/100+')')
    $('outline').setAttribute('d',outlines[key])
    $('outline').setAttribute('fill','url(#'+finish.value+')')
    $('pawMarks').setAttribute('visibility', key === 'paw' ? 'visible' : 'hidden')
    const x = left + width * (key === 'fish' ? .435 : .5)
    const y = top + height * (key === 'cat' ? .56 : .5)
    const available = width * ({bone:.79,paw:.525,fish:.64,cat:.79}[key])
    const example = !name && !phone
    const rows = example ? [nameInput.placeholder, phoneInput.placeholder] : [name, phone]
    let tight = false
    for (const [j,id] of ['tagTop','tagBottom'].entries()) {
      const node = $(id)
      node.textContent = rows[j]
      node.setAttribute('x',x)
      node.setAttribute('y',y + (rows.every(Boolean) ? (j ? 20 : -4) : 6))
      const size = j ? 18 : 22
      node.setAttribute('font-size',size)
      const scale = Math.min(1,available / (node.getComputedTextLength() || 1))
      node.setAttribute('font-size',size*scale)
      if (scale < .72) tight = true
    }
    $('tagArt').setAttribute('aria-label',option.text + ', ' + finish.selectedOptions[0].text + ', ' + rows.join(' '))
    $('tagDimensions').textContent = w+' × '+h+' mm · '+(w/25.4).toFixed(2)+' × '+(h/25.4).toFixed(2)+' in'
    $('crowded').textContent = tight ? 'Text looks small. Compare a larger tag or a shorter name.' : (example ? 'Sample text' : '')
    manual.hidden = true
    manual.value = ''
    copy.disabled = !name || !phone
    status.textContent = copy.disabled ? 'Fill in both lines to copy your text.' : 'Check every digit before copying.'
  }
  for (const field of [nameInput, phoneInput]) field.oninput = drawTag
  for (const select of [shape, finish]) select.onchange = drawTag
  $('resetTag').onclick = () => {
    nameInput.value = phoneInput.value = ''
    drawTag()
    nameInput.focus()
  }
  copy.onclick = async () => {
    const current = version
    const value = lines().join('\n')
    try {
      await navigator.clipboard.writeText(value)
      if (version === current) status.textContent = 'Both lines copied to your clipboard.'
    } catch {
      if (version !== current) return
      manual.value = value
      manual.hidden = false
      manual.select()
      status.textContent = 'Select and copy the two lines below.'
    }
  }
  drawTag()
}
