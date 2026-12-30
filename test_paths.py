"""Browser checks for size charts, variant links and local-only photo tools."""
import os
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright

root = Path.cwd().as_uri() + '/'
urls = {e.text for e in ElementTree.parse('sitemap.xml').findall('.//{*}loc')}
assert len(urls)==len(list(Path.cwd().glob('*.html')))==12
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = b.new_page(viewport={'width':320,'height':850})
    p.set_default_timeout(4000)
    errors,requests=[],[]
    p.on('pageerror',lambda e:errors.append(e))
    p.route('https://**',lambda r:(requests.append(r.request.url),r.abort())[-1])
    for file in Path.cwd().glob('*.html'):
        p.goto(file.as_uri())
        assert p.get_attribute('link[rel=canonical]','href') in urls
        assert p.locator('nav a').count()==12 and p.locator('nav [aria-current]').count()==1
        assert len(set(p.locator('nav a').evaluate_all('nodes=>nodes.map(a=>a.href)')))==12
        assert p.locator('nav [aria-current]').get_attribute('href')==file.name
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
        for href in p.locator('a[href]').evaluate_all('links=>links.map(a=>a.getAttribute("href"))'):
            url=urlsplit(href)
            if not url.hostname and url.path: assert Path(url.path).is_file(),href
    p.goto(root+'index.html')
    assert p.evaluate('''()=>{
      const cases=[...document.querySelectorAll('[data-inches]')]
      for(const tr of cases){
        const cm=Number(tr.dataset.inches)*2.54
        const keys=['leather','velvet','vegan','plaid','reflective','cowhide','floral','starry','floralset']
        const cells=[...tr.querySelectorAll('td')]
        if(cells.length!==keys.length) throw Error('missing size column')
        keys.forEach((key,i)=>{
          const item=products.find(p=>p.key===key)
          const sizes=matchingSizes(item,cm).map(hit=>hit.split(' ')[0]).join('/')||'—'
          if(cells[i].textContent!==sizes) throw Error(key+' size for '+cm)
        })
      }
      return cases.length
    }''')==9
    p.select_option('#unit','cm')
    for n,expected in [(33.49,0),(33.5,1),(35,2),(62,2),(62.01,0)]:
        p.fill('#measure',str(n))
        assert p.locator('#matches .preview[href$="floral"],#matches .preview[href$="cowhide"]').count()==expected
    p.fill('#measure','23.5')
    assert 'Waterproof' not in p.inner_text('#matches')
    p.fill('#measure','23')
    p.click('a[href*="style=reflective&size=XS"]')
    p.wait_for_selector('#buy')
    assert p.input_value('#fit')=='XS'
    p.select_option('#model','velvet')
    assert p.is_hidden('#buy') and not p.get_attribute('#buy','href')
    assert p.evaluate("""()=>{
      const ids=new Set()
      for(const [key,colors] of Object.entries(collarOptions)){
        $('model').value=key
        $('model').onchange()
        for(const button of $('chips').children){
          button.click()
          for(const opt of Array.from($('fit').options).slice(1)){
            $('fit').value=opt.value
            $('fit').onchange()
            const u=new URL($('buy').href), id=u.searchParams.get('variant')
            if(id!==colors[button.title][opt.value] || u.origin+u.pathname!==products.find(x=>x.key===key).url)throw Error('Wrong variant')
            ids.add(id)
          }
        }
      }
      return ids.size
    }""")==186
    img=p.locator('#portrait').screenshot()
    fixture={'name':'private.png','mimeType':'image/png','buffer':img}
    p.set_input_files('#file',fixture)
    p.wait_for_selector('#adjust')
    before=p.evaluate("$('portrait').toDataURL()")
    p.locator('#portrait').click(position={'x':50,'y':65})
    assert before!=p.evaluate("$('portrait').toDataURL()")
    with p.expect_download() as dl:p.click('#download')
    assert dl.value.path().read_bytes().startswith(b'\x89PNG')
    p.click('#clear')
    assert p.is_hidden('#adjust')
    p.goto(root+'dog-harness-size-calculator.html')
    p.click('#example')
    assert p.locator('.hMatch').count()==4
    assert p.locator('.hMatch').first.locator('a').count()==1
    p.select_option('#units','in')
    assert p.locator('.hMatch').count()==4
    p.select_option('#units','cm')
    p.fill('#neck','')
    assert p.locator('.hMatch').first.locator('a').count()==2
    p.fill('#neck','80')
    assert p.locator('.hMatch').count()==1 and 'Chest only' in p.inner_text('#results')
    assert p.evaluate("""()=>{
      const ids=new Set()
      for(const product of Object.values(harnessOptions)){
        for(const [s,[lo,hi,x,y]] of Object.entries(product.sizes)){
          for(const [c,n] of [[lo,x],[hi,y]]){
            $('chest').value=c
            $('chest').oninput()
            $('neck').value=n||''
            $('neck').oninput()
            const row=Array.from(document.querySelectorAll('.hMatch')).find(el=>el.querySelector('b').textContent===product.name)
            const select=row.querySelector('select')
            for(const [color,options] of Object.entries(product.rows)){
              select.value=color
              select.onchange()
              const u=new URL(row.querySelector('[data-size="'+s+'"]').href)
              const id=u.searchParams.get('variant')
              if(id!==options[s] || u.origin+u.pathname!==product.url)throw Error('Wrong harness')
              ids.add(id)
            }
          }
        }
      }
      return ids.size
    }""")==68
    p.goto(root+'pet-id-tag-engraving.html')
    p.fill('#tagName','PRIVATE')
    assert p.evaluate("""()=>{
      const ids=new Set()
      for(const o of Array.from($('shape').options).filter(opt=>opt.value!=='round'))for(const f of $('finish').options)for(const font of $('lettering').options){
        $('shape').selectedIndex=o.index
        $('finish').value=f.value
        $('lettering').value=font.value
        $('lettering').onchange()
        const u=new URL($('tagOrder').href),id=u.searchParams.get('variant')
        const key=Object.keys(tagOptions.designs).find(k=>tagOptions.designs[k][font.value]===id)
        if(!key.toLowerCase().startsWith(f.value)||!key.endsWith(o.dataset.w+' x '+o.dataset.h+' mm')||u.href.includes('PRIVATE'))throw Error('Tag mismatch')
        ids.add(id)
      }
      return ids.size
    }""")==144
    assert p.evaluate("""()=>{
      $('shape').value='round'
      $('shape').onchange()
      const ids=new Set()
      for(const s of $('roundStyle').options)for(const c of $('roundColor').options){
        $('roundStyle').value=s.value
        $('roundColor').value=c.value
        $('roundColor').onchange()
        const url=new URL($('tagOrder').href)
        const id=url.searchParams.get('variant')
        if(id!==tagOptions.round.rows[s.value][c.value] || url.origin+url.pathname!==tagOptions.round.url || url.href.includes('PRIVATE'))throw Error('Round tag mismatch')
        ids.add(id)
      }
      return ids.size
    }""")==24
    assert p.is_hidden('#classicFields') and '25 mm' in p.inner_text('#tagDimensions')
    assert 'PRIVATE' not in p.evaluate('JSON.stringify(cardData())')
    p.goto(root+'cat-collar-harness-size-calculator.html')
    p.click('#catSample')
    assert p.locator('#catMatches a').count()==4
    p.select_option('#catUnit','in')
    assert p.locator('#catMatches a').count()==4
    p.select_option('#catUnit','cm')
    assert p.evaluate("""()=>{
      const ids=new Set()
      for(const row of document.querySelectorAll('#catMatches .hMatch')){
        const data=catOptions[row.dataset.product]
        const sel=row.querySelector('select')
        for(const color of sel.options){
          sel.value=color.value
          sel.onchange()
          for(const a of row.querySelectorAll('a')){
            const url=new URL(a.href),id=url.searchParams.get('variant')
            if(url.origin+url.pathname!==data.url || !Object.values(data.rows[color.value]).includes(id))throw Error('Cat variant mismatch')
            ids.add(id)
          }
        }
      }
      return ids.size
    }""")==26
    for n,c,count in [(19.99,19.99,0),(20,20,3),(30,53,3),(30.01,53.01,0),(24,31.99,3),(24,32.01,3)]:
        p.fill('#catNeck',str(n))
        p.fill('#catChest',str(c))
        assert p.locator('#catMatches a').count()==count
    p.click('#catReset')
    assert not p.locator('#catMatches a').count()
    p.goto(root+'pet-id-text-generator.html')
    p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{window.copied=s}}})")
    p.fill('#batchNames','Fafa\nPRIVATE <img>\nDomi')
    p.fill('#sharedNumber','202-555-0108')
    assert p.locator('.proof').count()==3 and not p.locator('.proof img').count()
    for fmt,sep in [('pair','\n'),('strip','  '),('sides','\n')]:
        p.select_option('#batchFormat',fmt)
        p.locator('.proof button').nth(1).click()
        assert p.evaluate('window.copied')=='PRIVATE <img>'+sep+'202-555-0108'
        assert not p.locator('a[href*="PRIVATE"],a[href*="0108"]').count()
    p.click('#copyAll')
    assert len(p.evaluate('window.copied').split('\n\n'))==3
    p.click('#batchClear')
    assert p.is_disabled('#copyAll') and not p.locator('.proof').count()
    p.goto(root+'dog-collar-try-on.html?style=velvet&color=Lake%20Blue&size=M')
    original=parse_qs(urlsplit(p.get_attribute('#buy','href')).query)['variant']
    p.click('#etch')
    p.wait_for_selector('#order')
    assert p.input_value('#engraveColor')=='Lake Blue' and p.input_value('#engraveSize')=='M'
    assert parse_qs(urlsplit(p.get_attribute('#order','href')).query)['variant']==original
    p.fill('#pet','PRIVATE')
    p.fill('#phone','202-555-0108')
    assert not p.locator('a[href*="PRIVATE"],a[href*="0108"]').count()
    p.select_option('#styleChoice',label='Cowhide collar')
    assert 'variant=' not in p.get_attribute('#order','href')
    p.select_option('#engraveSize','L')
    p.click('#backToPhoto')
    p.wait_for_selector('#buy')
    assert p.input_value('#fit')=='L' and p.input_value('#model')=='cowhide'
    assert 'PRIVATE' not in p.url and '0108' not in p.url
    p.goto(root+'pet-collar-engraving-preview.html#style-starry')
    assert p.is_visible('#starryFontNote')
    for color, expected in {"Green":"69008676061274","Red":"69008676225114","Pink":"69008676388954","Blue":"69008676552794","Beige":"69008676716634"}.items():
        p.select_option('#engraveColor',color)
        p.select_option('#engraveSize','XL')
        assert parse_qs(urlsplit(p.get_attribute('#order','href')).query)['variant']==[expected]
    p.goto(root+'lost-pet-poster-maker.html')
    assert p.is_disabled('#save')
    p.set_input_files('#file',fixture)
    for k,v in [('where','Oak St'),('when','May 8'),('contact','202-555-0108')]:p.fill('#'+k,v)
    with p.expect_download() as dl:p.click('#save')
    png=dl.value.path().read_bytes()
    assert int.from_bytes(png[16:20],'big')==1500 and int.from_bytes(png[20:24],'big')==2000
    p.emulate_media(media='print')
    assert p.is_visible('#flyer') and not p.is_visible('#details')
    p.emulate_media(media='screen')
    p.click('#clear')
    assert not p.input_value('#contact') and p.is_disabled('#save')
    assert not errors,errors
    assert all(u.startswith('https://cdn.shopify.com/') and 'private' not in u.lower() and '0108' not in u for u in requests)
    b.close()
print('12 pages, 432 selectable variants, boundary checks, local photo and poster exports passed')
