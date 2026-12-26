import { defineConfig, type HeadConfig } from 'vitepress'
import { buildAgentMarkdown } from './agent-md.mjs'

// CycleUni's documents, served at cycleuni.com/about (wrangler.jsonc routes). UniAuth's consent step reads terms and
// privacy inside a frame with ?embed (the same mode as UniBooks-About and UniCou-About).
const SITE_ORIGIN = 'https://cycleuni.com/about'
const BRAND = 'https://cycleuni.com/account/brand/cycleuni/'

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

// For AI agents: this page in Markdown, and the index of them all (buildEnd below writes both).
function agentLinks(relativePath: string): HeadConfig[] {
  if (relativePath === '404.md') return []
  const index = relativePath.startsWith('en/') ? '/about/en/llms.txt' : '/about/llms.txt'
  return [
    ['link', { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}/${relativePath}` }],
    ['link', { rel: 'describedby', type: 'text/plain', href: index }]
  ]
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

// The sidebar's groups, as the index for AI agents lists them.
const indexGroups = (groups: { text: string; items: { link: string }[] }[]) =>
  groups.map(({ text, items }) => ({ title: text, pages: items.map(({ link }) => link.replace(/^\/(en\/)?/, '')) }))

export default defineConfig({
  title: 'CycleUni 帳號',
  titleTemplate: ':title | CycleUni 帳號',
  description: 'CycleUni 帳號的服務條款與隱私權聲明',
  cleanUrls: true,
  base: '/about/',
  outDir: '.vitepress/dist/about',

  head: [
    // The CycleUni mark as the account site serves it (UniAuth copies it from the CycleUni-logo repo): one source, same origin.
    ['link', { rel: 'icon', type: 'image/svg+xml', href: BRAND + 'cycleuni-icon-transparent-light.svg', media: '(prefers-color-scheme: light)' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: BRAND + 'cycleuni-icon-transparent-dark.svg', media: '(prefers-color-scheme: dark)' }],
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
    return [['link', { rel: 'canonical', href: pageUrl(pageData.relativePath) }], ...agentLinks(pageData.relativePath)]
  },

  // After the pages are written: a .md beside every .html and an llms.txt per language, for AI agents (agent-md.mjs). A page
  // that is in no sidebar group is listed under 其他 / More. A page that cannot be turned into Markdown fails the build.
  buildEnd({ outDir }) {
    buildAgentMarkdown({
      dir: outDir,
      site: `${SITE_ORIGIN}/`,
      languages: [
        {
          prefix: '',
          lang: 'zh-Hant-TW',
          title: 'CycleUni 帳號',
          summary: 'CycleUni 帳號的服務條款與隱私權聲明',
          notes: [`這份目錄給 AI 工具讀。每一頁都有 Markdown 版，文字與網頁相同；網址去掉結尾的 \`.md\` 就是網頁。English: [llms.txt](${SITE_ORIGIN}/en/llms.txt)`],
          home: '首頁',
          more: '其他',
          groups: indexGroups([{ text: '條款', items }]),
          descriptions: { terms: 'CycleUni 帳號服務條款全文' },
          links: [{
            title: '相關網站',
            items: [
              { text: '帳號中心', href: 'https://cycleuni.com/account', note: '登入與管理帳號' },
              { text: 'CycleUni 官網', href: 'https://cycleuni.com/llms.txt', note: 'CycleUni 與所有產品的介紹' },
              { text: 'UniCou 說明中心', href: 'https://unicou.app/about/llms.txt', note: '課堂即時互動平台' },
              { text: 'UniBooks 說明中心', href: 'https://unibooks.app/about/llms.txt', note: '二手教科書搜尋與媒合平台' }
            ]
          }]
        },
        {
          prefix: 'en/',
          lang: 'en',
          title: 'CycleUni Account',
          summary: 'Terms of Service and Privacy Policy of the CycleUni Account',
          notes: [`This index is for AI tools. Every page has a Markdown version with the same words; leave off the \`.md\` at the end of the address for the web page. 繁體中文: [llms.txt](${SITE_ORIGIN}/llms.txt)`],
          home: 'Home',
          more: 'More',
          groups: indexGroups([{ text: 'Terms', items: itemsEn }]),
          descriptions: { terms: 'The full terms of service of the CycleUni account' },
          links: [{
            title: 'Related sites',
            items: [
              { text: 'Account centre', href: 'https://cycleuni.com/account', note: 'sign in and manage the account' },
              { text: 'CycleUni', href: 'https://cycleuni.com/en/llms.txt', note: 'about CycleUni and all its products' },
              { text: 'UniCou help centre', href: 'https://unicou.app/about/en/llms.txt', note: 'live class interaction platform' },
              { text: 'UniBooks help centre', href: 'https://unibooks.app/about/en/llms.txt', note: 'second-hand textbook search and matching' }
            ]
          }]
        }
      ]
    })
  },

  themeConfig: {
    logo: { light: BRAND + 'cycleuni-icon-transparent-light.svg', dark: BRAND + 'cycleuni-icon-transparent-dark.svg', alt: '' },
    siteTitle: 'CycleUni',
    socialLinks: [{ icon: 'github', link: 'https://github.com/CycleUni' }],
    outline: { level: [2, 3] },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜尋文件', buttonAriaLabel: '搜尋文件' },
              modal: {
                displayDetails: '顯示詳細列表',
                resetButtonTitle: '清除搜尋',
                backButtonTitle: '關閉搜尋',
                noResultsText: '無相關結果',
                footer: { selectText: '選擇', navigateText: '切換', closeText: '關閉' }
              }
            }
          }
        }
      }
    },
    sidebar: { ...sidebarFor(items, ''), ...sidebarFor(itemsEn, '/en') }
  },

  locales: {
    root: {
      label: '繁體中文',
      lang: 'zh-TW',
      themeConfig: {
        nav: items,
        outline: { level: [2, 3], label: '本頁內容' },
        docFooter: { prev: '上一頁', next: '下一頁' },
        footer: {
          message:
            '© 2026 CycleUni. All rights reserved.<br><a href="/about/privacy">隱私權聲明</a> · <a href="/about/terms">服務條款</a> · <a href="https://unibooks.app/about/">UniBooks</a> · <a href="https://unicou.app/about/">UniCou</a>'
        },
        notFound: { title: '找不到這一頁', quote: '網址可能打錯了，或這一頁已經移走。', linkLabel: '回到首頁', linkText: '回到首頁' },
        returnToTopLabel: '回到頂部',
        sidebarMenuLabel: '目錄',
        darkModeSwitchLabel: '外觀',
        lightModeSwitchTitle: '切換至亮色模式',
        darkModeSwitchTitle: '切換至暗色模式',
        langMenuLabel: '語言'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'CycleUni Account',
      titleTemplate: ':title | CycleUni Account',
      description: 'Terms of Service and Privacy Policy of the CycleUni Account',
      themeConfig: {
        nav: itemsEn,
        footer: {
          message:
            '© 2026 CycleUni. All rights reserved.<br><a href="/about/en/privacy">Privacy Policy</a> · <a href="/about/en/terms">Terms of Service</a> · <a href="https://unibooks.app/about/en/">UniBooks</a> · <a href="https://unicou.app/about/en/">UniCou</a>'
        },
        notFound: { title: 'Page not found', quote: 'The address may be mistyped, or the page has moved.', linkLabel: 'Go home', linkText: 'Back to the home page' }
      }
    }
  }
})
