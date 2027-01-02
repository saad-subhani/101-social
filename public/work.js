(() => {
  const stack = document.querySelector('.work-stack')
  if (!stack) return
  const scenes = [...stack.querySelectorAll('.work-scene')]
  const anchors = stack.querySelectorAll('.work-anchor')
  const links = document.querySelectorAll('.work-index a')
  const progress = document.querySelector('.work-progress')
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  const clamp = n => Math.min(1, Math.max(0, n))
  let offsets, heights, inset, active = -1, frame

  function paint() {
    frame = 0
    const y = inset - stack.getBoundingClientRect().top
    const viewport = innerHeight - inset
    let current = 0
    scenes.forEach((scene, i) => {
      const top = offsets[i] - y
      if (top < viewport * .48) current = i
      if (!motion.matches) return
      if (top < viewport * .82) scene.classList.add('revealed')
      // The next poster pushes the current one back while its leading edge rises.
      const overlap = i === scenes.length - 1 ? 0 : clamp(1 - (offsets[i + 1] - y) / heights[i])
      scene.toggleAttribute('data-covered', overlap > .55 && scene.classList.contains('fits'))
      scene.style.setProperty('--covered', overlap)
      scene.style.setProperty('--enter', clamp(top / viewport))
    })
    if (current !== active) {
      links[active]?.removeAttribute('aria-current')
      links[current].setAttribute('aria-current', 'location')
      active = current
    }
    progress.style.setProperty('--progress', clamp((y + viewport) / (offsets.at(-1) + viewport)))
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint)
  }

  function measure() {
    inset = parseFloat(getComputedStyle(anchors[0]).scrollMarginTop)
    // The anchors stay in normal flow even when the posters are pinned.
    offsets = Array.from(anchors, anchor => anchor.offsetTop)
    heights = scenes.map(scene => scene.offsetHeight)
    scenes.forEach((scene, i) => {
      scene.classList.toggle('fits', heights[i] <= innerHeight - inset)
    })
    schedule()
  }

  stack.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return
    const scene = event.target.closest('.work-scene')
    if (scene && scenes.indexOf(scene) !== active) {
      window.scrollTo({
        top: scrollY + stack.getBoundingClientRect().top + offsets[scenes.indexOf(scene)] - inset,
        behavior: 'instant',
      })
    }
  })
  if (window.ResizeObserver) new ResizeObserver(measure).observe(stack)
  window.addEventListener('resize', measure)
  window.addEventListener('scroll', schedule, { passive: true })
  motion.addEventListener('change', measure)
  document.fonts.ready.then(measure)
  measure()
})()
