---
name: add-case
description: 新增一個新的作品案例頁面到 newMyweb 個人作品集網站。當使用者說「新增 case」、「加一個作品」、「建立新案例」、「我有新作品要加」或類似語意時使用此 skill。會自動建立所有必要檔案並更新 vite.config.js。
---

# 新增作品案例頁面

這個專案的案例頁面有固定的架構，每新增一個案例需要建立 3 個檔案並更新 1 個設定檔。請完整照做，不要漏掉任何步驟。

## 專案架構提醒

```
src/
├── caseXX.html              ← Vite HTML 入口（只有 2 行）
├── pages/caseXX.pug         ← Pug 頁面模板
└── content/caseXX-content.html  ← 頁面主體內容
vite.config.js               ← 需要加入新的 entry
```

## 步驟 1：確認下一個編號

```bash
ls src/pages/case*.pug | sort
```

找出目前最大的編號，新的就加 1（例如現有 case01–case08，新的就是 case09）。

若使用者有指定編號，以使用者為準。

## 步驟 2：建立 `src/caseXX.html`

內容固定只有兩行，把 XX 換成實際編號：

```html
<pug src="./pages/caseXX.pug"></pug>
<script type="module" src="./js/case.js"></script>
```

## 步驟 3：建立 `src/pages/caseXX.pug`

從 case01.pug 的結構複製，把編號換掉：

```pug
doctype html
html(lang="zh-TW")
  head
    include ../partials/_head.pug
  body
    include ../content/caseXX-content.html
    include ../partials/_footer.pug
    button(class="button icon icon-arrow-left go-top")
    script(type="module" src="/js/case.js")
```

## 步驟 4：建立 `src/content/caseXX-content.html`

建立一個有基本骨架的 content 檔案，方便使用者之後填入內容。
圖片路徑統一用 `/assets/images/portfolio/caseXX/` 開頭。

參考 case01-content.html 的 HTML 結構，保留 `.container > .bd-flex > .sidebar + .main-content` 的骨架，標題、描述、工具清單等先填入佔位文字（用中文說明要填什麼）。

## 步驟 5：更新 `vite.config.js`

在 `const pages = { ... }` 物件中加入新的 entry：

```js
caseXX: resolve(__dirname, 'src/caseXX.html'),
```

注意保持與其他 entry 相同的縮排格式。

## 步驟 6：確認

建立完畢後，執行：

```bash
npm run build 2>&1 | tail -5
```

確認 build 沒有報錯，並告訴使用者：
- 已建立的 3 個檔案路徑
- 提醒在 `src/content/caseXX-content.html` 填入作品內容
- 提醒把圖片放到 `public/assets/images/portfolio/caseXX/`
