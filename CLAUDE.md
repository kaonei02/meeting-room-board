# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 現況

會議室預約看板：在瀏覽器直接開啟的單頁工具，供個人練習與作品展示。目前只有規格書 `spec.md`，尚無程式碼。開始實作後，請在此補上 `index.html` 內部的程式架構。

`spec.md` 是需求的唯一依據，實作前先讀。標示「（假設）」的項目是未經訪談確認的暫定預設值，可以修改；其餘是已確認的決定。

## 開發規範

- 整個專案的程式只有一個 HTML 檔案，檔名固定為 `index.html`。CSS 與 JavaScript 都內嵌其中，禁止拆分成多個檔案。
- 禁止引入外部框架。
- 所有介面文字與程式註解使用繁體中文。
- 每次修改後，用一句話說明改了什麼。

## 執行與驗證

- 執行：雙擊 `index.html`（建立後），以 `file://` 開啟。沒有建置、lint 或自動化測試指令。
- 驗證：依 `spec.md` 第 6 節的 AC1–AC12 在 Chrome 或 Edge 操作。

## 容易違反的限制

- 只用原生 HTML、CSS、JavaScript，不加第三方套件、建置工具或 TypeScript。
- 使用內嵌的一般 `<script>`，不用 `import`／`export` 或 `type="module"`：ES modules 在 `file://` 下會被多數瀏覽器阻擋。
- 必須能離線運作，不可引用 CDN、網路字型或任何遠端資源。
- 預約資料只存 localStorage，沒有後端；會議室清單寫在 `index.html` 內 script 開頭的設定常數，不做管理介面。
- 日期與時間一律採本地時區。產生日期字串時不要用 `toISOString()`，它會轉成 UTC，可能差一天。
- 時間採 24 小時制。

## 預約規則的邊界

- 時段為 09:00–18:00、30 分鐘刻度，不可跨日。
- 時段視為半開區間 `[開始, 結束)`：前一場結束等於下一場開始不算衝突。
- 已結束的格子不可預約，但進行中的那一格仍可預約，因此要比較的是格子的結束時間，而非開始時間。
- 沒有編輯預約功能，這是刻意的非目標；新增功能前先對照 `spec.md` 第 4 節。
