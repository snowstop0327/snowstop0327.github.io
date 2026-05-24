---
name: edit-content
description: 編輯 newMyweb 個人作品集網站的文字內容、圖片、連結或頁面資訊。當使用者說「改一下文案」、「換張圖」、「修改 about 那段」、「首頁的介紹想改」、「header 文字要調整」或任何關於修改網站內容的需求時使用此 skill。會自動找到正確的檔案進行修改。
---

# 網站內容編輯助手

這個網站的內容分散在幾個固定位置，修改前先確認要改的是哪個區域。

## 檔案對照表

| 要改的內容 | 對應檔案 |
|---|---|
| 導覽列（About / Skills / Work） | `src/partials/_header.pug` |
| 頁腳（Footer） | `src/partials/_footer.pug` |
| `<head>` meta / title / GA | `src/partials/_head.pug` |
| 首頁所有內容（自我介紹、技能、作品列表） | `src/content/index-content.html` |
| 案例頁 01 的內容 | `src/content/case01-content.html` |
| 案例頁 02–08 的內容 | `src/content/caseXX-content.html`（依編號） |

## 圖片/資源的位置

所有圖片和字體都在：
```
public/assets/images/    ← 圖片
public/assets/fonts/     ← 字體
```

HTML 或 SCSS 中的路徑一律用絕對路徑 `/assets/images/...`。

## 操作流程

1. **聽清楚使用者想改什麼**——如果描述模糊，先問是哪個頁面、哪個區塊
2. **Read 目標檔案**——改之前一定要先讀，確認上下文
3. **用 Edit 工具進行修改**——保留原有縮排和格式
4. **告知修改結果**——說明改了什麼、在哪個檔案

## 常見修改範例

### 改導覽文字
→ 編輯 `src/partials/_header.pug` 的 `span` 和 `mark` 內容

### 改首頁自我介紹
→ 編輯 `src/content/index-content.html`，找 `.info-content` 區塊

### 換作品案例封面圖
→ 編輯對應的 `src/content/caseXX-content.html`，找 `cover-img` 的 `src` 和 `srcset`
→ 記得同步把新圖片放到 `public/assets/images/portfolio/caseXX/`

### 改頁面 title / meta description
→ 編輯 `src/partials/_head.pug`

## 注意事項

- `.pug` 檔案使用縮排語法，縮排錯誤會導致編譯失敗，修改時保持原有縮排
- `srcset` 裡通常有 1x / 2x / 3x 三個路徑，換圖時三個都要更新
- 修改後不需要重啟 dev server，Vite HMR 會自動重新載入
