{
  const units = $('units'), chest = $('chest'), neck = $('neck')
  const box = $('results'), styles = Object.values(harnessOptions)
  const cm = field => field.valueAsNumber * (units.value==='in'?2.54:1)
  const within = (n,l,h) => n>=l-1e-9 && n<=h+1e-9
  let c, n
  const colors=new Map()
  function render(){
    chest.placeholder = units.value==='in'?'e.g. 20':'e.g. 50'
    neck.placeholder = units.value==='in'?'e.g. 13':'e.g. 34'
    box.replaceChildren()
    if(chest.validity.badInput || neck.validity.badInput || (chest.value && !(c>0)) || (neck.value && !(n>0))){
      box.textContent = 'Use positive measurements for chest and neck.'
      return
    }
    if(!chest.value){
      box.innerHTML = '<h3>Start with chest girth</h3><p>Enter a measurement to compare these four styles.</p><div class="lineup">'+styles.map(thumbnail).join('')+'</div>'
      return
    }
    const heading = document.createElement('h3')
    heading.textContent = 'Chest '+ +c.toFixed(3)+' cm'+(neck.value?' · Neck '+ +n.toFixed(3)+' cm':'')
    box.append(heading)
    let count=0
    for (const p of styles){
      const hits = Object.entries(p.sizes).filter(([, [a,b,x,y]])=>within(c,a,b) && (!neck.value || !x || within(n,x,y)))
      if(!hits.length) continue
      count++
      const el=document.createElement('div')
      el.className='hMatch'
      const both = neck.value && hits[0][1].length===4
      const status = both?'Chest and neck match':p.key==='vest'?'Chest only · no neck chart':'Chest only · check neck'
      el.innerHTML = '<div class="match">'+thumbnail(p)+'<div><b>'+p.name+'</b><small>'+status+'</small></div></div>'
      const select=document.createElement('select')
      select.setAttribute('aria-label',p.name+' color')
      for(const color of Object.keys(p.rows)) select.add(new Option(color,color))
      if(colors.has(p.key))select.value=colors.get(p.key)
      el.append(select)
      for (const [size,[a,b,x,y]] of hits) {
        const line=document.createElement('small')
        line.textContent=size+' · chest '+a+'–'+b+(x?' / neck '+x+'–'+y:'')+' cm'
        const aTag=document.createElement('a')
        aTag.dataset.size=size
        el.append(line,aTag)
      }
      select.onchange = ()=>{
        colors.set(p.key,select.value)
        for (const a of el.querySelectorAll('a')){
          const size=a.dataset.size
          a.href=link(p,'harness')+'?variant='+p.rows[select.value][size]
          a.textContent='View '+select.value+' · '+size+' ↗'
        }
      }
      select.onchange()
      box.append(el)
    }
    if(!count)box.append('No matching chart. Check the unit and remeasure both areas.')
  }
  chest.oninput=()=>{c=cm(chest);render()}
  neck.oninput=()=>{n=cm(neck);render()}
  units.onchange=()=>{
    for (const [field,value] of [[chest,c],[neck,n]]) {
      if(Number.isFinite(value))field.value=+(value/(units.value==='in'?2.54:1)).toFixed(6)
    }
    render()
  }
  $('example').onclick=()=>{
    units.value='cm'
    chest.value=c=50
    neck.value=n=34
    render()
  }
  $('reset').onclick=()=>{
    chest.value=neck.value=''
    c=n=undefined
    colors.clear()
    if($('prefillNote'))$('prefillNote').hidden=true
    render()
  }
  // Read a measurement handoff from the breed guide before network.js
  // removes these parameters from the address bar. Use the same cm limit.
  const initial=new URLSearchParams(location.search)
  if(['in','cm'].includes(initial.get('unit')))units.value=initial.get('unit')
  for(const [key,field] of [['chest',chest],['neck',neck]]){
    const value=Number(initial.get(key)), converted=value*(units.value==='in'?2.54:1)
    if(Number.isFinite(value)&&value>0&&converted<=300)field.value=value
  }
  c=cm(chest);n=cm(neck)
  if($('prefillNote'))$('prefillNote').hidden=!(chest.value||neck.value)
  render()
}

