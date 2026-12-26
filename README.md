# CycleUni About

CycleUni 帳號的服務條款與隱私權聲明（VitePress，繁中與英文）。架構同 UniBooks-About / UniCou-About：只有 Static Assets 的 Worker，建置到 `docs/.vitepress/dist/about/`，由 Workers Route 把 `cycleuni.com/about*` 導到這裡（`/account/*` 屬於 uniauth Worker）。

UniAuth 的同意畫面以 `?embed` 把 `terms` 與 `privacy` 嵌在對話框內讀取，所以頁面支援 embed 模式。

```bash
npm ci
npm run docs:dev      # 本機預覽
npm run docs:build    # 建置
npm run deploy        # 建置並 wrangler deploy
```

改了條款或隱私權聲明的內容時，更新文件開頭的「最後更新日期」，並在 UniAuth 工作人員後台發布新版本（`terms.cycleuni`），讓所有人重新同意。

## 給 AI 工具讀的 Markdown

建置時 `docs/.vitepress/agent-md.mjs` 在每一頁旁邊產生同名的 `.md`（例如 `/about/privacy.md`），並產生目錄 `/about/llms.txt`、`/about/en/llms.txt`（格式依 llmstxt.org）。內容直接從建置好的網頁轉換，不用另外維護；目錄的分組取自側邊欄。這個檔案和 HomePage 的 `scripts/agent-md.mjs` 是同一份，改了要一起改。
