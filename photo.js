// Decode raster images locally. Discard stale selections and release object URLs.
function localPhoto(change) {
  const field = $('file'), status = $('photoStatus'), hint = status.textContent
  let version = 0
  $('upload').onclick = () => field.click()
  field.onchange = async () => {
    const file = field.files[0]
    if (!file) return
    field.value = ''
    const token = ++version
    change(null)
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 20*1024*1024) {
      status.textContent = 'Choose a JPG, PNG or WebP up to 20 MB.'
      return
    }
    const src = URL.createObjectURL(file)
    status.textContent = 'Opening photo…'
    try {
      const img = new Image()
      img.src = src
      await img.decode()
      if (token !== version) return
      const ratio = Math.min(1,2000/Math.max(img.naturalWidth,img.naturalHeight))
      const copy = document.createElement('canvas')
      copy.width = Math.max(1,Math.round(img.naturalWidth*ratio))
      copy.height = Math.max(1,Math.round(img.naturalHeight*ratio))
      copy.getContext('2d').drawImage(img,0,0,copy.width,copy.height)
      change(copy)
      status.textContent = 'Photo opened on this device only.'
    } catch {
      if (token===version) status.textContent = 'Could not read this photo. Try a different JPG or PNG.'
    } finally { URL.revokeObjectURL(src) }
  }
  return () => {
    version++
    field.value = ''
    status.textContent = hint
    change(null)
  }
}
function savePNG(canvas,name) {
  const a = document.createElement('a')
  a.download = name+'.png'
  a.href = canvas.toDataURL('image/png')
  a.click()
}
function contain(ctx,img,x,y,w,h) {
  const scale = Math.min(w/img.width,h/img.height)
  const width = img.width*scale, height = img.height*scale
  ctx.drawImage(img,x+(w-width)/2,y+(h-height)/2,width,height)
}
