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
  // Append a strip below the original artwork so tearing off the last
  // number still leaves a complete poster. Never put the location on a tab.
  const posterHeight = 2000, stripHeight = 460
  function drawTabs(title, number){
    const width = flyer.width / 8
    ctx.save()
    ctx.translate(0,posterHeight)
    ctx.setLineDash([12,10])
    ctx.lineWidth=3
    ctx.strokeStyle='#63716b'
    ctx.beginPath()
    for(let i=1;i<8;i++){
      ctx.moveTo(i*width,0)
      ctx.lineTo(i*width,stripHeight)
    }
    ctx.stroke()
    ctx.fillStyle='#142821'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    for(let i=0;i<8;i++){
      ctx.save()
      ctx.translate((i+0.5)*width,stripHeight/2)
      ctx.rotate(-Math.PI/2)
      ctx.font='bold 40px Arial, sans-serif'
      ctx.fillText(title,0,-36)
      ctx.font='bold 56px Arial, sans-serif'
      ctx.fillText(number,0,28,stripHeight-40)
      ctx.restore()
    }
    ctx.restore()
  }
  function render(){
    const tabs=$('tabs').checked
    const height=posterHeight+(tabs?stripHeight:0)
    if(flyer.height!==height) flyer.height=height
    const title='LOST '+read('animal').toUpperCase()
    const number=read('contact')||'Your number'
    ctx.fillStyle='white'
    ctx.fillRect(0,0,flyer.width,flyer.height)
    ctx.fillStyle='#a3251a'
    ctx.fillRect(0,0,1500,280)
    line(title,211,206,'white')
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
    line(number,1960,135,'white')
    if(tabs) drawTabs(title,number)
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
