{
  const unit=$('catUnit'), neck=$('catNeck'), chest=$('catChest')
  const summary=$('catSummary'), box=$('catMatches')
  const colors = new Map()
  const inches=()=>unit.value==='in'
  const toCm=field=>field.valueAsNumber*(inches()?2.54:1)
  const inside=(v,lo,hi)=>v>=lo-1e-9 && v<=hi+1e-9
  const readable=v=>Number(v.toFixed(4))+' cm'
  let n,c

  function card(product,sizes,detail){
    const row=document.createElement('div')
    row.className='hMatch'
    row.dataset.product=product.key
    const info=document.createElement('div')
    info.className='match'
    const photo=document.createElement('div')
    const label=document.createElement('div')
    const title=document.createElement('b'), caption=document.createElement('small')
    title.textContent=product.name
    caption.textContent=detail
    label.append(title,caption)
    info.append(photo,label)
    const select=document.createElement('select')
    select.setAttribute('aria-label',product.name+' color')
    for(const color of Object.keys(product.rows))select.add(new Option(color,color))
    if(colors.has(product.key))select.value=colors.get(product.key)
    const links=document.createElement('div')
    links.className='tryLinks'
    select.onchange=()=>{
      const color=select.value
      colors.set(product.key,color)
      photo.innerHTML=thumbnail({name:product.name+' · '+color,photo:catPhotos[product.key][color]})
      links.replaceChildren()
      for(const size of sizes){
        const id=product.rows[color][size]
        const a=document.createElement('a')
        a.href=link(product,'cat_fit')+'?variant='+id
        a.textContent='View '+color+(size==='one'?'':' · '+size)+' ↗'
        links.append(a)
      }
    }
    select.onchange()
    row.append(info,select,links)
    box.append(row)
  }

  function render(){
    $('jumpCat').hidden=!(neck.value || chest.value)
    box.replaceChildren()
    summary.replaceChildren()
    neck.placeholder=inches()?'e.g. 9.5':'e.g. 24'
    chest.placeholder=inches()?'e.g. 14':'e.g. 36'
    const note=text=>{
      const line=document.createElement('p')
      line.textContent=text
      summary.append(line)
    }
    if(!neck.value && !chest.value && !neck.validity.badInput && !chest.validity.badInput){
      summary.innerHTML='<h3>Neck or chest?</h3><p>A 24 cm neck falls within both collar charts. For the H-style harness, use a separate chest measurement.</p>'
      const list=document.createElement('div')
      list.className='catGallery'
      for(const p of Object.values(catOptions)){
        const tile=document.createElement('div')
        tile.innerHTML=thumbnail(p)
        const caption=document.createElement('small')
        caption.textContent=p.name
        tile.append(caption)
        list.append(tile)
      }
      box.append(list)
      return
    }
    if(neck.validity.badInput || (neck.value && !(n>0))) note('Enter a positive neck measurement.')
    else if(neck.value){
      if(inside(n,20,30)){
        note('Neck '+readable(n)+' · Both collars cover 20–30 cm in one adjustable size.')
        card(catOptions.honeycomb,['one'],'Gold-tone nameplate · wipe-clean strap')
        card(catOptions.paw,['one'],'Silver-tone nameplate · woven strap')
      }else note('Neck '+readable(n)+' · Outside both 20–30 cm collar charts. Recheck the measurement and unit.')
    }
    if(chest.validity.badInput || (chest.value && !(c>0))) note('Enter a positive chest measurement.')
    else if(chest.value){
      const sizes=[]
      if(inside(c,20,32))sizes.push('S')
      if(inside(c,32,53))sizes.push('M')
      if(!sizes.length)note('Chest '+readable(c)+' · Outside the 20–53 cm harness chart.')
      else {
        note('Chest '+readable(c)+' · '+sizes.join(' and ')+' on the harness chart. Check the neck loop separately.')
        if(Math.abs(c-32)<.05)note('At 32 cm the sizes meet. Remeasure in cm if you used rounded inches.')
        card(catOptions.catHarness,sizes,'Chest only · 1.5 m leash included')
      }
    }
  }
  neck.oninput=()=>{n=toCm(neck);render()}
  chest.oninput=()=>{c=toCm(chest);render()}
  unit.onchange=()=>{
    for(const [field,v] of [[neck,n],[chest,c]]){
      if(Number.isFinite(v))field.value=Number((v/(inches()?2.54:1)).toFixed(6))
    }
    render()
  }
  $('catSample').onclick=()=>{
    unit.value='cm'
    neck.value=n=24
    chest.value=c=32
    render()
  }
  $('catReset').onclick=()=>{
    n=c=undefined
    chest.value=neck.value=''
    colors.clear()
    render()
  }
  const initial=new URLSearchParams(location.search)
  if(['in','cm'].includes(initial.get('unit')))unit.value=initial.get('unit')
  for(const [key,field] of [['neck',neck],['chest',chest]]){
    const value=Number(initial.get(key))
    if(Number.isFinite(value)&&value>0&&value*(inches()?2.54:1)<=300)field.value=value
  }
  n=toCm(neck)
  c=toCm(chest)
  render()
  if(['#catChest','#chest'].includes(location.hash))chest.focus()
}

