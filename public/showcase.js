(() => {
  const brands = document.querySelector('#h3 .brands')
  const track = brands.querySelector('.brand-track')
  const copy = track.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  track.append(copy)
  track.classList.add('moving')
  const toggle = brands.querySelector('.brand-toggle')
  toggle.onclick = () => {
    const paused = brands.classList.toggle('paused')
    toggle.textContent = paused ? '▶' : 'Ⅱ'
    toggle.setAttribute('aria-label', paused ? 'Play logo slider' : 'Pause logo slider')
  }
  const gallery = document.querySelector('#h3 .showcase')
  const dialog = document.querySelector('#film-player')
  let visible = false
  let active
  function updateFilm() {
    const screen = gallery.querySelector('.feature:not([hidden]) .screen')
    if (active && (!visible || dialog.open || active.parentNode !== screen)) {
      active.remove()
      active = null
    }
    if (active || !visible || dialog.open) return
    const frame = document.createElement('iframe')
    frame.allow = 'autoplay; fullscreen; picture-in-picture'
    frame.title = screen.closest('article').querySelector('h3').textContent
    const autoplay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1
    frame.src = screen.dataset.player + '&muted=1&loop=1&playsinline=1&autoplay=' + autoplay
    screen.append(frame)
    active = frame
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updateFilm()
  }).observe(gallery.querySelector('[aria-live]'))
  new MutationObserver(updateFilm).observe(dialog, {attributeFilter:['open']})
  for (const section of [gallery, document.querySelector('#h3 .voices')]) {
    const slides = section.querySelector('[aria-live]').children
    let index = 0
    section.querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        slides[index].hidden = true
        index = (index + (i ? 1 : -1) + slides.length) % slides.length
        slides[index].hidden = false
        if (section === gallery) updateFilm()
      }
    })
  }
})()
