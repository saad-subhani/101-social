(() => {
  const root = document.querySelector('#influence')
  const intro = root.querySelector('.intro')
  const scene = intro.querySelector('.scene')
  const title = intro.querySelector('.title')
  const bar = root.querySelector('.reading')
  const creators = root.querySelector('#creators')
  const portraits = [...creators.querySelectorAll('.film')]
  const work = root.querySelector('#work')
  const track = work.querySelector('.projects')
  const join = root.querySelector('.join')
  const star = join.querySelector('svg')
  const desktop = matchMedia('(min-width:801px) and (min-height:641px) and (prefers-reduced-motion:no-preference)')
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const clamp = n => Math.max(0, Math.min(1, n))
  const offset = el => el.getBoundingClientRect().top + scrollY - 80
  let start, distance, workStart, travel, length, frame, heroHeight

  function paint() {
    frame = 0
    const y = window.scrollY
    const revealAmount = clamp((innerHeight - join.getBoundingClientRect().top) / innerHeight)
    star.style.transform = reduced.matches ? '' : 'rotate(' + (revealAmount * 110) + 'deg)'
    const exit = reduced.matches ? 0 : clamp(y / heroHeight)
    bar.style.transform = 'scaleX(' + clamp(y / length) + ')'
    scene.style.transform = 'scale(' + (1 + exit * .14) + ')'
    scene.style.opacity = 1 - exit * .8
    title.style.transform = 'translateY(' + (-exit * 18) + '%)'
    if (!desktop.matches) return

    const progress = clamp((y - start) / distance)
    if (progress !== lastProgress) {
      lastProgress = progress
      const position = progress * (portraits.length - 1)
      creators.style.setProperty('--progress', progress)
      portraits.forEach((item, i) => {
        const weight = clamp(1 - Math.abs(position - i))
        item.style.setProperty('--weight', 1 + weight * .95)
        item.style.setProperty('--tone', .25 + weight * .75)
      })
    }
    const fraction = clamp((y - workStart) / travel)
    work.style.setProperty('--progress', fraction)
    track.style.transform = 'translate3d(' + (-fraction * travel) + 'px,0,0)'
  }

  let lastProgress
  function measure() {
    heroHeight = Math.max(1, intro.offsetHeight)
    for (const section of [creators, work]) {
      section.classList.toggle('pinned', desktop.matches)
    }
    track.style.transform = ''
    if (desktop.matches) {
      distance = innerHeight * 1.4
      creators.style.setProperty('--travel', distance + 'px')
      const end = track.lastElementChild.getBoundingClientRect().right
      travel = Math.max(1, end - track.getBoundingClientRect().right)
      work.style.setProperty('--travel', travel + 'px')
      start = offset(creators)
      workStart = offset(work)
    }
    length = Math.max(1, document.documentElement.scrollHeight - innerHeight)
    paint()
  }

  // Keep tab navigation aligned with the film that receives focus.
  track.addEventListener('focusin', event => {
    if (!desktop.matches || !event.target.matches(':focus-visible')) return
    const x = event.target.getBoundingClientRect().left - track.getBoundingClientRect().left
    scrollTo(0, workStart + Math.min(travel, x))
  })

  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('revealed')
      reveal.unobserve(entry.target)
    }
  }, {rootMargin: '0px 0px -8%'})
  root.querySelectorAll('.pin, #brands, .join').forEach(el => reveal.observe(el))
  const belt = root.querySelector('.belt')
  const toggle = root.querySelector('#brands button')
  const copy = belt.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  belt.append(copy)
  belt.classList.add('loop')
  toggle.hidden = false
  toggle.addEventListener('click', () => {
    const paused = belt.classList.toggle('paused')
    toggle.classList.toggle('paused', paused)
    toggle.setAttribute('aria-label', paused ? 'Play brand slider' : 'Pause brand slider')
  })
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(paint)
  }, {passive:true})
  desktop.addEventListener('change', measure)
  reduced.addEventListener('change', measure)
  window.addEventListener('resize', measure)
  const layout = new ResizeObserver(measure)
  layout.observe(track)
  layout.observe(intro)
  document.fonts.ready.then(measure)
  measure()
})()
