const filmDialog = document.getElementById('film-player')
const filmFrame = filmDialog.querySelector('iframe')
const loading = document.createElement('span')
loading.setAttribute('role', 'status')
filmDialog.querySelector('button').before(loading)
const hero = document.querySelector('.hzimg')
const preview = document.createElement('iframe')
let heroVisible = false
const send = (frame, method, value) =>
  frame.contentWindow?.postMessage({method, value}, 'https://player.vimeo.com')
window.addEventListener('message', event => {
  if (event.origin !== 'https://player.vimeo.com') return
  const frame = event.source === filmFrame.contentWindow ? filmFrame : preview
  if (event.source !== frame.contentWindow) return
  let data = event.data
  if (typeof data === 'string') {
    try { data = JSON.parse(data) } catch { return }
  }
  if (data?.event === 'ready') {
    send(frame, 'addEventListener', 'playing')
    send(frame, 'addEventListener', 'error')
    send(frame, frame === preview && (!heroVisible || filmDialog.open) ? 'pause' : 'play')
  }
  if (data?.event === 'playing') {
    if (frame === preview) preview.style.opacity = '1'
    else loading.textContent = ''
  }
  if (data?.event === 'error' && frame === filmFrame) loading.textContent = 'Try opening on Vimeo'
})
if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  preview.title = 'Fragrance du Bois behind the scenes'
  preview.tabIndex = -1
  preview.allow = 'autoplay'
  preview.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:0;pointer-events:none;opacity:0;transition:opacity .3s'
  preview.src = document.querySelector('[data-film]').dataset.film + '&background=1&muted=1&autoplay=1&loop=1&autopause=0&playsinline=1'
  hero.append(preview)
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting
    send(preview, heroVisible && !filmDialog.open ? 'play' : 'pause')
  }).observe(hero)
  new ResizeObserver(([entry]) => {
    const {width,height} = entry.contentRect
    preview.style.width = Math.max(width,height*16/9) + 'px'
    preview.style.height = Math.max(height,width*9/16) + 'px'
  }).observe(hero)
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-film]')
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || !filmDialog.showModal) return
  event.preventDefault()
  filmDialog.querySelector('a').href = link.href
  filmFrame.title = link.getAttribute('aria-label')
  filmDialog.showModal()
  loading.textContent = 'Loading film…'
  send(preview, 'pause')
  filmFrame.src = link.dataset.film + '&autoplay=1&playsinline=1'
})
filmDialog.addEventListener('close', () => {
  filmFrame.removeAttribute('src')
  if (heroVisible) send(preview, 'play')
})
filmDialog.addEventListener('click', event => {
  if (event.target === filmDialog) filmDialog.close()
})
