{
  const names=$('batchNames'), phone=$('sharedNumber'), layout=$('batchFormat')
  const list=$('proofs'), all=$('copyAll'), statusLine=$('batchStatus')
  const manual=$('batchManual'), feedback=$('batchFeedback')
  let version=0
  async function copy(value,success) {
    const current=++version
    manual.hidden=true
    feedback.textContent=''
    try {
      await navigator.clipboard.writeText(value)
      if(version===current) feedback.textContent=success
    } catch {
      if(version!==current)return
      manual.value=value
      manual.hidden=false
      manual.select()
      feedback.textContent='Select and copy the text below.'
    }
  }
  function render(){
    version++
    feedback.textContent=manual.value=''
    manual.hidden=true
    $('jumpProofs').hidden=true
    all.disabled=true
    all.onclick=null
    list.replaceChildren()
    const rows=names.value.split(/\r?\n/).map(n=>n.trim()).filter(Boolean)
    const number=phone.value.trim()
    const sides=layout.value==='sides', strip=layout.value==='strip'
    const next=$('batchNext')
    next.innerHTML=strip?'<a href="pet-collar-engraving-preview.html#style-reflective">Check the single-line layout →</a>':
      sides?'<a href="pet-id-tag-engraving.html#bronze">See the double-sided tag →</a>':
      '<a href="pet-id-tag-engraving.html">Compare tag layouts →</a>'
    if(rows.length>12){
      statusLine.textContent='More than 12 names. Split the list into smaller groups so each name gets a proof.'
      return
    }
    if(!rows.length || !number){
      statusLine.textContent='Enter a number and at least one name to see each layout, or try the sample.'
      return
    }
    if(!/\d/.test(number)){
      statusLine.textContent='Check your contact number. It needs to include digits.'
      return
    }
    const duplicate=new Set(rows.map(n=>n.toLowerCase())).size<rows.length
    statusLine.textContent=rows.length+(rows.length===1?' proof.':' proofs.')+(duplicate?' A name appears more than once. Check before copying.':' Check every digit before copying.')
    const lines=[]
    rows.forEach((name,i)=>{
      const card=document.createElement('div')
      card.className='proof'
      const view=document.createElement('div')
      const main=document.createElement('b'), sub=document.createElement('span')
      main.textContent=strip?name+'  '+number:name
      sub.textContent=strip?'':number
      if(sides){
        const front=document.createElement('small'),back=document.createElement('small')
        front.textContent='FRONT'
        back.textContent='BACK'
        view.append(front,main,back,sub)
      }else view.append(main,sub)
      const value=strip?main.textContent:name+'\n'+number
      lines.push(value)
      const button=document.createElement('button')
      button.textContent='Copy'
      button.setAttribute('aria-label','Copy engraving '+(i+1))
      button.onclick=()=>copy(value,'Copied proof '+(i+1)+'.')
      card.append(view,button)
      list.append(card)
    })
    $('jumpProofs').hidden=false
    all.disabled=false
    all.onclick=()=>copy(lines.join('\n\n'),'Copied the full list. Use one entry per item.')
  }
  names.oninput=phone.oninput=layout.onchange=render
  $('batchExample').onclick=()=>{
    names.value='Shining\nFafa\nDomi'
    phone.value='202-555-0146'
    render()
  }
  $('batchClear').onclick=()=>{
    names.value=phone.value=''
    render()
    phone.focus()
  }
  render()
}
