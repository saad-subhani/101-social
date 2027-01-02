(() => {
  const viewer = document.querySelector('.case-viewer')
  const button = document.querySelector('.case-open')
  if (viewer) {
    button.onclick = () => viewer.showModal()
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close()
    })
  }
  const source = button?.dataset.inlineFilm
  if (source) {
    const cover = button.closest('.case-cover')
    button.onclick = () => {
      const panel = document.createElement('div')
      panel.className = 'case-player'
      const close = document.createElement('button')
      close.type = 'button'
      close.textContent = '← Back to project'
      const local = source.startsWith('/')
      const player = document.createElement(local ? 'video' : 'iframe')
      player.title = cover.querySelector('h1').textContent + ' film'
      if (local) {
        player.controls = player.playsInline = player.autoplay = true
        player.src = source
      } else {
        player.allow = 'autoplay; fullscreen; picture-in-picture'
        player.src = source + '&autoplay=1&playsinline=1&dnt=1&title=0&byline=0&portrait=0&vimeo_logo=0'
      }
      cover.toggleAttribute('data-covered', true)
      cover.querySelector('.case-media video')?.pause()
      panel.append(close, player)
      cover.append(panel)
      close.focus({preventScroll:true})
      cover.scrollIntoView({block:'center'})
      close.onclick = () => {
        panel.remove()
        cover.removeAttribute('data-covered')
        document.dispatchEvent(new Event('portfolio-close'))
        button.focus({preventScroll:true})
      }
      panel.onkeydown = event => {
        if (event.key === 'Escape') close.click()
      }
    }
  }
  if (!window.IntersectionObserver) return
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('entered')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.case-notes,.case-results').forEach(node => observer.observe(node))
})()
