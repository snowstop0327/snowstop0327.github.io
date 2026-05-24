---
name: pre-deploy
description: 部署前檢查 newMyweb 個人作品集網站，確認一切正常後準備推上 Netlify。當使用者說「要部署了」、「準備上線」、「幫我確認可以 deploy 嗎」、「要推到 Netlify」、「build 看看」或類似語意時使用此 skill。
---

# 部署前檢查

部署到 Netlify 前，依序執行以下檢查。每個步驟有問題就停下來告訴使用者，不要假裝沒問題繼續往下跑。

## 步驟 1：執行 Build

```bash
npm run build 2>&1
```

**檢查重點：**
- 有沒有 `error` 或 `Error`
- 9 個頁面都有輸出（index + case01–case08）
- `dist/assets/css/snow.css` 存在
- `dist/assets/js/` 有 JS 檔案

如果 build 失敗，把錯誤訊息告訴使用者並協助修復，不要繼續後面的步驟。

## 步驟 2：確認 dist 輸出完整

```bash
ls dist/*.html
ls dist/assets/css/
ls dist/assets/js/
```

應該要有：
- `dist/index.html`
- `dist/case01.html` ~ `dist/case08.html`
- CSS 和 JS 檔案

## 步驟 3：檢查 git 狀態

```bash
git status
git diff --stat
```

列出有哪些檔案還沒 commit，問使用者是否要一起 commit 進去。

## 步驟 4：建立 commit（若使用者同意）

```bash
git add <修改的檔案>
git commit -m "描述這次改了什麼"
```

commit message 用中文或英文都可以，根據這次改動的內容自動產生一個合適的描述。

## 步驟 5：部署方式確認

詢問使用者要用哪種方式部署：

**選項 A：拖拉部署（最快）**
> 到 https://app.netlify.com/drop
> 把 `dist/` 資料夾整個拖進去就好

**選項 B：Git 連動自動部署（推薦長期使用）**
> 把 repo push 到 GitHub，Netlify 連接後每次 push 自動部署
> netlify.toml 已設定好 build command 和 publish 目錄，不需要再設定

## 完成後告知

部署前準備完成後，告訴使用者：
- Build 是否成功
- 哪些檔案已 commit
- 建議的部署方式
- 如果是拖拉部署，提醒把 `dist/` 整個資料夾拖進去，不是裡面的個別檔案
