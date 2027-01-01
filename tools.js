const products = [
  {"name": "Leather walk set", "detail": "Leather · 5 ft leash", "metal": "Brass plate", "color": "#80452f", "url": "https://darkpawpet.com/products/personalized-genuine-leather-dog-collar-leash-set", "ranges": [[20, 28], [24, 32], [28, 38], [35, 45], [43, 55], [50, 62]], "key": "leather", "widths": [], "sizes": ["XS", "S", "M", "L", "XL", "2XL"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-featured-v3.png?v=1797922157"},
  {"name": "Velvet walk set", "detail": "Padded velvet · 4 ft leash", "metal": "Buckle", "color": "#46645c", "url": "https://darkpawpet.com/products/personalized-velvet-pet-collar-leash-set-custom-engraved-for-cats-small-to-medium-dogs", "ranges": [[20, 30], [30, 40], [35, 50], [40, 60]], "key": "velvet", "widths": [15, 20, 20, 25], "sizes": ["XS", "S", "M", "L"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-f3ede2-featured.png?v=1797821085"},
  {"name": "Vegan leather", "detail": "PU · neoprene lining", "metal": "Steel plate", "color": "#be806c", "url": "https://darkpawpet.com/products/personalized-vegan-leather-pet-collar", "ranges": [[18, 27], [23, 32], [28, 37], [35, 45], [42, 55]], "key": "vegan", "widths": [15, 15, 20, 25, 25], "sizes": ["XS", "S", "M", "L", "XL"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-vegan-leather-pet-collar-featured-v2.png?v=1797921404"},
  {"name": "Plaid & denim", "detail": "Woven fabric · mesh lining", "metal": "Buckle", "color": "#425775", "url": "https://darkpawpet.com/products/personalized-plaid-denim-dog-collar-custom-engraved-quick-release-buckle-with-breathable-padded-mesh", "ranges": [[26, 42], [31, 50], [38, 60]], "key": "plaid", "widths": [15, 20, 20], "sizes": ["S", "M", "L"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-plaid-denim-pet-collar-f3ede2-featured.png?v=1797821092"},
  {"name": "Cowhide collar", "detail": "Brown cowhide · contrast stitching", "metal": "Buckle", "color": "#68341e", "url": "https://darkpawpet.com/products/genuine-leather-dog-collar-quick-release-buckle", "ranges": [[35, 45], [38, 52], [40, 62]], "key": "cowhide", "widths": [15, 20, 25], "sizes": ["S", "M", "L"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-genuine-leather-quick-release-dog-collar-f3ede2-featured.png?v=1797821092"},
  {"name": "Waterproof reflective", "detail": "PVC · single line", "metal": "Reflective strip", "color": "#e38f9f", "url": "https://darkpawpet.com/products/personalized-waterproof-reflective-dog-collar", "ranges": [[15, 23], [24, 33], [30, 43], [38, 58]], "key": "reflective", "widths": [15, 15, 20, 25], "sizes": ["XS", "S", "M", "L"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-pink-beige-background.png?v=1798371759"},
  {"name": "Floral embossed", "detail": "Padded PU · pin buckle", "metal": "Gold-tone plate", "color": "#764435", "url": "https://darkpawpet.com/products/floral-embossed-dog-collar", "key": "floral", "ranges": [[33.5, 43.5], [43, 53], [52, 62]], "widths": [33, 40, 50], "sizes": ["M", "L", "XL"], "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-dog-collar-hero.png?v=1798510945"},
  {"name":"Starry velvet collar","detail":"Velvet · gold star pattern · collar only","metal":"Buckle","color":"#244e41","url":"https://darkpawpet.com/products/personalized-starry-velvet-dog-collar","ranges":[[20,30],[25,40],[28,48],[32,55],[38,60]],"key":"starry","widths":[20,20,25,25,25],"sizes":["XS","S","M","L","XL"],"photo":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-hero.png?v=1798593522"},
  {"name":"Floral walk set","detail":"Floral print · approx. 3.9 ft leash · flower accessory","metal":"Buckle","color":"#93cae7","url":"https://darkpawpet.com/products/personalized-floral-dog-collar-leash-flower-set","ranges":[[19,28],[25,40],[30,50],[39,60]],"key":"floralset","widths":[15,15,20,25],"sizes":["XS","S","M","L"],"photo":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-floral-collar-set-cover.png?v=1798614356"}
]
// Color names match the store options. Illustration tones are approximate.
const shades = {
  Black:'#302c2c',Orange:'#e87232',Lilac:'#b5a0d4','Mint Green':'#82cbb0',
  'Lake Blue':'#207e90','Gray Blue':'#758fa3','Light Blue':'#93cae7',
  Blue:'#3553a2',Purple:'#8851a1',Pink:'#e7a6ad',Green:'#27614f',
  Grey:'#888a89',White:'#fffdf5',Red:'#c43b40',Brown:'#86502e',Bronze:'#bb804e',Beige:'#e6cfad'
}
const $ = id => document.getElementById(id)
const link = p => p.url

function followLegacyLink() {
  const id = location.hash.slice(1)
  if (id === 'engrave' || id === 'compare') {
    location.replace(document.querySelector('nav [data-id="' + id + '"]').href)
  }
}

const liveColors={cowhide:'brown',starry:'green',vegan:'brown',reflective:'pink'}
function liveLink(key,color,size,idea=''){
 if(!Object.hasOwn(liveColors,key))return ''
 const shade=color?color.toLowerCase().replaceAll(' ','-'):liveColors[key]
 return 'https://go.darkpawpet.com/#engrave-'+key+'/'+shade+(/^(XS|S|M|L|XL)$/.test(size)?'/size-'+size:'')+(idea?'/'+idea:'')
}
function matchingSizes(product, cm) {
  return product.ranges.flatMap(([lo, hi], j) => {
    if (!Number.isFinite(cm) || cm < lo - 1e-9 || cm > hi + 1e-9) return []
    return [product.sizes[j] + ' (' + lo + '–' + hi + ' cm)']
  })
}

function thumbnail(product) {
  const label = product.name.replaceAll('&', '&amp;')
  return `<button type="button" class="zoom thumb" aria-haspopup="dialog" aria-label="Enlarge photo of ${label}">
    <img src="${product.photo}&amp;width=240" loading="lazy" alt="${label}" decoding="async">
  </button>`
}

if ($('size')) {
  followLegacyLink()
  window.addEventListener('hashchange', followLegacyLink)
  const input = $('measure'), unit = $('unit'), box = $('matches')
  let cm
  const breed = $('breed')
  const byBreed = $('size').hasAttribute('data-breed-page')
  if (byBreed) {
    const plaid = products.find(p => p.key === 'plaid')
    $('breedPhoto').innerHTML = thumbnail(plaid) + '<span>Size examples for the plaid &amp; denim collar</span>'
    for (const btn of document.querySelectorAll('[data-example]')) {
      btn.onclick = () => {
        breed.selectedIndex = Number(btn.dataset.example) + 1
        compareBreed()
        input.focus({preventScroll:true})
        $('size').scrollIntoView()
      }
    }
  }
  function compareBreed() {
    const result = $('breedResult')
    const plaid = products.find(p => p.key === 'plaid')
    if (byBreed) {
      const ix = plaid.sizes.indexOf(breed.value)
      $('breedHeading').textContent = ix < 0 ? 'Use your measurement' :
        breed.selectedOptions[0].text + ' · ' + breed.value
      $('breedPhoto').hidden = ix < 0
      $('breedAdvice').textContent = ix < 0 ? 'Enter the measured neck size to check all nine charts.' :
        'The ' + breed.value + ' strap adjusts from ' + plaid.ranges[ix].join(' to ') +
        ' cm (' + plaid.ranges[ix].map(x => (x/2.54).toFixed(1)).join('–') + ' in). Check your own dog before choosing.'
      for (const btn of document.querySelectorAll('[data-example]')) {
        btn.closest('tr').toggleAttribute('data-active',Number(btn.dataset.example) + 1 === breed.selectedIndex)
      }
    }
    if (!breed.value) {
      result.textContent = 'These examples apply only to the plaid and denim chart. Always measure first.'
      return
    }
    const index = plaid.sizes.indexOf(breed.value)
    const [lo, hi] = plaid.ranges[index]
    const example = breed.selectedOptions[0].text + ' appears under ' + breed.value + ' (' + lo + '–' + hi + ' cm). '
    const hits = matchingSizes(plaid, cm)
    let note = 'Enter your measurement to check it.'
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
    $('sizeStart').hidden = !!input.value || input.validity.badInput
    $('jump').hidden = !$('sizeStart').hidden
    for (const row of document.querySelectorAll('[data-inches]')) {
      row.toggleAttribute('data-active', Math.abs(cm - Number(row.dataset.inches) * 2.54) < 1e-9)
    }
    if (!(cm > 0 && Number.isFinite(cm))) {
      box.textContent = $('sizeStart').hidden ? 'Enter a positive neck measurement.' : ''
      return
    }
    const lines = []
    for (const p of products) {
      const hits = matchingSizes(p, cm)
      if (hits.length) lines.push(`<div class="match">
        ${thumbnail(p)}<div>
        <a href="${link(p,byBreed ? 'breed' : 'size')}">${p.name} ↗</a>
        <small>${hits.join(' · ')}</small>
        ${p.widths.length ? '<small>' + hits.map(hit => {
          const size = hit.split(' ')[0]
          return size + ' strap · ' + p.widths[p.sizes.indexOf(size)] + ' mm'
        }).join(' &nbsp; / &nbsp; ') + '</small>' : ''}
        ${byBreed ? hits.map(hit => {
          const label = hit.split(' ')[0]
          const [lo, hi] = p.ranges[p.sizes.indexOf(label)]
          return '<small>' + label + ' · tighten ' + +(cm-lo).toFixed(2) + ' cm / loosen ' + +(hi-cm).toFixed(2) + ' cm</small>'
        }).join('') : ''}
        ${hits.map(hit => { const size = hit.split(" ")[0]; return `<a class="preview" href="pet-collar-engraving-preview.html?size=${encodeURIComponent(size)}#style-${p.key}" aria-label="Preview engraving on ${p.name}, size ${size}">Preview engraving (${size}) →</a>` }).join(" ")}
        <div class="tryLinks">${hits.map(hit => {
          const s = hit.split(' ')[0]
          const live=liveLink(p.key,'',s)
          return (live?`<a href="${live}" aria-label="3D preview of ${p.name}, size ${s}">3D try-on · ${s}</a> `:'')+`<a href="dog-collar-try-on.html?style=${p.key}&amp;size=${s}">Try ${s} in color →</a>`
        }).join('')}</div>
        </div>
      </div>`)
    }
    box.innerHTML = '<h3>' + Number(cm.toFixed(3)) + ' cm · ' + Number((cm/2.54).toFixed(3)) + ' in</h3>'
      + (lines.join('') || 'Outside the available 15–62 cm range. Check your units and measure again.')
  }
  function calculate() {
    cm = input.valueAsNumber * (unit.value === 'in' ? 2.54 : 1)
    render()
  }
  $('jump').onclick = () => {
    box.focus({preventScroll:true})
    box.scrollIntoView({block:'start'})
  }
  input.onkeydown = event => {
    if (event.key === 'Enter' && input.value) $('jump').click()
  }
  input.oninput = calculate
  unit.onchange = () => {
    if (Number.isFinite(cm)) input.value = Number((cm / (unit.value === 'in' ? 2.54 : 1)).toFixed(5))
    render()
  }
  $('sample').onclick = () => {
    if (byBreed) breed.selectedIndex = breed.options.length - 1
    unit.value = byBreed ? 'cm' : 'in'
    input.value = byBreed ? 24 : 13.4
    calculate()
  }
  const initial = new URLSearchParams(location.search)
  if (['in','cm'].includes(initial.get('unit'))) unit.value=initial.get('unit')
  const initialMeasure=Number(initial.get('measure'))
  if (Number.isFinite(initialMeasure) && initialMeasure>0 && initialMeasure<=300) input.value=initialMeasure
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
  // Cat variants are one adjustable size. Keep them out of the dog fit calculators.
  for(const [key,name,metal] of [['honeycomb','Honeycomb cat collar','Gold-tone cat plate'],['paw','Reflective cat collar','Silver-tone cat plate']]){
    products.push({...catOptions[key],name,metal,detail:'Breakaway cat collar',sizes:['one'],ranges:[[20,30]],color:'#e995a6'})
  }
  const idea=/^#(idea-v1-\d{1,3})$/.exec(location.hash)?.[1]
  const fromNames=restoreIdea($('pet'))
  const ideaText=fromNames?$('pet').value:null
  const choice = $('styleChoice')
  products.forEach((p,i) => choice.add(new Option(p.name,i)))
  const pickedColor=$('engraveColor'), pickedSize=$('engraveSize')
  function setOptions(carry) {
    const p=products[choice.selectedIndex]
    const colors=Object.keys(p.rows || collarOptions[p.key])
    pickedColor.replaceChildren(...colors.map(c=>new Option(c,c)))
    pickedSize.replaceChildren(new Option('Choose size',''),...p.sizes.map(s=>new Option(s,s)))
    pickedSize.closest('label').hidden=!!p.rows
    if(p.rows) pickedSize.value='one'
    if(carry) {
      const params=new URLSearchParams(location.search)
      if(colors.includes(params.get('color'))) pickedColor.value=params.get('color')
      if(p.sizes.includes(params.get('size'))) pickedSize.value=params.get('size')
    }
    preview()
  }
  function chooseStyle() {
    const match=products.findIndex(p=>location.hash==='#style-'+p.key)
    choice.selectedIndex=match<0 && fromNames ? products.findIndex(p=>p.key==='cowhide') : Math.max(0,match)
    setOptions(match>=0)
  }
  const productPhoto = $('stylePhoto')
  function preview(){
   const p=products[$('styleChoice').selectedIndex]
   const color=pickedColor.value, size=pickedSize.value
   const url = (p.rows ? catPhotos[p.key][color] : catalogPhoto(p,color,size)) + '&width=320'
   if (productPhoto.src !== url) {
     productPhoto.closest('button').hidden = false
     productPhoto.src = url
     productPhoto.alt = p.name
     productPhoto.closest('button').setAttribute('aria-label', 'Enlarge photo of ' + p.name)
     $('styleInfo').textContent = p.detail + ' · ' + p.metal
   }
   $('starryFontNote').hidden = p.key !== 'starry'
   $('order').hidden = false
   const variant=(p.rows || collarOptions[p.key])[color]?.[size]
   if($('studioRow')){
    const carry=fromNames&&ideaText===$('pet').value
    const href=liveLink(p.key,color,size,carry?idea:'')
    $('studioRow').hidden=!href
    if(href){
     $('studioLink').href=href
     $('studioLink').textContent='Try '+color+(size?' · '+size:'')+' in 3D'
     $('studioHint').textContent=carry?'Includes your name idea. Your phone stays here.':'Transfers this style and selection only. Enter your text in the preview.'
    }
   }
   const params=new URLSearchParams({style:p.key,color})
   if(variant) params.set('size',size)
   $('backToPhoto').href=p.rows?'cat-collar-harness-size-calculator.html':'dog-collar-try-on.html?'+params.toString()
   $('backToPhoto').textContent=p.rows?'Check your cat’s fit →':'See this color on a photo →'
   $('engraveFit').textContent=variant?'Neck range · '+p.ranges[p.sizes.indexOf(size)].join('–')+' cm':'Choose a size to open the exact color and size.'
   $('order').textContent = variant ? 'View '+color+(p.rows?'':' · '+size)+' in store ↗' : 'View all '+p.name.toLowerCase()+' options ↗'
   document.querySelector('.plate').classList.toggle('buckle', p.metal === 'Buckle')
   $('order').href=link(p,'engraving')+(variant?'?variant='+variant:'')
   $('place').textContent=p.name+' · '+p.metal
   document.querySelector('.strap').style.setProperty('--strap',shades[color] || p.color)
   document.querySelector('.plate').classList.toggle('brushed',p.key === 'plaid')
   const strip = p.key === 'reflective'
   document.querySelector('.strap').hidden=false
   const plate = document.querySelector('.plate')
   plate.classList.toggle('strip',strip)
   plate.querySelector('svg').setAttribute('viewBox',strip?'0 18 240 42':'0 0 240 78')
   plate.querySelector('svg').setAttribute('aria-label',strip?'Single-line engraving mockup':'Two-line engraving mockup')
   $('topLine').setAttribute('y',strip?45:32)
   let tight=false
   for(const [id,key,base] of [['topLine','pet',strip?18:32],['bottomLine','phone',22]]){
   const node=$(id)
   node.textContent=$('pet').value.trim()||$('phone').value.trim()?$(key).value.trim():$(key).placeholder
   if(strip) {
     const entered = [$('pet'),$('phone')].map(field=>field.value.trim()).filter(Boolean)
     node.textContent = key==='pet' ? (entered.length?entered:[$('pet').placeholder,$('phone').placeholder]).join('  ') : ''
   }
   node.setAttribute('font-size',base)
   const scale=Math.min(1,226/(node.getComputedTextLength()||1))
   node.setAttribute('font-size',base*scale)
   if(scale<.72)tight=true
   }
   const small=engravePhoto(p.key,[$('topLine').textContent,$('bottomLine').textContent],$('place').textContent,document.querySelector('.strap'))
   if(!strip && p.key!=='starry' && p.key!=='floralset')tight=small
   $('hint').textContent=tight?'Text looks crowded. Try a shorter line.':''
  }
  for (const key of ['pet','phone']) $(key).oninput = preview
  pickedColor.onchange = pickedSize.onchange = preview
  choice.onchange = ()=>setOptions(false)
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
      box.innerHTML = '<p>Try a width to see the closest styles.</p><div class="lineup">' + products.filter(p => p.widths.length).map(thumbnail).join('') + '</div>'
      return
    }
    summary.textContent = rounded(mm) + ' mm · ' + rounded(mm/10) + ' cm · ' + rounded(mm/25.4) + ' in'
    if (mm < 10 || mm > 55) {
      box.textContent = 'The chart covers straps from 15 to 50 mm. Check the unit and measure across the strap.'
      return
    }
    box.innerHTML = nearestWidths(mm).map(w => {
      const delta = rounded(Math.abs(w-mm))
      const note = delta ? delta + ' mm ' + (w > mm ? 'wider' : 'narrower') : 'same width'
      const styles = products.filter(p => p.widths.includes(w)).map(p => {
        const sizes = p.sizes.filter((s,j) => p.widths[j] === w).join(' / ')
        return '<li class="match">' + thumbnail(p) + '<div><a href="' + link(p,'width_result') + '">' + p.name + ' ↗</a> · ' + sizes + '</div></li>'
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
    medal:'',round:'M0 50a50 50 0 1 0 100 0a50 50 0 1 0-100 0Z',
    fish:'M0 50 C13 -9 55 -14 77 31 L99 10 Q92 50 99 90 L77 69 C55 114 13 109 0 50 Z',
    cat:'M6 42 L5 7 Q5 0 11 4 L33 19 Q50 15 67 19 L89 4 Q95 0 95 7 L94 42 C118 116 -18 116 6 42Z'
  }
  const shape = $('shape'), finish = $('finish'), nameInput = $('tagName'), phoneInput = $('tagPhone')
  if(restoreIdea(nameInput)) shape.value=shape.querySelector('[data-shape=cat]').value
  const status = $('copied'), copy = $('copyTag'), manual = $('manual')
  const lines = () => [nameInput.value.trim(),phoneInput.value.trim()]
  let version = 0
  const tagBase = $('tagOrder').href
  function updateTagLink() {
    const option = shape.selectedOptions[0].dataset
    const round=option.shape==='round'
    const medal=option.shape==='medal'
    $('messageFields').hidden=$('sideKey').hidden=!medal
    $('classicFields').hidden=round || medal
    $('roundFields').hidden=!round
    if(medal){
      $('tagOrder').href='https://darkpawpet.com/products/personalized-antique-bronze-paw-print-dog-id-tag?variant=68937715122266'
      $('tagOrder').textContent='View double-sided bronze tag ↗'
      return
    }
    if(round) {
      const style=$('roundStyle').value, color=$('roundColor').value
      const product=tagOptions.round
      const id=product.rows[style][color]
      $('tagOrder').href=link({...product,key:'round'},'tag_editor')+'?variant='+id
      $('tagOrder').textContent='View '+color+' · '+style+' ↗'
      if($('designPhoto').dataset.style!==style){
        $('designPhoto').dataset.style=style
        $('designPhoto').innerHTML=thumbnail({photo:roundPhotos[style],name:style+' tag in six colors'})+'<small>Decorative front · all six colors</small>'
      }
      return
    }
    const design = {paw:'Paw Print Bone',bone:'Bone',fish:'Fish',cat:'Cat Head'}[option.shape]
    const metal = finish.value === 'gold' ? 'Gold' : 'Silver'
    const title = metal+' '+design+' - '+option.w+' x '+option.h+' mm'
    const id = tagOptions.designs[title]?.[$('lettering').value]
    $('tagOrder').href = id ? tagBase + '?variant=' + id : tagBase
    $('tagOrder').textContent = id ? 'View '+metal+' '+design+' · '+$('lettering').value+' ↗' : 'View tag options ↗'
  }
  $('lettering').onchange = updateTagLink
  function drawTag() {
    updateTagLink()
    version++
    const [name,phone] = lines()
    const option = shape.selectedOptions[0]
    const {shape:key,w,h} = option.dataset
    const width = 6*w, height = 6*h
    const left = 170 - width/2, top = 110 - height/2
    $('silhouette').setAttribute('transform','translate('+left+' '+top+') scale('+width/100+' '+height/100+')')
    $('outline').setAttribute('d',outlines[key])
    const round=key==='round'
    const medal=key==='medal'
    const surface=medal?'Antique bronze':round?'Silver-tone back':finish.selectedOptions[0].text
    $('outline').setAttribute('fill','url(#'+(round?'silver':finish.value)+')')
    $('pawMarks').setAttribute('visibility', key === 'paw' ? 'visible' : 'hidden')
    const x = left + width * (key === 'fish' ? .435 : .5)
    const y = top + height * (key === 'cat' ? .56 : .5)
    const available = width * ({bone:.79,paw:.525,fish:.64,cat:.79,medal:.8,round:.84}[key])
    const note=medal?$('tagNote').value.trim():''
    const example = !name && !phone && !note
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
    if(medal)rows.push(example?$('tagNote').placeholder:note)
    tight=engravePhoto(round||medal?key:finish.value+key,rows,option.text+', '+surface,$('tagArt'))
    $('tagArt').setAttribute('aria-label',option.text + ', ' + surface + ', ' + rows.join(' '))
    $('tagChoice').textContent = surface + ' · ' + option.text
    $('tagDimensions').textContent = medal?'30 mm diameter · 1.18 in':round?'25 mm diameter · 0.98 in · 8 g':w+' × '+h+' mm · '+(w/25.4).toFixed(2)+' × '+(h/25.4).toFixed(2)+' in'
    $('crowded').textContent = tight ? 'Text looks small. Try shorter text or a larger tag.' : (example ? 'Sample text' : '')
    manual.hidden = true
    manual.value = ''
    copy.textContent=note?'Copy all lines':'Copy both lines'
    copy.disabled = !name || !phone
    status.textContent = copy.disabled ? 'Fill in both lines to copy your text.' : 'Check every digit before copying.'
  }
  for (const field of [nameInput, phoneInput,$('tagNote')]) field.oninput = drawTag
  function tagHash(){
    const preset=location.hash.slice(1)
    if(!['round','medal','bronze','cat','fish','bone','paw'].includes(preset))return
    const key=preset==='bronze'?'medal':preset
    shape.value=shape.querySelector('[data-shape='+key+']').value
    requestAnimationFrame(()=>$('tags').scrollIntoView({block:'start'}))
  }
  tagHash()
  document.querySelector('a[href="#medal"]').addEventListener('click',()=>{if(location.hash==='#medal'){tagHash();drawTag()}})
  window.addEventListener('hashchange',()=>{tagHash();drawTag()})
  for (const select of [shape, finish, $('roundStyle'), $('roundColor')]) select.onchange = drawTag
  $('resetTag').onclick = () => {
    nameInput.value = phoneInput.value = $('tagNote').value = ''
    drawTag()
    nameInput.focus()
  }
  copy.onclick = async () => {
    const current = version
    const parts=lines()
    if(shape.value==='medal' && $('tagNote').value.trim())parts.push($('tagNote').value.trim())
    const value=parts.join('\n')
    try {
      await navigator.clipboard.writeText(value)
      if (version === current) status.textContent = 'Engraving copied to your clipboard.'
    } catch {
      if (version !== current) return
      manual.value = value
      manual.hidden = false
      manual.select()
      status.textContent = 'Select and copy the text below.'
    }
  }
  drawTag()
}

// Zoom only the public catalog photo. No user-entered text is sent to the CDN.
const viewer = $('viewer')
const enlarged = $('largePhoto')
function photoUnavailable(img) {
  if (img === enlarged) {
    enlarged.hidden = true
    $('photoError').hidden = false
    return
  }
  const trigger = img.closest('.zoom')
  if (trigger) trigger.hidden = true
  else if (img.closest('.portraits')) img.hidden = true
}
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) photoUnavailable(event.target)
}, true)
for (const img of document.images) {
  if (img.hasAttribute('src') && img.complete && !img.naturalWidth) photoUnavailable(img)
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('button.zoom')
  if (!trigger) return
  const img = trigger.querySelector('img')
  const src = new URL(img.src)
  src.searchParams.set('width', '1280')
  $('photoCaption').textContent = img.alt
  $('photoError').hidden = true
  enlarged.hidden = false
  enlarged.src = src.href
  viewer.showModal()
})
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close()
})

