import { defineConfig } from 'vitepress'

// CycleUni's documents, served at cycleuni.com/about (wrangler.jsonc routes). UniAuth's consent step reads terms and
// privacy inside a frame with ?embed (the same mode as UniBooks-About and UniCou-About).
const SITE_ORIGIN = 'https://cycleuni.com/about'

// ?theme=light|dark is the app's own appearance: stored where VitePress keeps
// the reader's choice (its dark-mode check reads it in a build) and applied at
// once, since the dev server adds head scripts only after the theme has read
// the old value.
const EMBED_SCRIPT = `try {
  const query = new URLSearchParams(location.search)
  if (query.has('embed')) sessionStorage.setItem('cu-embed', '1')
  if (sessionStorage.getItem('cu-embed')) {
    document.documentElement.classList.add('embed')
    // A link to another page is a real navigation, not the router's in-page
    // swap, so the app sees it and opens it in a page (or browser) of its own.
    // In the web app's iframe it is posted to the app instead, which does the
    // same. Anchors within this page still scroll here. The router also listens on
    // window in capture and may run first (the dev server adds this script
    // late) and push the new path, so compare with the path this page loaded at.
    const here = location.pathname
    window.addEventListener('click', (e) => {
      const a = e.target instanceof Element && e.target.closest('a[href]')
      if (!a || e.button !== 0) return
      const to = new URL(a.href, location.href)
      if (to.origin === location.origin && to.pathname === here) return
      e.preventDefault()
      e.stopImmediatePropagation()
      // The router got there first and swapped this page: swap it back.
      if (location.pathname !== here) history.back()
      if (window.parent !== window) window.parent.postMessage({ type: 'uc-link', href: to.href }, '*')
      else location.href = to.href
    }, true)
    // The web app cannot read a framed page's title ("Page | Site"): send it.
    if (window.parent !== window) {
      window.addEventListener('load', () => {
        window.parent.postMessage({ type: 'uc-title', title: document.title.split(' | ')[0].trim() }, '*')
      })
    }
  }
  const theme = query.get('theme')
  if (theme === 'light' || theme === 'dark') {
    localStorage.setItem('vitepress-theme-appearance', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }
} catch {}`

function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${SITE_ORIGIN}/${path}`
}

const items = [
  { text: '服務條款', link: '/terms' },
  { text: '隱私權聲明', link: '/privacy' }
]
const itemsEn = [
  { text: 'Terms of Service', link: '/en/terms' },
  { text: 'Privacy Policy', link: '/en/privacy' }
]
const sidebarFor = <T>(list: T, prefix: string): Record<string, T> =>
  Object.fromEntries(['terms', 'privacy'].map((page) => [`${prefix}/${page}`, list]))

export default defineConfig({
  title: 'CycleUni 帳號',
  titleTemplate: ':title | CycleUni 帳號',
  description: 'CycleUni 帳號的服務條款與隱私權聲明',
  cleanUrls: true,
  base: '/about/',
  outDir: '.vitepress/dist/about',

  head: [
    ['meta', { name: 'theme-color', content: '#F7F5F0', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#181716', media: '(prefers-color-scheme: dark)' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@700&display=swap', media: '(min-width: 901px)' }],
    ['script', {}, EMBED_SCRIPT]
  ],

  // The dev server answers /about (no trailing slash) with Vite's base-URL 404; the Worker redirects it in production.
  vite: {
    plugins: [
      {
        name: 'about-trailing-slash',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/about' || req.url?.startsWith('/about?')) {
              res.statusCode = 307
              res.setHeader('Location', req.url.replace('/about', '/about/'))
              res.end()
              return
            }
            next()
          })
        }
      }
    ]
  },

  sitemap: {
    hostname: `${SITE_ORIGIN}/`,
    transformItems: (list) => list.filter((item) => item.url !== '' && item.url !== 'en/')
  },

  transformHead({ pageData }) {
    return [['link', { rel: 'canonical', href: pageUrl(pageData.relativePath) }]]
  },

  themeConfig: {
    siteTitle: 'CycleUni',
    socialLinks: [{ icon: 'github', link: 'https://github.com/CycleUni' }],
    outline: { level: [2, 3] },
    search: { provider: 'local' },
    nav: items,
    sidebar: { ...sidebarFor(items, ''), ...sidebarFor(itemsEn, '/en') }
  },

  locales: {
    root: { label: '繁體中文', lang: 'zh-TW' },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: { nav: itemsEn }
    }
  }
})
