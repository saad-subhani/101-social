(() => {
  const brands = document.querySelector('#h3 .brands')
  const track = brands.querySelector('.brand-track')
  const copy = track.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  track.append(copy)
  track.classList.add('moving')
  new IntersectionObserver(([entry]) => {
    track.style.animationPlayState = entry.isIntersecting ? '' : 'paused'
  }).observe(brands)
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
  const films = gallery.querySelectorAll('.feature')
  let index = 0
  gallery.querySelectorAll('button').forEach((button, i) => {
    button.onclick = () => {
      films[index].hidden = true
      index = (index + (i ? 1 : -1) + films.length) % films.length
      films[index].hidden = false
      updateFilm()
    }
  })

  const voices = document.querySelector('#h3 .voices')
  const backdrop = voices.querySelector('.backstage')
  const quotes = voices.querySelectorAll('figure')
  const pause = voices.querySelector('.voice-play')
  const reels = ['853154073?h=444d89165e', '1065903155?h=d7cf6c1874']
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches
  let inView = false
  let current = 0
  let quoteTimer, filmTimer

  function showQuote(next) {
    current = (next + quotes.length) % quotes.length
    quotes.forEach((quote, i) => {
      quote.setAttribute('aria-hidden', String(i !== current))
      quote.hidden = false
    })
    clearTimeout(quoteTimer)
    if (inView && !paused && !document.hidden && !dialog.open) {
      quoteTimer = setTimeout(() => showQuote(current + 1), 8500)
    }
  }
  // Create each background once. Keep the current film visible until the next is playing.
  const players = []
  let currentFilm = 0
  let requested = null
  let fadeTimer
  const origin = 'https://player.vimeo.com'
  function send(frame, method, value) {
    frame.contentWindow.postMessage({method, value}, origin)
  }
  function prepareReel(i, autoplay) {
    if (!players[i]) {
      const frame = document.createElement('iframe')
      frame.tabIndex = -1
      frame.title = 'Campaign highlights'
      frame.allow = 'autoplay'
      frame.src = origin + '/video/' + reels[i] +
        '&background=1&autoplay=' + Number(autoplay) +
        '&muted=1&loop=1&playsinline=1&autopause=0&preload=auto&max_quality=540p'
      players[i] = frame
      backdrop.append(frame)
    }
    return players[i]
  }
  function loadReel(i) {
    clearTimeout(filmTimer)
    requested = prepareReel(i, true)
    send(requested, 'setMuted', true)
    send(requested, 'play')
    filmTimer = setTimeout(() => loadReel((i + 1) % reels.length), 25000)
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin) return
    const frame = players.find(item => item.contentWindow === event.source)
    if (!frame) return
    let data = event.data
    if (typeof data === 'string') {
      try { data = JSON.parse(data) } catch { return }
    }
    if (data?.event === 'ready') {
      send(frame, 'addEventListener', 'playing')
      send(frame, 'addEventListener', 'timeupdate')
      send(frame, 'setMuted', true)
      send(frame, frame === requested ? 'play' : 'pause')
    }
    const advancing = data?.event === 'timeupdate' && data.data?.seconds > 0
    if (!advancing && data?.event !== 'playing') return
    if (advancing && frame.classList.contains('playing')) return
    if (frame !== requested) return send(frame, 'pause')
    const previous = players[currentFilm]
    currentFilm = players.indexOf(frame)
    frame.classList.add('playing')
    if (previous && previous !== frame) {
      previous.classList.remove('playing')
      clearTimeout(fadeTimer)
      fadeTimer = setTimeout(() => send(previous, 'pause'), 1250)
    }
  })
  function syncVoices() {
    clearTimeout(filmTimer)
    clearTimeout(fadeTimer)
    if (inView && !paused && !document.hidden && !dialog.open) {
      loadReel(currentFilm)
    } else {
      requested = null
      players.forEach(frame => send(frame, 'pause'))
    }
    pause.textContent = paused ? '▶' : 'Ⅱ'
    pause.setAttribute('aria-label', paused ? 'Play testimonials' : 'Pause testimonials')
    voices.querySelector('[aria-live]').setAttribute('aria-live', paused ? 'polite' : 'off')
    showQuote(current)
  }
  pause.onclick = () => { paused = !paused; syncVoices() }
  voices.querySelector('[aria-label="Previous"]').onclick = () => showQuote(current - 1)
  voices.querySelector('[aria-label="Next"]').onclick = () => showQuote(current + 1)
  new MutationObserver(syncVoices).observe(dialog, {attributeFilter:['open']})
  document.addEventListener('visibilitychange', syncVoices)
  const warmup = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || paused || document.hidden) return
    if (entry.boundingClientRect.top > innerHeight + 360) prepareReel(0, false)
    warmup.disconnect()
  }, {rootMargin:'1400px 0px'})
  warmup.observe(voices)
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    syncVoices()
  }, { rootMargin: '360px 0px' }).observe(voices)
})()
