# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 現況

會議室預約看板：在瀏覽器直接開啟的單頁工具，供個人練習與作品展示。MVP（F1–F4）已實作於 `index.html`。

`spec.md` 是需求的唯一依據，實作前先讀。標示「（假設）」的項目是未經訪談確認的暫定預設值，可以修改；其餘是已確認的決定。

## 開發規範

- 主程式是 `index.html`，CSS 與 JavaScript 內嵌其中。唯一的例外是衝突檢查函式 `findConflict()`，放在 `app.js`，供 `index.html` 與 `test.html` 共用。除此之外禁止再拆分檔案。
- 禁止引入外部框架。
- 所有介面文字與程式註解使用繁體中文。
- 每次修改後，用一句話說明改了什麼。

## 執行與驗證

- 執行：雙擊 `index.html`，以 `file://` 開啟。沒有建置或 lint 指令。`app.js` 必須與它放在同一個資料夾。
- 測試：雙擊 `test.html`，檢查 `findConflict()` 的測試是否全部通過。修改 `app.js` 後必須執行。
- 驗證：依 `spec.md` 第 6 節的 AC1–AC12 在 Chrome 或 Edge 操作。

## 程式架構

`index.html` 的 script 由上而下分為六區：設定常數、日期時間工具、資料存取、預約規則、畫面繪製、對話框與事件。

- 時間一律存成「當日第幾分鐘」的整數，日期存成 `YYYY-MM-DD` 本地日期字串，只在顯示時格式化。
- localStorage 是唯一的資料來源，記憶體中不保留預約清單。`render()` 每次重新讀取並重畫整個看板；新增與取消在寫入前也會重新讀取，以納入其他分頁的變更。
- 資料損壞時不可寫入，以免覆蓋原始資料；使用者按「備份並重新開始」後才清空。
- 預約規則是純函式，不碰 DOM，現在時間由參數 `now` 傳入。
- 重畫會換掉所有格子，因此以 `data-key` 還原焦點；對話框開啟時，`refresh()` 不重畫，關閉後才更新。
- 使用者輸入一律用 `textContent` 顯示，不用 `innerHTML`。

## 容易違反的限制

- 只用原生 HTML、CSS、JavaScript，不加第三方套件、建置工具或 TypeScript。
- 使用一般 `<script>`（內嵌或以相對路徑載入 `app.js`），不用 `import`／`export` 或 `type="module"`：ES modules 在 `file://` 下會被多數瀏覽器阻擋。
- 必須能離線運作，不可引用 CDN、網路字型或任何遠端資源。
- 預約資料只存 localStorage，沒有後端；會議室清單寫在 `index.html` 內 script 開頭的設定常數，不做管理介面。
- 日期與時間一律採本地時區。產生日期字串時不要用 `toISOString()`，它會轉成 UTC，可能差一天。
- 時間採 24 小時制。

## 預約規則的邊界

- 時段為 09:00–18:00、30 分鐘刻度，不可跨日。
- 時段視為半開區間 `[開始, 結束)`：前一場結束等於下一場開始不算衝突。
- 已結束的格子不可預約，但進行中的那一格仍可預約，因此要比較的是格子的結束時間，而非開始時間。
- 沒有編輯預約功能，這是刻意的非目標；新增功能前先對照 `spec.md` 第 4 節。
