# 前端開發交接資料包

**專案**: LingoVibe Korean Learning App  
**架構**: LingoBlocks v2.0  
**交接日期**: 2025-12-07  
**後端負責人**: [您的名字]

---

## 🎯 快速開始（5 分鐘閱讀）

### 專案概述
LingoVibe 是專注於**東亞語言（中日韓）**的智能學習平台，採用創新的 **LingoBlocks** chunk-based 架構。

### 核心特色
- 🧱 **Chunks 複用**: 詞塊全域共用，零資料重複
- 🔗 **Smart Glue**: 自動助詞粘合（韓語特化）
- 🌏 **漢字整合**: 中日韓漢字對照

### 重構 vs 重新開始？
**建議：重新開始** ✅
- 資料結構根本性改變（segments → chunkIds）
- 資料來源改變（本地 → Firestore）
- UI 確定要重新設計
- 技術債歸零，更好的程式碼品質

---

## 📚 閱讀順序

### 第一天（必讀）

#### 1. 技術交接總覽 ⭐⭐⭐
**檔案**: `01_必讀文檔/frontend_handover.md`

**包含內容**：
- 重構評估與建議
- 技術棧推薦（React Native + Firebase）
- 關鍵資料結構（TypeScript）
- API 設計與範例
- 核心功能實作建議
- 開發檢查清單

**預計時間**: 30 分鐘

---

#### 2. 資料格式規範 ⭐⭐⭐
**檔案**: `01_必讀文檔/SCHEMA.md`

**最重要的文檔！**

**包含內容**：
- Sentence 資料結構
- Chunk 資料結構
- segments vs chunkIds 對比
- 範例 JSON

**預計時間**: 20 分鐘

---

#### 3. 資料庫架構 ⭐⭐⭐
**檔案**: `01_必讀文檔/database_design.md`

**包含內容**：
- Firestore collections 設計
- 混合儲存策略（本地 + 雲端）
- API 查詢範例
- 離線快取策略
- 成本分析

**預計時間**: 30 分鐘

---

### 第二天（設計理解）

#### 4. UI 設計概念 ⭐⭐
**檔案**: `02_設計參考/content_concepts.md`

**包含內容**：
- 內容分類系統（SUR/DLY/SOC/CUL/DRM）
- Emoji 視覺詞彙（176 個標準化）
- 高需求句子主題
- 語氣設定指南
- 情境標籤設計

**UI 重點**：
```
[☕ 咖啡廳] 請給我冰美式
[🎭 韓劇] 不要走！
[💼 職場] 我想辭職

존댓말（禮貌）→ 粉色
반말（隨興）→ 藍色
```

**預計時間**: 40 分鐘

---

#### 5. 內容盤點 ⭐⭐
**檔案**: `02_設計參考/content_inventory.md`

**包含內容**：
- 現有 235 句統計
- 12 個課程單元
- ~500 個唯一 chunks
- 資料品質報告（98.7% 準確率）
- 識別的 3 處錯誤

**重點**: 了解有多少內容可用

**預計時間**: 20 分鐘

---

### 第三天（測試實戰）

#### 6. 測試資料
**位置**: `03_測試資料/`

##### manifest.json
課程結構範例：
```json
{
  "courses": [
    {
      "id": "course_survival",
      "title": "生存韓語",
      "units": [...]
    }
  ]
}
```

##### sample_sentences.json
22 句完整範例（生存韓語 Unit 1）：
- 包含完整 segments
- 包含 zh-TW 翻譯
- 可直接用於 UI 測試

**建議**: 先用這個檔案測試 SentenceCard 渲染

---

### 第四天（產品願景）

#### 7. 語言策略 ⭐
**檔案**: `04_參考資料/language_strategy.md`

**包含內容**：
- 3 年擴展路線圖
- 中日韓市場分析
- LingoBlocks 跨語言適用性
- 不做哪些語言（英西）

**重點**: 了解為什麼專注東亞語言

**預計時間**: 30 分鐘

---

## 🏗️ 技術棧建議

### 推薦組合 1: React Native（跨平台）
```
React Native + TypeScript
├── Firebase SDK（資料、認證、儲存）
├── React Query（資料快取）
├── React Navigation（導航）
├── AsyncStorage（本地儲存）
└── React Native Paper（UI）
```

### 推薦組合 2: React + Capacitor（Web 優先）
```
React + TypeScript + Vite
├── Firebase SDK
├── TanStack Query
├── React Router
├── IndexedDB
└── Material UI
```

### 推薦組合 3: Flutter（如果團隊熟悉）
```
Flutter + Dart
├── firebase_core
├── cloud_firestore
├── flutter_bloc
└── shared_preferences
```

---

## 📊 關鍵資料結構速查

### Chunk（詞塊）
```typescript
interface Chunk {
  id: string;              // "ko_n_001"
  text: string;            // "김치"
  lemma: string;           // "김치"
  pos: string;             // "Noun"
  icon?: string;           // "🥬"
  forms?: {                // 預計算型態
    subject: string;       // "김치가"
    object: string;        // "김치를"
  };
}
```

### Sentence（句子）
```typescript
interface Sentence {
  id: string;
  targetText: string;      // "김치를 좋아해요?"
  chunkIds: string[];      // ⭐ 核心：參照 chunks
  meta: {
    level: string;         // "TOPIK_1"
    topics: string[];      // ["food"]
  };
  locales: {
    "zh-TW": {
      sourceText: string;  // "你喜歡泡菜嗎？"
      chunkMeanings: {...};
    }
  };
}
```

---

## 🎮 核心功能清單

### MVP 必備功能

#### 1. 句子學習
- [ ] SentenceCard（顯示韓語 + 翻譯）
- [ ] ChunkBreakdown（可點擊詞塊）
- [ ] GrammarNote（文法說明）
- [ ] AudioPlayer（播放發音）

#### 2. 課程瀏覽
- [ ] CourseList（課程列表）
- [ ] UnitList（單元列表）
- [ ] 進度顯示（百分比）

#### 3. 學習進度
- [ ] 標記「我會了」
- [ ] 標記「再複習」
- [ ] 進度儲存（Firestore）

#### 4. 離線支援
- [ ] 下載課程
- [ ] 本地快取
- [ ] 離線學習

### 進階功能（Phase 2）

- [ ] 複習系統（SRS）
- [ ] 詞彙庫（Chunks 檢索）
- [ ] 收藏功能
- [ ] 學習統計

---

## 🔌 API 速查

### Firestore 查詢範例

```javascript
// 取得課程
const courses = await db
  .collection('courses')
  .where('targetLang', '==', 'ko')
  .get();

// 取得句子
const sentence = await db
  .collection('courses')
  .doc('course_survival')
  .collection('sentences')
  .doc('s01_001')
  .get();

// 儲存進度
await db
  .collection('users')
  .doc(userId)
  .collection('progress')
  .doc(sentenceId)
  .set({
    status: 'mastered',
    lastReview: Date.now()
  });
```

---

## 📝 開發時程建議

### Week 1-2: 基礎架構
- 專案初始化
- Firebase 整合
- 資料模型定義
- 基本導航

### Week 3-4: 核心功能
- SentenceCard
- ChunkBreakdown
- 課程/單元列表
- 學習畫面

### Week 5-6: 進階功能
- 進度追蹤
- 音頻播放
- 離線快取
- 複習系統

### Week 7-8: 優化與測試
- 效能優化
- 錯誤處理
- UI/UX 打磨
- 測試

**總計**: 8-10 週完成 MVP

---

## 🤝 協作方式

### 你（前端）負責
- UI/UX 實作
- 資料呈現
- 用戶互動
- 離線策略
- 進度追蹤 UI

### 後端負責
- Chunks 提取
- Firestore 建立
- 內容遷移
- Firebase rules
- 音頻處理

### 不需要寫 API
所有資料都用 **Firebase SDK 直接查詢**，不需要自己寫後端 API！

---

## ❓ 常見問題

### Q1: segments vs chunkIds 有什麼差別？
**A**: 
- **舊**: 每句都有完整 segments（資料重複）
- **新**: 句子只存 chunkIds，chunks 全域共用（零重複）

### Q2: 需要支援離線嗎？
**A**: 是的！建議：
- 本地打包核心 chunks（200 KB）
- 課程按需下載到 AsyncStorage
- Firestore 有內建離線支援

### Q3: 音頻怎麼處理？
**A**: 
- 儲存在 Firebase Storage
- URL 存在句子的 `audio` 欄位
- 下載後快取到本地

### Q4: 多語言翻譯怎麼切換？
**A**:
```javascript
const locale = useLocale(); // "zh-TW" or "en"
const translation = sentence.locales[locale];
```

### Q5: Smart Glue 前端需要實作嗎？
**A**: 不需要！
- Chunks 已預計算型態（forms）
- 直接顯示 `chunk.forms.object` 即可
- 後端負責計算邏輯

---

## 📞 聯絡資訊

### 問題回報
- **架構問題**: 參考 `frontend_handover.md`
- **資料格式**: 參考 `SCHEMA.md`
- **API 查詢**: 參考 `database_design.md`

### 文檔更新
所有文檔在 Git repository：
`Lingovibe_content_lab/doc/`

---

## ✅ 檢查清單

開始前請確認：

### 文檔閱讀
- [ ] 讀完 `frontend_handover.md`
- [ ] 讀完 `SCHEMA.md`
- [ ] 讀完 `database_design.md`
- [ ] 瀏覽過測試資料

### 技術準備
- [ ] 選定技術棧（React Native / Flutter / React）
- [ ] 設定 Firebase 專案
- [ ] 建立開發環境

### 理解確認
- [ ] 理解 Chunks vs Sentences 差異
- [ ] 理解混合儲存策略
- [ ] 知道如何查詢 Firestore

---

**開始開發**: 從 Week 1 基礎架構開始  
**預估完成**: 8-10 週 MVP  
**祝開發順利！** 🚀
