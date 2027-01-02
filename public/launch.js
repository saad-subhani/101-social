(() => {
  const bar = document.querySelector('.social-bar')
  if (!bar) return
  const menu = bar.querySelector('.social-menu')
  const group = bar.querySelector('.social-group')
  const services = group.querySelector('button')
  function expand(button, open) {
    button.setAttribute('aria-expanded', String(open))
    if (button === menu) {
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      if (!open) expand(services, false)
    }
  }
  const expanded = button => button.getAttribute('aria-expanded') === 'true'
  for (const button of [menu, services]) {
    button.onclick = () => expand(button, !expanded(button))
  }
  const desktop = matchMedia('(min-width: 901px)')
  group.onpointerenter = e => {
    if (desktop.matches && e.pointerType === 'mouse') expand(services, true)
  }
  group.onpointerleave = () => {
    if (desktop.matches && !group.contains(document.activeElement)) expand(services, false)
  }
  desktop.onchange = () => expand(menu, false)
  function dismiss(e) {
    if (!bar.contains(e.target)) expand(menu, false)
    else if (!group.contains(e.target)) expand(services, false)
  }
  document.addEventListener('focusin', dismiss)
  document.addEventListener('pointerdown', dismiss)
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return
    const button = expanded(services) ? services : menu
    if (expanded(button)) {
      expand(button, false)
      button.focus()
    }
  })
  const form = document.querySelector('.launch .brief')
  if (form) form.onsubmit = async event => {
    event.preventDefault()
    const values = new FormData(form)
    const body = ['name','email','project'].map(key => values.get(key)).join('\n\n')
    const email = form.querySelector('button').dataset.email
    if (email) {
      location.href = email + '?subject=Project%20enquiry&body=' + encodeURIComponent(body)
      return
    }
    const status = form.querySelector('output')
    try {
      await navigator.clipboard.writeText(body)
      status.textContent = 'Brief copied. Ready to paste.'
    } catch {
      status.textContent = 'Select and copy your brief below.'
      const copy = document.createElement('textarea')
      copy.readOnly = true
      copy.value = body
      status.append(copy)
      copy.select()
    }
  }
  const days = document.querySelectorAll('.days button')
  const posts = document.querySelectorAll('#post-preview article')
  days.forEach((day, index) => {
    day.onclick = () => days.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i))
      posts[i].hidden = index !== i
    })
  })
  const track = document.getElementById('service-track')
  if (track) {
    const section = track.closest('.service-carousel')
    const pin = track.closest('.carousel-pin')
    const [previous, next] = document.querySelectorAll('.carousel-buttons button')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const cards = [...track.children]
    let distance, step, inset, pinned, frame, visible, lastX
    const clamp = x => Math.min(distance, Math.max(0, x))
    const start = () => section.getBoundingClientRect().top + window.scrollY - inset

    function paint() {
      frame = 0
      const x = clamp(pinned ? inset - section.getBoundingClientRect().top : track.scrollLeft)
      if (pinned && Math.abs(track.scrollLeft - x) >= .5) track.scrollLeft = x
      if (lastX === x) return
      lastX = x
      previous.disabled = x <= 1
      next.disabled = x >= distance - 1
      pin.style.setProperty('--sweep', (distance ? x / distance : 0) * 65 + 15 + '%')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    function measure() {
      step = cards[1].offsetLeft - cards[0].offsetLeft
      lastX = undefined
      distance = track.scrollWidth - track.clientWidth
      visible = Math.round(track.clientWidth / step)
      const header = bar.offsetHeight
      inset = header + (window.innerHeight - header - pin.offsetHeight) / 2
      pinned = motion.matches && distance > 0 && inset >= header
      section.classList.toggle('is-pinned', pinned)
      section.style.setProperty('--pin-top', inset + 'px')
      section.style.height = pinned ? pin.offsetHeight + distance + 'px' : ''
      schedule()
    }
    // One vertical pixel advances the row by one pixel. Keep normal page scrolling.
    function moveTo(x) {
      if (pinned) window.scrollTo({ top: start() + clamp(x), behavior: 'smooth' })
      else track.scrollTo({ left: clamp(x) })
    }
    previous.onclick = () => moveTo(track.scrollLeft - step)
    next.onclick = () => moveTo(track.scrollLeft + step)
    track.addEventListener('focusin', event => {
      if (!pinned || !event.target.matches(':focus-visible')) return
      const left = cards.indexOf(event.target) * step
      if (left < track.scrollLeft - 1) moveTo(left)
      else if (left > track.scrollLeft + step * (visible - 1) + 1) moveTo(left - step * (visible - 1))
    })
    window.addEventListener('scroll', () => { if (pinned) schedule() }, { passive: true })
    track.addEventListener('scroll', () => { if (!pinned) schedule() }, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)
    if (window.ResizeObserver) new ResizeObserver(measure).observe(pin)
    document.fonts.ready.then(measure)
    measure()
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return
  const sheets = document.querySelectorAll('.deck .sheet')
  if (sheets.length && window.ResizeObserver) {
    const fitCards = () => {
      sheets.forEach(sheet => {
        const inset = parseFloat(getComputedStyle(sheet).top)
        sheet.classList.toggle('fits', sheet.offsetHeight + inset + 24 <= window.innerHeight)
      })
    }
    const sizing = new ResizeObserver(fitCards)
    const cover = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.previousElementSibling?.toggleAttribute('data-covered', entry.intersectionRatio > .55)
      }
    }, { threshold: .55 })
    sheets.forEach(sheet => cover.observe(sheet))
    sheets.forEach(sheet => sizing.observe(sheet))
    window.addEventListener('resize', fitCards)
    fitCards()
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      target.classList.add('social-in')
      observer.unobserve(target)
    }
  })
  document.querySelectorAll('.launch :is(.story,.offer,.projects a,.shorts article,.follow,.split,.brief,.sheet,.week,.result-link,.offer-title,.agency-story,.agency-results,.service-carousel),.social-call,#influence .hero-actions,main#main-content section').forEach(item => observer.observe(item))
})()
