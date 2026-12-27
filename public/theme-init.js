;(function () {
  var root = document.documentElement
  var themeKey = 'eta-color-scheme'
  var resolved = 'light'

  try {
    var stored = window.localStorage.getItem(themeKey)
    if (stored === 'light' || stored === 'dark') {
      resolved = stored
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      resolved = 'dark'
    }
  } catch (e) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      resolved = 'dark'
    }
  }

  root.setAttribute('data-theme', resolved)
  root.style.colorScheme = resolved
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', resolved === 'dark' ? '#0f172a' : '#f8fafc')

  var pathname = window.location.pathname || '/'
  if (pathname === '/') {
    var lang = 'en'
    try {
      var savedLang = window.localStorage.getItem('eta-language')
      if (savedLang === 'ar' || savedLang === 'en') {
        lang = savedLang
      } else if (navigator.language && navigator.language.toLowerCase().indexOf('ar') === 0) {
        lang = 'ar'
      }
    } catch (e) {
      if (navigator.language && navigator.language.toLowerCase().indexOf('ar') === 0) {
        lang = 'ar'
      }
    }
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }
})()
