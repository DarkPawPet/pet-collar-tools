// Immutable v1 catalog order. The shared fragment contains only a public idea index.
function restoreIdea(input) {
  const m=/^#idea-v1-(\d{1,3})$/.exec(location.hash);
  if(!m)return;
  const name='Willow Maple Cedar Clover Fern Aspen Ivy Moss Hazel Sage Juniper Oakley Basil River Meadow Briar Olive Reed Birch Rowan Poppy Dahlia Laurel Pine Flora Blossom Iris Aster Lily Petal Luna Nova Orion Cosmo Comet Astra Moon Star Venus Eclipse Lyra Mars Stella Pluto Sol Aurora Halo Vega Astro Sky Celeste Sunny Rain Dusk Twilight Misty Storm Cloud Dawn Opal Mochi Biscuit Honey Pepper Cocoa Toffee Pumpkin Nori Pickles Waffles Bean Taco Chai Ginger Peach Cookie Peanut Latte Sesame Muffin Truffle Cinnamon Dumpling Mango Pancake Miso Boba Tofu Kiwi Max Bella Lucy Charlie Daisy Molly Jack Sadie Milo Lola Buddy Teddy Toby Ruby Rosie Archie Oscar Sophie Henry Emma Finn Sam Frankie George Louie Grace Ellie Alice Jasper Pearl Velvet Satin Cashmere Goldie Amber Jade Onyx Ivory Crystal Coco Hugo Dolce Bijou Silk Belle Louis Duchess Winston Prince Duke Queenie Dior Gem Sterling Chester Cleo Pip Kit Dot Bo Rue Joy Ace Bea Gus Rex Lex Lou Mae Kai Rio Ash Jax Zig Blu Nox Fox Poe Zen Nell Dex Eve Scout Winnie Pixie Merlin Hobbit Puck Tilly Sprout Wren Button Dobby Cricket Merry Pippa Robin Fable Thimble Pebble Fig Bunny Wisp Stitch Bear Mouse Shining Happy Sunshine Lucky Bubbles Spark Dash Jelly Ziggy Bingo Bonbon Skippy Bounce Doodle Zoom Poco Jolly Smiley Twinkle Wiggles Noodle Sparkle Socks Tango Zippy Baby Juno Pogo Midnight Snow Dove Oreo Marble Sherlock'.split(' ')[Number(m[1])];
  if(!name)return;
  input.value=name;
  history.replaceState(history.state,'',location.pathname+location.search);
  requestAnimationFrame(()=>document.querySelector('#engrave,#tags').scrollIntoView({block:'start'}));
  return true;
}
// [sheet, viewport, center X, center Y, usable width, name size, number size, half spacing]
// Every viewport isolates one photograph. Text stays in this page, outside the image URL.
const sheets = {
  polished:['polished.webp',1024,1024], brushed:['brushed.webp',1024,1024],
  plates:['collar-plates.webp',1254,1254],
  tags:['tag-faces.webp',1774,887],
  extra:['hardware-faces.webp',1536,1024]
}
const faces = {
  cowhide:['polished',[74,264,876,510],487,524,291,76,45,39],
  plaid:['brushed',[45,238,934,545],545,516,304,82,47,43],
  leather:['plates',[0,92,1254,370],626,273,760,111,76,52],
  vegan:['plates',[0,462,1254,363],626,635,682,112,73,52],
  floral:['plates',[0,825,1254,370],626,1001,724,111,74,51],
  velvet:['extra',[1014,575,500,340],1260,738,200,52,32,25],
  honeycomb:['extra',[25,17,500,482],274,283,258,60,39,33],
  paw:['extra',[518,17,500,482],768,282,258,60,39,33],
  round:['extra',[990,3,532,505],1256,295,255,60,38,33],
  medal:['extra',[18,510,1000,500],275,831,150,35,42,29],
  goldpaw:['tags',[40,43,420,365],282,264,217,48,33,24],
  silverpaw:['tags',[40,452,420,365],282,678,217,48,33,24],
  goldbone:['tags',[465,43,420,365],675,264,290,50,36,25],
  silverbone:['tags',[465,452,420,365],675,678,290,50,36,25],
  goldfish:['tags',[893,30,424,395],1060,274,211,47,32,26],
  silverfish:['tags',[893,441,424,395],1060,685,211,47,32,26],
  goldcat:['tags',[1324,25,427,402],1537,278,243,57,38,32],
  silvercat:['tags',[1324,437,427,402],1538,690,243,57,38,32]
}

function engravePhoto(key,rows,caption,fallback) {
  const panel=document.querySelector('.etch-view')
  const svg=panel.querySelector('svg'), photo=svg.querySelector('image')
  const medal=key==='medal'
  function usePhoto(ok){
    panel.hidden=!ok
    fallback.toggleAttribute('hidden',ok || medal)
    const error=document.getElementById('metalError')
    error.hidden=ok || !medal
  }
  panel.dataset.face=key
  const mm=Number(document.querySelector('#shape option:checked')?.dataset.w)
  panel.style.width=key.endsWith('bone') ? (mm===30?'72%':mm===40?'84%':'94%') : ''
  if(!faces[key]){usePhoto(false); return false}
  const [sheet,box,x,y,room,nameSize,numberSize,gap]=faces[key]
  const [src,w,h]=sheets[sheet]
  svg.setAttribute('viewBox',box.join(' '))
  svg.setAttribute('aria-label',[caption,...rows].filter(Boolean).join(', '))
  usePhoto(true)
  if(photo.getAttribute('href')!==src){
    photo.setAttribute('width',w)
    photo.setAttribute('height',h)
    photo.onerror=()=>{photo.removeAttribute('href');usePhoto(false)}
    photo.setAttribute('href',src)
  }
  const texts=svg.querySelectorAll('text')
  let small=false
  function stamp(index,value,cx,cy,width,size) {
    const node=texts[index]
    node.textContent=value
    if(!value)return
    node.setAttribute('x',cx)
    node.setAttribute('font-size',size)
    const scale=Math.min(1,width/Math.max(1,node.getComputedTextLength()))
    node.setAttribute('font-size',size*scale)
    node.setAttribute('y',cy+size*scale*.33)
    if(scale<.69)small=true
  }
  const [name,phone,extra='']=rows
  svg.classList.toggle('silver-face',key.startsWith('silver')||key==='round'||key==='paw')
  if(medal){
    stamp(0,name,x,y,room,nameSize)
    const offset=phone && extra ? gap : 0
    stamp(1,phone,764,748-offset,334,numberSize)
    stamp(2,extra,764,748+offset,313,38)
  } else {
    const shift=name && phone ? gap : 0
    stamp(0,name,x,y-shift,room,nameSize)
    stamp(1,phone,x,y+shift,room,numberSize)
    stamp(2,'')
  }
  return small || (key.endsWith('bone') && mm===30 && rows.some(line=>line.length>12))
}

// Enlarge a local copy of the preview. The catalog zoom stays independent.
const previewPanel=document.querySelector('.etch-view')
const magnify=document.createElement('button')
magnify.type='button'
magnify.className='magnify'
magnify.textContent='Enlarge engraving'
magnify.setAttribute('aria-haspopup','dialog')
previewPanel.after(magnify)
const closeup=document.createElement('dialog')
closeup.id='engraving-detail'
closeup.setAttribute('aria-label','Engraving close-up')
closeup.innerHTML='<form method="dialog"><button autofocus>Close ×</button></form><div class="etch-view"></div>'
document.body.append(closeup)
const detail=closeup.querySelector('.etch-view')
magnify.onclick=()=>{
  const src=previewPanel.querySelector('svg')
  if(previewPanel.dataset.face==='medal'){
    for(const [side,left] of [['Front',25],['Back',515]]){
      const label=document.createElement('strong')
      label.textContent=side
      const copy=src.cloneNode(true)
      copy.setAttribute('viewBox',left+' 510 490 500')
      copy.setAttribute('aria-label',side+' engraving')
      for(const [index,t] of [...copy.querySelectorAll('text')].entries()){
        if((side==='Front')!==(index===0)) t.remove()
      }
      detail.append(label,copy)
    }
  } else {
    detail.append(src.cloneNode(true))
  }
  closeup.showModal()
  closeup.scrollTop=0
  detail.scrollLeft=(detail.scrollWidth-detail.clientWidth)/2
  detail.scrollTop=0
}
closeup.onclick=e=>{if(e.target===closeup)closeup.close()}
closeup.onclose=()=>detail.replaceChildren()
