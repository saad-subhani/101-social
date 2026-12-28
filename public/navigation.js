(() => {
  const menu = document.querySelector('header .mobileMenu')
  const nav = document.querySelector('header nav')
  if (!menu || !nav) return
  menu.setAttribute('role', 'button')
  menu.tabIndex = 0
  menu.setAttribute('aria-label', 'Main menu')
  menu.setAttribute('aria-expanded', 'false')
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.classList.toggle('mobileMenuOpen', open)
    nav.classList.toggle('open', open)
    nav.style.height = open ? '100%' : ''
    document.body.style.overflow = open ? 'hidden' : ''
  }
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')))
  menu.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      menu.click()
    }
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) toggle(false)
  })
  window.addEventListener('resize', () => {
    if (!menu.offsetWidth && nav.classList.contains('open')) toggle(false)
  })
})()
