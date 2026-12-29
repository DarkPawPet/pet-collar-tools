{
  const canvas = $('portrait'), ctx = canvas.getContext('2d')
  const model = $('model'), fit = $('fit'), buy = $('buy')
  const query = new URLSearchParams(location.search)
  const choices = products.filter(p => collarOptions[p.key])
  let item, shade, image, drag
  function paint(){
    if (!image) {
      canvas.width = 800
      canvas.height = 550
      dogPortrait(canvas,coats[0],shade)
    } else {
      const w = canvas.width = 1200
      const h = canvas.height = Math.round(w*Math.max(.65,Math.min(1.28,image.height/image.width)))
      ctx.fillStyle = '#f6f2e9'
      ctx.fillRect(0,0,w,h)
      contain(ctx,image,0,0,w,h)
      ctx.save()
      ctx.translate(w*$('posX').value/100,h*$('posY').value/100)
      ctx.rotate($('angle').value*Math.PI/180)
      const scale = w*$('scale').value/1000
      ctx.scale(scale,scale)
      const strap = new Path2D('M-5 -.94 Q0 .32 5 -.94 L5 .25 Q0 1.61 -5 .25 Z')
      ctx.shadowColor = '#1d10095c'
      ctx.shadowBlur = scale*.18
      ctx.shadowOffsetY = scale*.09
      ctx.fillStyle = shades[shade]
      ctx.fill(strap)
      ctx.shadowColor = 'transparent'
      ctx.clip(strap)
      const light = ctx.createLinearGradient(-5,0,5,0)
      for (const [x,c] of [[0,'#0006'],[.24,'#0001'],[.54,'#fff2'],[.84,'#0001'],[1,'#0006']]) light.addColorStop(x,c)
      ctx.fillStyle = light
      ctx.fillRect(-5,-1,10,2)
      if(item.key==='reflective'){
        ctx.lineWidth=.38
        ctx.strokeStyle='#e3e4e4'
        ctx.stroke(new Path2D('M-5 -.34 Q0 .94 5 -.34'))
      } else {
        ctx.lineWidth=.035
        ctx.setLineDash([.11,.08])
        ctx.strokeStyle='#fff9'
        ctx.stroke(new Path2D('M-5 -.79 Q0 .47 5 -.79 M-5 .09 Q0 1.45 5 .09'))
      }
      ctx.restore()
    }
    canvas.setAttribute('aria-label',(image?'Your photo':'Sample dog')+' with a '+shade+' collar')
  }
  function order(){
    const photo=catalogPhoto(item,shade,fit.value)
    if($('refPhoto').dataset.photo!==photo) {
      $('refPhoto').dataset.photo=photo
      const name=[item.name,shade,item.key==='cowhide'?fit.value:''].filter(Boolean).join(' · ')
      $('refPhoto').innerHTML=thumbnail({name,photo})+'<small>'+item.detail+'<br>'+item.metal+'</small>'
    }
    const etch = new URL('pet-collar-engraving-preview.html',location.href)
    etch.hash = 'style-'+item.key
    etch.searchParams.set('color',shade)
    if(fit.value) etch.searchParams.set('size',fit.value)
    $('etch').href = etch.href
    buy.hidden = true
    buy.removeAttribute('href')
    $('fitNote').textContent = 'Choose a size to view this color in the store.'
    if (!fit.value) return
    const id = collarOptions[item.key][shade]?.[fit.value]
    if(!id) {
      $('fitNote').textContent = 'Combination unavailable. Choose another size.'
      return
    }
    buy.href = link(item,'tryon')+'?variant='+id
    buy.textContent = 'View '+shade+' · '+fit.value+' in store ↗'
    buy.hidden = false
    $('fitNote').textContent = 'Confirm the fit and enter engraving in the store.'
  }
  function color(name){
    shade = name
    for(const button of $('chips').children) button.setAttribute('aria-pressed',button.title===name)
    $('chosen').textContent = 'Color · '+name
    paint()
    order()
  }
  function style(first){
    item = choices.find(p=>p.key===model.value)
    fit.replaceChildren(new Option('Choose a size',''))
    item.sizes.forEach((s,i)=>{
      const range = item.ranges[i]
      fit.add(new Option(s+' · '+range.join('–')+' cm / '+range.map(n=>(n/2.54).toFixed(1)).join('–')+' in',s))
    })
    if(first && item.key===query.get('style') && item.sizes.includes(query.get('size'))) fit.value = query.get('size')
    $('chips').replaceChildren()
    const colors = Object.keys(collarOptions[item.key])
    for(const c of colors){
      const b = document.createElement('button')
      b.title = c
      b.setAttribute('aria-label',c)
      b.style.setProperty('--shade',shades[c])
      b.onclick = ()=>color(c)
      $('chips').append(b)
    }
    const wanted = first ? query.get('color') : shade
    color(colors.includes(wanted)?wanted:colors[0])
  }
  function reset(){
    for(const slider of document.querySelectorAll('#adjust input')) slider.value = slider.defaultValue
    paint()
  }
  for(const p of choices) model.add(new Option(p.name,p.key))
  if(choices.some(p=>p.key===query.get('style'))) model.value = query.get('style')
  model.onchange = ()=>style(false)
  fit.onchange = order
  $('clear').onclick = localPhoto(photo=>{
    image = photo
    $('adjust').hidden = $('clear').hidden = !image
    canvas.style.touchAction = image ? 'none' : 'auto'
    reset()
  })
  $('center').onclick = reset
  $('adjust').oninput = paint
  $('download').onclick = ()=>savePNG(canvas,'DarkPawPet-'+item.key+'-'+shade)
  function place(e){
    const box = canvas.getBoundingClientRect()
    $('posX').value = 100*(e.clientX-box.left)/box.width
    $('posY').value = 100*(e.clientY-box.top)/box.height
    paint()
  }
  canvas.onpointerdown = e=>{
    if(!image || !e.isPrimary) return
    canvas.setPointerCapture(e.pointerId)
    drag = e.pointerId
    place(e)
  }
  canvas.onpointermove = e=>{if(drag===e.pointerId) place(e)}
  canvas.onlostpointercapture = ()=>{drag=null}
  style(true)
}

