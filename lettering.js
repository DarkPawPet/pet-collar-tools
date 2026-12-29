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
function drawHardware(style,name,number,compact) {
  const panel=document.getElementById('hardware');
  const photo=document.getElementById('metalPhoto');
  const strap=document.querySelector('#engrave .strap');
  const fallback=()=>{panel.hidden=true;strap.hidden=false};
  if(style==='reflective'){fallback();return compact}
  const metal=['cowhide','velvet'].includes(style)?'polished':style==='plaid'?'brushed':'nameplate';
  // Coordinates are in the original 1024px images. Leave clearances at clips and rivets.
  const [center,mid,width,first,second,dy]={
    polished:[487,524,291,76,45,39],
    brushed:[545,516,304,82,47,43],
    nameplate:[512,535,594,98,65,52]
  }[metal];
  panel.dataset.finish=metal;
  panel.hidden=false;
  strap.hidden=true;
  photo.onerror=fallback;
  if(photo.getAttribute('src')!==metal+'.webp')photo.src=metal+'.webp';
  else if(photo.complete && !photo.naturalWidth)fallback();
  const two=Boolean(name && number);
  let tight=false;
  for(const [id,str,size,offset] of [['etchName',name,first,-dy],['etchNumber',number,second,dy]]){
    const el=document.getElementById(id);
    el.textContent=str;
    el.setAttribute('x',center);
    el.setAttribute('font-size',size);
    const scale=Math.min(1,width/(el.getComputedTextLength()||1));
    const px=scale*size;
    el.setAttribute('font-size',px);
    el.setAttribute('y',mid+(two?offset:0)+px*.33);
    if(scale<.68)tight=true;
  }
  panel.querySelector('svg').setAttribute('aria-label',[name,number].filter(Boolean).join(', '));
  panel.querySelector('svg').removeAttribute('aria-hidden');
  panel.querySelector('svg').setAttribute('role','img');
  return tight;
}
