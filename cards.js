const coats = [
  ['Golden','#df9c4d',['Lake Blue','Green','Red']],
  ['Black','#34343c',['Light Blue','Pink','Bronze']],
  ['White','#fffaf1',['Blue','Green','Red']],
  ['Chocolate','#704433',['Pink','Lake Blue','White']],
  ['Cream','#f5dcb2',['Green','Purple','Brown']],
  ['Grey','#98989c',['Red','Purple','Gray Blue']],
  ['Red','#b85b32',['Blue','White','Grey']],
  ['Black & white','#fcf7eb',['Red','Lake Blue','Purple']]
]
const reasons = {
  'Lake Blue':'A deep blue-green line draws the eye to the neck.',
  'Light Blue':'This pale blue stands out against dark fur even from a distance.',
  'Gray Blue':'The muted blue picks up the cool tones in grey fur.',
  Blue:'The deep blue edge gives the coat a crisp outline.',
  Purple:'A plum shade adds color without the brightness of red.',
  Pink:'Soft pink makes a light, warm band against darker fur.',
  Green:'Deep green gives pale or warm fur a darker outline.',
  Grey:'A cool grey softens the warmth of red fur.',
  White:'A bright, clean band sets off warm fur.',
  Red:'A bright red band draws attention to the collar in photos.',
  Brown:'Chestnut adds warmth and a deeper edge to cream fur.',
  Bronze:'A honey-colored band catches the eye against black fur.'
}
function dogPortrait(canvas, coat, collar) {
  const g=canvas.getContext('2d')
  g.clearRect(0,0,800,550)
  const fur=coat[1], ink='#29232a', spot=coat[0]==='Black & white'
  const paint=(color,path,stroke=null,width=3)=>{
    g.fillStyle=color
    g.fill(path)
    if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(path)}
  }
  const path=(color,d,...args)=>paint(color,new Path2D(d),...args)
  function oval(color,x,y,w,h,angle=0){
    const p=new Path2D()
    p.ellipse(x,y,w,h,angle,0,Math.PI*2)
    paint(color,p)
  }
  oval('#d5e1d1',400,513,258,21)
  oval('#faf5e8',400,261,235,235)
  const shine='M0 -22 Q2 -2 16 0 Q2 2 0 22 Q-2 2 -16 0 Q-2 -2 0 -22Z'
  for (const [x,y,k] of [[137,138,1],[178,92,.52],[666,292,.8],[627,345,.5]]) {
    g.save();g.translate(x,y);g.scale(k,k);path('#b6833f',shine);g.restore()
  }
  const edge='#492e292e'
  path(fur,'M290 300 Q288 402 228 451 Q175 525 400 520 Q625 525 572 451 Q512 402 510 300Z',edge)
  path(spot?'#36353e':'#ffffff42','M299 378 Q400 450 494 378 L436 490 L428 462 L396 511 L378 463 L356 479Z')
  const head=new Path2D('M400 57 C214 48 271 225 238 276 C198 365 304 405 400 401 C496 405 602 365 562 276 C529 225 586 48 400 57Z')
  paint(fur,head,edge)
  g.save();g.clip(head)
  if(spot) oval('#38373d',305,145,104,139,.25)
  path('#ffffff22','M248 157 Q420 2 548 161 L520 5 H257Z')
  path('#37231412','M217 294 Q413 453 585 284 V430 H217Z')
  g.restore()
  for(const side of [1,-1]){
    g.save();g.translate(400,0);g.scale(side,1)
    const ear='M104 94 Q153 63 188 119 Q259 219 206 280 Q166 317 156 247 Q150 144 104 94Z'
    path(spot?'#37363b':fur,ear,edge)
    path('#391c213e',ear)
    path('#2c18151b','M148 113 Q177 220 219 239 Q179 306 165 221Z')
    oval('#100e17',73,225,16,20)
    oval('#fff',69,219,5,5)
    oval('#fff5dd91',75,181,21,7,.17)
    oval('#eb8b7c78',103,275,24,11)
    g.restore()
  }
  oval('#411f29',400,330,41,35)
  path('#e98984','M372 341 Q396 332 428 341 V362 C426 402 373 402 372 362Z')
  oval('#fff0d6',366,307,53,41)
  oval('#fff0d6',434,307,53,41)
  path(ink,'M365 285 C364 265 436 265 435 285 Q400 342 365 285Z')
  oval('#ffffff88',392,281,12,4)
  for(const x of [353,447]) for(const dx of [-8,8]) oval('#60402c77',x+dx,314+dx/3,3,3)
  const strap='M268 367 Q400 424 532 367 L542 418 Q400 481 258 418Z'
  path(shades[collar],strap,'#38271344',3)
  g.setLineDash([7,6]);g.strokeStyle='#fff8e9b0';g.lineWidth=2
  g.stroke(new Path2D('M272 378 Q400 433 528 378 M268 411 Q400 469 532 411'));g.setLineDash([])
  const gold=g.createLinearGradient(355,406,438,476)
  gold.addColorStop(0,'#ab6b20');gold.addColorStop(.42,'#ffedac');gold.addColorStop(1,'#c18a30')
  oval('#522e2252',400,461,37,37)
  oval(gold,400,455,36,36)
  oval('#976230',400,461,12,9)
  for(const [x,y] of [[384,451],[394,444],[406,444],[416,451]])oval('#976230',x,y,4,5)
}
let coat=coats[0], pick=0
if($('colors')){
  function makeButton(group,label,hex,i,select) {
    const b=document.createElement('button')
    b.type='button'
    b.innerHTML='<i aria-hidden="true"></i><span></span>'
    b.lastChild.textContent=label
    b.firstChild.style.background=hex
    b.onclick=()=>select(i)
    $(group).append(b)
  }
  function swatch(i) {
    pick=i
    const color=coat[2][i]
    const p=products.find(p=>p.key===(['Green','Red','Grey','Brown'].includes(color)?'vegan':'velvet'))
    dogPortrait($('pup'),coat,color)
    $('pup').setAttribute('aria-label',coat[0]+' dog wearing a '+color+' collar')
    $('pairName').textContent=color+' on '+coat[0].toLowerCase()+' fur'
    $('pairReason').textContent=reasons[color]
    $('colorProduct').innerHTML=thumbnail({...p,photo:catalogPhoto(p,color),name:p.name+' · '+color})+'<div><a href="'+link(p,'color_'+color.toLowerCase().replace(' ','_'))+'">View '+p.name.toLowerCase()+' ↗</a><small>Choose '+color+' on the product page.</small></div>'
    $('tryShade').href='dog-collar-try-on.html?style='+p.key+'&color='+encodeURIComponent(color)
    $('tryShade').textContent='Try '+color+' on your photo →'
    Array.from($('swatches').children).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
  }
  function changeCoat(i) {
    coat=coats[i]
    Array.from($('coats').children).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
    $('swatches').replaceChildren()
    coat[2].forEach((label,j)=>makeButton('swatches',label,shades[label],j,swatch))
    swatch(0)
  }
  coats.forEach(([name,hex],i)=>makeButton('coats',name,i===7?'linear-gradient(120deg,#35343c 50%,white 50%)':hex,i,changeCoat))
  changeCoat(0)
}

// Build each card exclusively from published labels and measured values.
// Never read engraving fields, arbitrary query strings or SVG text for export.
function cardData() {
  if ($('colors')) return [$('pairName').textContent,coat[2].map((c,i)=>[c,i===pick?'My pick':'Alternative'])]
  if ($('size')) {
    const matches=Array.from(document.querySelectorAll('#matches .match'),m=>
      [m.querySelector('a').textContent.replace(' ↗',''),m.querySelector('small').textContent.replace(/ \([^)]+\)/g,'')])
    return matches.length ? [$('matches').querySelector('h3').textContent,matches] : null
  }
  if ($('width')) {
    const rows=Array.from(document.querySelectorAll('#widthMatches h3'),h=>
      [h.textContent,h.nextElementSibling.textContent])
    return rows.length ? [$('converted').textContent,rows] : null
  }
  if ($('tags') && $('shape').value==='medal') return ['Bronze paw ID tag',[
    ['Front','Name ribbon'],['Back','Phone and optional message'],['Diameter','30 mm']]]
  if ($('tags') && $('shape').value==='round') return ['Round ID tag',[
    ['Front',$('roundStyle').value],['Color',$('roundColor').value],['Back','Silver tone · 25 mm']]]
  if ($('tags')) return ['Pet ID tag',[
    ['Finish',$('finish').selectedOptions[0].text],['Shape',$('shape').selectedOptions[0].text],
    ['Size',$('tagDimensions').textContent]]]
  if ($('engrave')) {
    const p=products[$('styleChoice').selectedIndex]
    return [p.name,[['Style',p.detail],['Engraving',p.metal]]]
  }
  if ($('compare')) return ['Collar styles',Array.from(document.querySelectorAll('#styles .item:not([hidden])'),el=>
    [el.querySelector('b').textContent,el.querySelector('span').textContent])]
}
function makeCard([title,rows]) {
  const card=document.createElement('canvas')
  card.width=1000
  card.height=1500
  const ctx=card.getContext('2d'), green='#183e35'
  const text=(s,y,size,x=78,align='left',max=844,ink=green,face='Arial')=>{
    ctx.font=size+'px '+face
    ctx.textAlign=align
    ctx.fillStyle=ink
    ctx.fillText(s,x,y,max)
  }
  ctx.fillStyle='#faf8f2'
  ctx.fillRect(0,0,1000,1500)
  ctx.fillStyle='#e8eee3'
  ctx.fillRect(0,0,1000,380)
  text('DarkPawPet',109,52,78,'left',800,green,'Georgia')
  text(document.querySelector('h1').textContent.toUpperCase(),215,31,78,'left',840,'#96502c')
  text(title,310,69,78,'left',840,green,'Georgia')
  let y=408
  if($('colors')){
    ctx.drawImage($('pup'),200,380,600,412.5)
    y=800
  }
  rows.forEach(([name,value])=>{
    const h=$('colors')?124:Math.min(255,Math.floor(800/rows.length))
    ctx.fillStyle='#e2e3d8'
    ctx.fillRect(78,y+h-1,844,2)
    if($('colors')){
      ctx.fillStyle=shades[name]
      ctx.beginPath();ctx.arc(118,y+62,34,0,Math.PI*2);ctx.fill()
      ctx.strokeStyle='#b5bcad';ctx.stroke()
    }
    text(name,y+h/2+14,42,$('colors')?176:78,'left',$('colors')?385:410)
    text(value,y+h/2+14,39,922,'right',408,'#94502d')
    y+=h
  })
  text($('size')?'Check the size chart for each collar before ordering.':
    $('width')?'Compare strap widths separately from neck sizes.':
    $('colors')?'Illustrated shades may differ from product photos.':
    'Check the product page for the final details.',1300,31)
  ctx.fillStyle=green;ctx.fillRect(0,1360,1000,140)
  text('Find your collar at darkpawpet.com',1445,42,500,'center',870,'white','Georgia')
  return card
}
if ($("shareBar")) {
const bar=$('shareBar'), share=$('shareCard'), statusLine=$('shareStatus')
const canonical=document.querySelector('link[rel="canonical"]').href
const canShare=typeof navigator.share==='function'
const privateText=$('engrave')||$('tags')
$('privacy').textContent=privateText ? 'Style details only. Your engraving stays private.' :
  'Save a result card or share the tool. Links exclude your inputs.'
if (!canShare) share.textContent='Copy tool link'
function updateBar(){
  bar.hidden=!cardData()
  $('shareUrl').hidden=true
  statusLine.textContent=''
}
document.addEventListener('input',updateBar)
document.addEventListener('change',updateBar)
document.addEventListener('click',e=>{
  if(!bar.contains(e.target)) updateBar()
})
updateBar()
$('saveCard').onclick=()=>{
  const data=cardData()
  if (!data) return
  const a=document.createElement('a')
  a.download='DarkPawPet-'+document.querySelector('nav [aria-current]').dataset.id+'.png'
  a.href=makeCard(data).toDataURL('image/png')
  a.click()
}
share.onclick=async()=>{
  const data=cardData()
  if (!data) return
  const payload={url:canonical,title:document.title}
  if (canShare) {
    try {
      if (navigator.canShare && typeof File==='function') {
        const blob=await new Promise(done=>makeCard(data).toBlob(done,'image/png'))
        if(blob){
          const files=[new File([blob],'DarkPawPet.png',{type:'image/png'})]
          if(navigator.canShare({...payload,files}))payload.files=files
        }
      }
      await navigator.share(payload)
      return
    }catch(err){if(err.name==='AbortError')return}
  }
  try{
    await navigator.clipboard.writeText(canonical)
    statusLine.textContent='Tool link copied. Use Save image for the results.'
  }catch{
    $('shareUrl').hidden=false
    $('shareUrl').value=canonical
    $('shareUrl').select()
    statusLine.textContent='Copy this tool link.'
  }
}
}

