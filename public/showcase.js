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
  const films = gallery.querySelectorAll('.feature')
  const count = gallery.querySelector('.count')
  const stage = gallery.querySelector('.stage')
  const number = value => String(value).padStart(2, '0')
  let index = 0
  function changeFilm(direction) {
    films[index].hidden = true
    index = (index + direction + films.length) % films.length
    stage.style.setProperty('--entry', direction * 28 + 'px')
    films[index].hidden = false
    count.textContent = number(index + 1) + ' / ' + number(films.length)
  }
  gallery.querySelectorAll('.switch button').forEach((button, i) => {
    button.onclick = () => changeFilm(i ? 1 : -1)
  })
  gallery.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const moveFocus = event.target.closest('.screen')
    changeFilm(event.key === 'ArrowRight' ? 1 : -1)
    if (moveFocus) films[index].querySelector('.screen').focus({preventScroll:true})
  })

  let start, swiped
  stage.addEventListener('pointerdown', event => {
    swiped = false
    start = event.isPrimary && event.button === 0 ? event : null
  })
  stage.addEventListener('pointercancel', () => { start = null })
  stage.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return
    const dx = event.clientX - start.clientX
    const dy = event.clientY - start.clientY
    start = null
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.4) return
    // A swipe on a film link must not also open its player.
    swiped = true
    changeFilm(dx < 0 ? 1 : -1)
  })
  stage.addEventListener('click', event => {
    if (swiped && event.detail) {
      event.preventDefault()
      event.stopPropagation()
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
