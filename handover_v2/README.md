# LingoVibe v2.0 開發交接文檔

**專案名稱**: LingoVibe v2.0  
**架構**: LingoBlocks (Chunk-based)  
**技術棧**: React Native / Flutter + Firebase  
**交接日期**: 2025-12-07

---

## 📂 目錄結構

```
handover_v2/
├── README.md (本文件)
├── 01_core/          核心文檔（必讀）
├── 02_ui/            UI 設計與原型
├── 03_data/          測試資料
└── 04_ref/           參考資料
```

---

## 📚 閱讀順序（建議 4 天）

### ☀️ 第一天：了解架構決策（必讀）⭐⭐⭐

#### 1. [架構評估報告.md](01_core/架構評估報告.md) - 40 分鐘
**為什麼要讀**：了解為什麼全部重新開始，哪些程式碼可以沿用

**重點內容**：
- ✅ 舊架構 vs 新架構完整對比
- ✅ 15 個 JS 模組可沿用性分析
- ✅ 可直接移植的程式碼範例（SRS、音頻、快取）
- ✅ 10 週開發計畫

---

#### 2. [SCHEMA.md](01_core/SCHEMA.md) - 20 分鐘
**為什麼要讀**：資料結構是一切的基礎

**重點內容**：
- 📦 Sentence 資料結構（新格式）
- 🧱 Chunk 資料結構（全域共用）
- 🔄 segments vs chunkIds 對比
- 📋 範例 JSON

---

#### 3. [database_design.md](01_core/database_design.md) - 30 分鐘
**為什麼要讀**：了解如何從 Firestore 取資料

**重點內容**：
- 🗄️ Firestore collections 設計
- 💾 混合儲存策略（本地 + 雲端）
- 🔌 API 查詢範例
- 📡 離線快取策略
- 💰 成本分析

---

### ☀️ 第二天：UI 設計理解（必讀）⭐⭐⭐

#### 4. [ui_design.md](02_ui/ui_design.md) - 30 分鐘
**完整的 UI 規範**

**重點內容**：
- 🎨 Dual Mode 策略（Adult / Child）
- 📱 主畫面設計
- 🀄 Hanja 漢字顯示（Inline Stack）
- 📊 進度追蹤設計
- 🎨 色彩規範

---

#### 5. UI 原型檔案 - 20 分鐘
**實際範例**（在瀏覽器開啟）：
- [ui_concept_v1_adult.html](02_ui/ui_concept_v1_adult.html) - 成人模式主畫面
- [ui_concept_v3_gamified.html](02_ui/ui_concept_v3_gamified.html) - 兒童模式主畫面
- [component_hanja_card.html](02_ui/component_hanja_card.html) - 漢字卡片組件

---

### ☀️ 第三天：動手實作（實戰）⭐⭐

#### 6. 測試資料 - `03_data/`

##### [sample_sentences.json](03_data/sample_sentences.json)
- 22 句完整範例（生存韓語 Unit 1）
- 包含完整 segments（舊格式，供參考）
- **建議**：先用這個檔案測試 SentenceCard 渲染

##### [manifest.json](03_data/manifest.json)
- 課程結構範例
- 用於測試課程列表 UI

---

### ☀️ 第四天：參考資料（選讀）⭐

#### 7. [content_concepts.md](04_ref/content_concepts.md)
**內容設計邏輯**：
- 內容分類系統（SUR/DLY/SOC/CUL/DRM）
- Emoji 視覺詞彙（176 個標準化）
- 情境標籤設計

#### 8. [content_inventory.md](04_ref/content_inventory.md)
**現有內容盤點**：
- 現有 235 句統計
- 12 個課程單元
- ~500 個唯一 chunks

#### 9. [language_strategy.md](04_ref/language_strategy.md)
**產品願景**：
- 3 年擴展路線圖（韓→日→中）
- LingoBlocks 跨語言適用性

---

## 🚀 快速開始

### Step 1: 閱讀核心文檔（2 小時）
```
[必讀] 架構評估報告.md (40 分鐘)
[必讀] SCHEMA.md (20 分鐘)
[必讀] database_design.md (30 分鐘)
[必讀] ui_design.md (30 分鐘)
```

### Step 2: 查看 UI 原型（30 分鐘）
在瀏覽器開啟 `02_ui/` 中的 HTML 檔案

### Step 3: 測試資料實戰（1 小時）
用 `sample_sentences.json` 測試第一個 SentenceCard 組件

---

## ✅ 核心決策總結

### 為什麼全部重新開始？
1. **資料結構本質變化** - segments → chunkIds 參照式架構
2. **資料來源完全不同** - 本地 JSON → Firestore
3. **UI 確定要重構** - Adult/Child 雙模式 + Hanja 支援
4. **技術債歸零** - 舊版 v1.1.6 累積問題

### 哪些程式碼可以沿用？
- ✅ SRS 演算法（utils.js）- 90% 移植
- ✅ 音頻管理（audio_manager.js）- 85% 移植
- ✅ 快取策略（storage_manager.js）- 90% 移植
- ✅ 多語言（i18n.js）- 100% 移植

詳見：[架構評估報告.md](01_core/架構評估報告.md)

---

## 📋 開發檢查清單

### 閱讀完成
- [ ] 架構評估報告
- [ ] SCHEMA.md
- [ ] database_design.md
- [ ] ui_design.md
- [ ] 查看過所有 UI 原型

### 環境準備
- [ ] 選定技術棧（React Native / Flutter）
- [ ] 設定 Firebase 專案
- [ ] 建立開發環境

### 理解確認
- [ ] 理解 Chunks vs Sentences 差異
- [ ] 理解混合儲存策略（本地 + Firestore）
- [ ] 知道如何查詢 Firestore
- [ ] 了解 Dual Mode UI 設計
- [ ] 知道如何顯示 Hanja

---

## 📞 問題參考

遇到問題，請參考：
- **架構問題** → [架構評估報告.md](01_core/架構評估報告.md)
- **資料格式** → [SCHEMA.md](01_core/SCHEMA.md)
- **API 查詢** → [database_design.md](01_core/database_design.md)
- **UI 設計** → [ui_design.md](02_ui/ui_design.md)

---

**祝開發順利！** 🚀

**預估完成時間**: 8-10 週 MVP
