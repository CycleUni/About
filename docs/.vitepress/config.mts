import { defineConfig, type HeadConfig } from 'vitepress'
import { buildAgentMarkdown } from './agent-md.mjs'

// CycleUni's help centre, served at cycleuni.com/about (wrangler.jsonc routes), beside those of UniBooks and UniCou. It also
// holds the CycleUni account's terms and privacy policy: UniAuth's consent step reads those two inside a frame with ?embed
// (the same mode as UniBooks-About and UniCou-About), so their addresses and titles stay as they are.
const SITE_ORIGIN = 'https://cycleuni.com/about'
const BRAND = 'https://cycleuni.com/account/brand/cycleuni/'
// The header's wordmark: the very files the official website's header shows (HomePage public/brand/), so the two never differ.
const WORDMARK = 'https://cycleuni.com/brand/cycleuni-wordmark-transparent-'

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

// The sidebar's groups, also the menus of the nav bar and the groups of llms.txt.
const terms = [
  { text: '服務條款', link: '/terms' },
  { text: '隱私權聲明', link: '/privacy' }
]
const termsEn = [
  { text: 'Terms of Service', link: '/en/terms' },
  { text: 'Privacy Policy', link: '/en/privacy' }
]
const guide = [
  { text: '註冊與登入', link: '/guide/sign-in' },
  { text: '忘記密碼與無法登入', link: '/guide/forgot-password' },
  { text: '登入方式', link: '/guide/sign-in-methods' },
  { text: '通行密鑰與兩步驟驗證', link: '/guide/passkeys' },
  { text: '個人資料與登入裝置', link: '/guide/profile' },
  { text: '刪除帳號', link: '/guide/delete-account' }
]
const guideEn = [
  { text: 'Creating an Account and Signing In', link: '/en/guide/sign-in' },
  { text: 'Forgotten Password and Sign-in Problems', link: '/en/guide/forgot-password' },
  { text: 'Sign-in Methods', link: '/en/guide/sign-in-methods' },
  { text: 'Passkeys and Two-step Verification', link: '/en/guide/passkeys' },
  { text: 'Your Profile and Devices', link: '/en/guide/profile' },
  { text: 'Delete Your Account', link: '/en/guide/delete-account' }
]
const groups = [{ text: '帳號使用說明', items: guide }, { text: '條款與隱私權', items: terms }]
const groupsEn = [{ text: 'Account help', items: guideEn }, { text: 'Terms and privacy', items: termsEn }]
const sidebarFor = (list: typeof groups) =>
  Object.fromEntries(list.flatMap(({ items }) => items.map(({ link }) => [link, list])))

// The two documents govern the account, not this whole site: their titles and descriptions say so.
const ACCOUNT_DOCS: Record<string, { titleTemplate: string; description: string }> = {
  'terms.md': { titleTemplate: ':title | CycleUni 帳號', description: 'CycleUni 帳號的服務條款' },
  'privacy.md': { titleTemplate: ':title | CycleUni 帳號', description: 'CycleUni 帳號的隱私權聲明' },
  'en/terms.md': { titleTemplate: ':title | CycleUni Account', description: 'Terms of Service of the CycleUni Account' },
  'en/privacy.md': { titleTemplate: ':title | CycleUni Account', description: 'Privacy Policy of the CycleUni Account' }
}

// The sidebar's groups, as the index for AI agents lists them.
const indexGroups = (groups: { text: string; items: { link: string }[] }[]) =>
  groups.map(({ text, items }) => ({ title: text, pages: items.map(({ link }) => link.replace(/^\/(en\/)?/, '')) }))

export default defineConfig({
  title: 'CycleUni 說明中心',
  titleTemplate: ':title | CycleUni 說明中心',
  description: 'CycleUni 帳號、UniBooks 與 UniCou 的說明，以及帳號的服務條款與隱私權聲明',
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

  transformPageData: (pageData) => ACCOUNT_DOCS[pageData.relativePath],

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
          title: 'CycleUni 說明中心',
          summary: 'CycleUni 帳號、UniBooks 與 UniCou 的說明，以及帳號的服務條款與隱私權聲明',
          notes: [`這份目錄給 AI 工具讀。每一頁都有 Markdown 版，文字與網頁相同；網址去掉結尾的 \`.md\` 就是網頁。English: [llms.txt](${SITE_ORIGIN}/en/llms.txt)`],
          home: '首頁',
          more: '其他',
          groups: indexGroups(groups),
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
          title: 'CycleUni Help Centre',
          summary: 'Help with the CycleUni account, UniBooks and UniCou, and the terms of service and privacy policy of the account',
          notes: [`This index is for AI tools. Every page has a Markdown version with the same words; leave off the \`.md\` at the end of the address for the web page. 繁體中文: [llms.txt](${SITE_ORIGIN}/llms.txt)`],
          home: 'Home',
          more: 'More',
          groups: indexGroups(groupsEn),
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
    // The wordmark already reads "CycleUni"; siteTitle, set per language, says which of its sites this is.
    logo: { light: WORDMARK + 'light.svg', dark: WORDMARK + 'dark.svg', alt: 'CycleUni' },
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
    sidebar: { ...sidebarFor(groups), ...sidebarFor(groupsEn) }
  },

  locales: {
    root: {
      label: '繁體中文',
      lang: 'zh-TW',
      themeConfig: {
        siteTitle: '說明中心',
        nav: [
          { text: '首頁', link: '/' },
          groups[0],
          {
            text: '產品說明',
            items: [
              { text: 'UniBooks 說明中心', link: 'https://unibooks.app/about/' },
              { text: 'UniCou 說明中心', link: 'https://unicou.app/about/' }
            ]
          },
          groups[1],
          { text: '帳號中心', link: 'https://cycleuni.com/account', target: '_self' }
        ],
        outline: { level: [2, 3], label: '本頁內容' },
        docFooter: { prev: '上一頁', next: '下一頁' },
        footer: {
          message:
            '© 2026 CycleUni. All rights reserved.<br><a href="https://cycleuni.com/">CycleUni 官網</a> · <a href="/about/privacy">隱私權聲明</a> · <a href="/about/terms">服務條款</a> · <a href="https://unibooks.app/about/">UniBooks</a> · <a href="https://unicou.app/about/">UniCou</a>'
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
      title: 'CycleUni Help Centre',
      titleTemplate: ':title | CycleUni Help Centre',
      description: 'Help with the CycleUni account, UniBooks and UniCou, and the terms of service and privacy policy of the account',
      themeConfig: {
        siteTitle: 'Help Centre',
        nav: [
          { text: 'Home', link: '/en/' },
          groupsEn[0],
          {
            text: 'Product help',
            items: [
              { text: 'UniBooks help centre', link: 'https://unibooks.app/about/en/' },
              { text: 'UniCou help centre', link: 'https://unicou.app/about/en/' }
            ]
          },
          groupsEn[1],
          { text: 'Account centre', link: 'https://cycleuni.com/account', target: '_self' }
        ],
        footer: {
          message:
            '© 2026 CycleUni. All rights reserved.<br><a href="https://cycleuni.com/en/">CycleUni website</a> · <a href="/about/en/privacy">Privacy Policy</a> · <a href="/about/en/terms">Terms of Service</a> · <a href="https://unibooks.app/about/en/">UniBooks</a> · <a href="https://unicou.app/about/en/">UniCou</a>'
        },
        notFound: { title: 'Page not found', quote: 'The address may be mistyped, or the page has moved.', linkLabel: 'Go home', linkText: 'Back to the home page' }
      }
    }
  }
})
