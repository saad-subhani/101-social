const filmDialog = document.getElementById('film-player')
const filmFrame = filmDialog.querySelector('iframe')
const loading = document.createElement('span')
loading.setAttribute('role', 'status')
filmDialog.querySelector('button').before(loading)
const hero = document.querySelector('.hzimg, #influence [data-preview]')
const previews = new Map()
const previewToggle = document.querySelector('.preview-toggle')
let previewsPaused = false
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const send = (frame, method, value) =>
  frame.contentWindow?.postMessage({method, value}, 'https://player.vimeo.com')

function shouldPreview(item) {
  return item.visible && !previewsPaused && !filmDialog.open && !document.hidden && !reducedMotion.matches &&
    !navigator.connection?.saveData && !item.host.closest('[data-covered]')
}

function syncPreview(item) {
  clearTimeout(item.release)
  if (!shouldPreview(item)) {
    if (item.frame) {
      item.frame.style.opacity = '0'
      send(item.frame, 'pause')
      // Keep the poster, but release players left behind during long scrolls.
      item.release = setTimeout(() => {
        item.resize.disconnect()
        item.frame.remove()
        item.frame = null
      }, 12000)
    }
    return
  }
  if (item.frame) {
    send(item.frame, 'play')
    return
  }

  const frame = document.createElement('iframe')
  item.frame = frame
  frame.title = item.title
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  frame.allow = 'autoplay'
  frame.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:0;pointer-events:none;opacity:0;transition:opacity .3s;max-width:none;max-height:none'
  frame.src = item.src + '&background=1&muted=1&autoplay=1&loop=1&autopause=0&playsinline=1'
  item.host.append(frame)
  function fitPreview() {
    const {clientWidth: width, clientHeight: height} = item.host
    const ratio = item.poster?.naturalHeight ? item.poster.naturalWidth / item.poster.naturalHeight : 16/9
    const portrait = ratio < .8 && width > height
    frame.style.width = (portrait ? width : Math.max(width,height*ratio)) + 'px'
    frame.style.height = (portrait ? height : Math.max(height,width/ratio)) + 'px'
  }
  if (item.poster && !item.poster.complete) item.poster.addEventListener('load', fitPreview, {once:true})
  item.resize = new ResizeObserver(fitPreview)
  item.resize.observe(item.host)
}

function syncPreviews() {
  if (previewToggle) previewToggle.hidden = reducedMotion.matches || !!navigator.connection?.saveData
  previews.forEach(syncPreview)
}
if (previewToggle) {
  previewToggle.addEventListener('click', () => {
    previewsPaused = !previewsPaused
    previewToggle.toggleAttribute('data-paused', previewsPaused)
    previewToggle.textContent = previewsPaused ? 'Resume previews' : 'Pause previews'
    syncPreviews()
  })
  syncPreviews()
}
document.addEventListener('visibilitychange', syncPreviews)
reducedMotion.addEventListener('change', syncPreviews)

const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const item = previews.get(entry.target)
    item.visible = entry.target === hero ? entry.isIntersecting : entry.intersectionRatio >= .5
    syncPreview(item)
  }
}, {threshold: [0, .5]})

if (hero) {
  previews.set(hero, {
    host: hero,
    title: hero.dataset.preview || 'Fragrance du Bois behind the scenes',
    src: document.querySelector('[data-film]').dataset.film,
    poster: hero.dataset.preview ? hero.parentElement.querySelector('img') : null,
  })
  visibility.observe(hero)
}
document.querySelectorAll('#influence .projects a[data-film], #h3 .showcase .screen[data-film], [data-preview-src]').forEach(host => {
  previews.set(host, {
    host,
    title: host.getAttribute('aria-label') || 'Film preview',
    src: host.dataset.previewSrc || host.dataset.film,
    poster: host.querySelector('img'),
  })
  visibility.observe(host)
  const panel = host.closest('.work-scene,.sheet,.case-cover')
  if (panel) new MutationObserver(() => syncPreview(previews.get(host))).observe(panel, {
    attributes: true, attributeFilter: ['data-covered']
  })
})

window.addEventListener('message', event => {
  if (event.origin !== 'https://player.vimeo.com' || !event.source) return
  const item = Array.from(previews.values()).find(p => p.frame?.contentWindow === event.source)
  const frame = item?.frame || filmFrame
  if (event.source !== frame.contentWindow) return
  let data = event.data
  if (typeof data === 'string') {
    try { data = JSON.parse(data) } catch { return }
  }
  if (data?.event === 'ready') {
    send(frame, 'addEventListener', 'playing')
    send(frame, 'addEventListener', 'error')
    if (item) {
      send(frame, 'addEventListener', 'pause')
      send(frame, 'addEventListener', 'bufferstart')
      syncPreview(item)
    } else send(frame, 'play')
  }
  if (data?.event === 'playing') {
    if (!item) loading.textContent = ''
    else if (shouldPreview(item)) frame.style.opacity = '1'
    else syncPreview(item)
  }
  if (item && ['error', 'pause', 'bufferstart'].includes(data?.event)) frame.style.opacity = '0'
  if (!item && data?.event === 'error') loading.textContent = 'Try opening on Vimeo'
})
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-film]')
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || !filmDialog.showModal) return
  event.preventDefault()
  filmDialog.querySelector('a').href = link.href
  filmFrame.title = link.getAttribute('aria-label') || 'Campaign film'
  const poster = link.querySelector('img') || link.closest('.case-cover')?.querySelector('img')
  filmDialog.classList.toggle('portrait-film', !!poster && poster.naturalHeight > poster.naturalWidth)
  const title = filmDialog.querySelector('.player-title')
  if (title) title.textContent = filmFrame.title.replace(/^(Play film — |Watch |Play )/, '')
  filmDialog.showModal()
  loading.textContent = 'Loading film…'
  syncPreviews()
  filmFrame.src = link.dataset.film + '&autoplay=1&playsinline=1'
})
filmDialog.addEventListener('close', () => {
  filmFrame.removeAttribute('src')
  syncPreviews()
})
filmDialog.addEventListener('click', event => {
  if (event.target === filmDialog) filmDialog.close()
})
