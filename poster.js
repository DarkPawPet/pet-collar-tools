{
  const flyer = $('flyer'), ctx = flyer.getContext('2d')
  const read = id => $(id).value.trim()
  let photo
  function line(value,y,size,color='#142821'){
    ctx.fillStyle=color
    ctx.textAlign='center'
    ctx.font='bold '+size+'px Arial, sans-serif'
    ctx.fillText(value,750,y,1370)
  }
  function render(){
    ctx.fillStyle='white'
    ctx.fillRect(0,0,1500,2000)
    ctx.fillStyle='#a3251a'
    ctx.fillRect(0,0,1500,280)
    line('LOST '+read('animal').toUpperCase(),211,206,'white')
    if(photo) contain(ctx,photo,48,312,1404,980)
    else {
      ctx.fillStyle='#f3ede2'
      ctx.fillRect(48,312,1404,980)
      line('Choose a recent photo',830,84)
    }
    line(read('name')||'Have you seen me?',1420,115)
    if(read('marks'))line(read('marks'),1510,64)
    line(read('where')||'Last seen near…',1617,85)
    line(read('when')||'Date and time',1702,64)
    ctx.fillStyle='#142821'
    ctx.fillRect(0,1745,1500,255)
    line('PLEASE CALL WITH SIGHTINGS',1828,60,'white')
    line(read('contact')||'Your number',1960,135,'white')
    const ready=!!(photo && read('where') && read('when') && (read('contact').match(/[0-9]/g)||[]).length>=7)
    $('save').disabled=$('print').disabled=!ready
    $('notice').textContent=ready?'Check the number and location before sharing.':'Add a photo, area, date and time, and a phone number with at least seven digits.'
  }
  const remove = localPhoto(img=>{photo=img;render()})
  $('details').oninput=render
  $('details').onsubmit=e=>e.preventDefault()
  $('clear').onclick=()=>{$('details').reset();remove()}
  $('save').onclick=()=>savePNG(flyer,'Lost-'+read('animal'))
  $('print').onclick=()=>window.print()
  render()
}
