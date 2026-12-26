# CycleUni About

CycleUni 說明中心（VitePress，繁中與英文）：CycleUni 帳號的說明、服務條款與隱私權聲明，以及各產品說明中心的入口。介紹 CycleUni 的內容在官網（HomePage），這裡只放連結。架構同 UniBooks-About / UniCou-About：只有 Static Assets 的 Worker，建置到 `docs/.vitepress/dist/about/`，由 Workers Route 把 `cycleuni.com/about*` 導到這裡（`/account/*` 屬於 uniauth Worker）。

UniAuth 的同意畫面以 `?embed` 把 `terms` 與 `privacy` 嵌在對話框內讀取，所以頁面支援 embed 模式。這兩頁的網址與標題（`服務條款 | CycleUni 帳號`）不要跟著站名改：它們規範的是帳號，標題由 `config.mts` 的 `ACCOUNT_DOCS` 固定。

頁首的標準字直接用官網頁首的檔案（`cycleuni.com/brand/cycleuni-wordmark-transparent-light.svg` 與 `-dark.svg`，在 HomePage 的 `public/brand/`），高度也和官網一樣。官網改檔名時，`config.mts` 的 `WORDMARK` 要一起改。

```bash
npm ci
npm run docs:dev      # 本機預覽
npm run docs:build    # 建置
npm run deploy        # 建置並 wrangler deploy
```

帳號使用說明在 `docs/guide/` 與 `docs/en/guide/`，步驟、按鈕名稱與期限取自 UniAuth 的程式（`web/src/i18n/`、`web/src/scripts/`、`api/src/services/`、`api/src/mail/locales.ts`）。那邊改了畫面文字或規則時，這裡要一起改；新的頁面加進 `config.mts` 的 `guide` 與 `guideEn`。語氣照 HomePage 的 `docs/tone.md`。

改了條款或隱私權聲明的內容時，更新文件開頭的「最後更新日期」，並在 UniAuth 工作人員後台發布新版本（`terms.cycleuni`），讓所有人重新同意。

## PR 預覽

每個 PR 的最新版本在 `https://<分支名>.about-preview.cycleuni.com`（分支名裡的 `/` 會變成 `-`），打開後會轉到 `/about/`。Cloudflare 在 PR 留言貼出的是單次 commit 的網址，之後再推送也不會變。`about-preview.cycleuni.com` 在 `wrangler.jsonc` 設成只給預覽用，DNS 與憑證由 Cloudflare 建立。預覽網址是公開的，`_headers` 讓這些網址帶 `noindex`，不會進搜尋結果。改 `routes` 要合併到 `main` 並部署後才生效。

## 給 AI 工具讀的 Markdown

建置時 `docs/.vitepress/agent-md.mjs` 在每一頁旁邊產生同名的 `.md`（例如 `/about/privacy.md`），並產生目錄 `/about/llms.txt`、`/about/en/llms.txt`（格式依 llmstxt.org）。內容直接從建置好的網頁轉換，不用另外維護；目錄的分組取自側邊欄。這個檔案和 HomePage 的 `scripts/agent-md.mjs` 是同一份，改了要一起改。
