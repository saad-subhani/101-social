(() => {
  const wrap = document.querySelector('#h3 .hwrap')
  const track = wrap.querySelector('.htrack')
  const progress = document.querySelector('#h3 .pbar')
  const desktop = matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)')
  const native = CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: contain')
  let start, distance, maxScroll, frame

  function paint() {
    frame = 0
    const y = window.scrollY
    if (progress) progress.style.transform = 'scaleX(' + y / maxScroll + ')'
    if (desktop.matches) {
      const x = Math.max(0, Math.min(distance, y - start))
      track.style.transform = 'translate3d(' + -x + 'px,0,0)'
    }
  }
  function measure() {
    distance = desktop.matches ? Math.max(0, track.scrollWidth - wrap.clientWidth) : 0
    wrap.style.height = desktop.matches ? distance + window.innerHeight - 80 + 'px' : 'auto'
    track.style.setProperty('--travel', -distance + 'px')
    if (native) return
    start = wrap.getBoundingClientRect().top + window.scrollY - 80
    maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight)
    paint()
  }
  if (!native) window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(paint)
  }, {passive:true})
  desktop.addEventListener('change', measure)
  window.addEventListener('resize', measure)
  document.fonts.ready.then(measure)
  new ResizeObserver(measure).observe(track)
  measure()
})()
