# 雙北寵物運動公園｜網站架構與實作計畫書（implementation_plan.md）

- **對應規格書**：雙北寵物運動公園 PRD v1.1
- **架構階段**：架構設計與施工藍圖（本階段不含任何程式碼實作）
- **技術原則**：純原生 HTML5 語意標籤 ＋ 單一外部共用 CSS ＋ 單一外部共用 Vanilla JavaScript（零前端框架、零編譯工具、Mobile-First）

---

## 1. 專案多頁檔案目錄結構樹

全站採扁平化多頁架構，4 個分頁、樣式表與腳本皆置於根目錄同層，所有圖片資源集中管理於 `img/` 資料夾，確保本機雙擊開啟或部署至 GitHub Pages 子路徑時，皆可透過相對路徑（`./`）穩定載入。

```text
雙北寵物運動公園/
├── index.html                    # 首頁查詢（快速條件篩選、即時看板卡片、現場回報彈窗）
├── services.html                 # 公園攻略（河濱水門停車指南、6 座公園完整清冊、新手檢核表）
├── team.html                     # 專業團隊（公益緣起、圓形查核印章、定期查核 SOP、3 組團隊角色）
├── contact.html                  # 聯絡方式（拆除／勘誤通報表單、4 題 FAQ 手風琴、公益聯絡橫幅）
├── style.css                     # 全站唯一共用樣式表（:root 變數、Flexbox/Grid、Mobile-First RWD）
├── script.js                     # 全站唯一共用原生腳本（漢堡選單、篩選引擎、24h 過期回報、驗證）
└── img/                          # 全站專屬圖片素材目錄
    ├── park-yingfeng.jpg         # 台北市松山區｜迎風狗運動公園實景
    ├── park-huashan.jpg          # 台北市中正區｜華山公園狗活動區實景
    ├── park-wanxing.jpg          # 台北市文山區｜萬興狗活動區實景
    ├── park-emerald.jpg          # 新北市永和區｜永和綠寶石寵物公園實景
    ├── park-zhonghe4.jpg         # 新北市中和區｜中和四號公園遛狗區實景
    ├── park-qinqing.jpg          # 新北市新店區｜新店親情寵物公園實景
    ├── guide-yingfeng-gate.jpg   # 迎風公園｜塔悠路／基 6 號水門停車指引圖
    ├── guide-wanxing-gate.jpg    # 萬興狗活動區｜道南河濱入口與停車指引圖
    ├── guide-emerald-gate.jpg    # 永和綠寶石｜中正橋下河濱停車場指引圖
    ├── guide-qinqing-gate.jpg    # 新店親情｜環河路入口與停車場指引圖
    ├── team-hero-dogs.jpg        # 專業團隊頁｜陽光草地毛孩與安全圍欄公益主視覺
    ├── team-role-explorer.jpg    # 團隊角色｜雙北實地探勘組意象圖
    ├── team-role-editor.jpg      # 團隊角色｜資訊核實與除役編輯意象圖
    └── team-role-designer.jpg    # 團隊角色｜網站前端與行動體驗設計意象圖