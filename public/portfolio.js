(() => {
  const viewer = document.querySelector('.case-viewer')
  const film = viewer.querySelector('video')
  const cover = document.querySelector('.case-media')
  document.querySelector('.case-open').onclick = () => {
    viewer.showModal()
    cover.querySelector('video')?.pause()
    film?.play().catch(() => {})
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })
  viewer.addEventListener('close', () => {
    film?.pause()
    document.dispatchEvent(new Event('portfolio-close'))
  })
  if (!window.IntersectionObserver) return
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('entered')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.case-notes,.case-results,.case-films a,.case-next').forEach(node => observer.observe(node))
})()
