(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  if (!window.IntersectionObserver || navigator.connection?.saveData) return

  // Campaign posters share a clip across the archive, case study and related work.
  const campaignFilms = new Map([
    ['/films/project-6.png', 'watchseeker'],
  ])
  document.querySelectorAll('.work-art > img, .launch .frame > img').forEach(image => {
    const reel = campaignFilms.get(image.getAttribute('src'))
    if (reel) image.parentElement.dataset.reel = reel
  })

  const visible = new Set()
  const players = new Map()
  const enabled = host => visible.has(host) && !host.closest('[data-covered]') && !document.hidden && motion.matches && !document.querySelector('dialog[open]')

  function create(host) {
    const video = document.createElement('video')
    video.className = 'background-film'
    video.muted = video.defaultMuted = video.loop = video.playsInline = true
    video.setAttribute('aria-hidden', 'true')
    video.tabIndex = -1
    const hide = () => video.classList.remove('playing')
    for (const event of ['waiting', 'pause', 'error', 'emptied', 'ended']) {
      video.addEventListener(event, hide)
    }
    video.addEventListener('playing', () => {
      const reveal = () => {
        if (enabled(host) && !video.paused && video.readyState >= 2) video.classList.add('playing')
      }
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal)
      else requestAnimationFrame(reveal)
    })
    video.src = '/films/' + host.dataset.reel + '.mp4'
    host.append(video)
    players.set(host, video)
    return video
  }

  function sync(host) {
    const player = players.get(host)
    if (!enabled(host)) {
      player?.pause()
      player?.classList.remove('playing')
      return
    }
    const video = player || create(host)
    if (video.paused && !video.error) {
      video.play().catch(() => video.classList.remove('playing'))
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .25) visible.add(entry.target)
      else visible.delete(entry.target)
      sync(entry.target)
    }
  }, { threshold: .25 })
  document.querySelectorAll('[data-reel]:not([data-reel=""])').forEach(host => observer.observe(host))
  const refresh = () => visible.forEach(sync)
  document.addEventListener('visibilitychange', refresh)
  document.addEventListener('portfolio-close', refresh)
  motion.addEventListener('change', refresh)
  window.addEventListener('pageshow', refresh)
})()
