# LingoVibe 資料格式規範

**版本**: 2.0 (LingoBlocks 架構)  
**最後更新**: 2025-12-07

> 💡 完整資料庫架構請參閱：[doc/database_design.md](./doc/database_design.md)

---

## 1. 設計原則

### 1.1 句子 vs 句塊分離

**核心概念**：
- **句子（Sentence）**: 完整翻譯，兩種語言都文法正確
- **句塊（Chunk）**: 詞彙意義對應，不考慮文法

```javascript
// 句子層級：完整且自然
{
  ko: "김치를 좋아해요?",
  zh: "你喜歡泡菜嗎？"
}

// 句塊層級：純語義
chunk("김치"): { meaning: "泡菜" }  // 不是 "泡菜를"
chunk("좋아하다"): { meaning: "喜歡" }  // 不是 "喜歡嗎"
```

### 1.2 儲存策略

**混合方案**：
- 本地（App Bundle）：Chunks + 核心句子
- 雲端（Firestore）：完整內容 + 翻譯
- 快取（AsyncStorage）：已下載課程

---

## 2. 資料結構 (v2.0)

### 2.1 句子文檔（Sentence）

**路徑**: `content/production/ko/{course}/{unit}.json`

```json
{
  "id": "s01_001",
  "source_lang": "ko",
  "index": 1,
  "targetText": "김치를 좋아해요? 네, 좋아해요.",
  
  "segments": [
    {
      "word": "김치를",
      "lemma": "김치",
      "pos": "Noun",
      "pronunciation": "김치를",
      "romanization": "gimchireul",
      "icon": "🥬",
      "reading": null
    }
  ],
  
  "meta": {
    "level": "TOPIK_1",
    "context_type": "dialogue",
    "tone": "polite",
    "type": "question_answer",
    "topics": ["preference", "food"],
    "grammar": ["-를", "-아/어하다"],
    "sound_rules": [],
    "icon": "🥬"
  },
  
  "locales": {
    "zh-TW": {
      "sourceText": "你喜歡泡菜嗎？是的，喜歡。",
      "segmentMeanings": ["泡菜", "喜歡嗎", "?", "是", ",", "喜歡", "."],
      "grammarNote": {
        "title": "表達喜好",
        "content": "<b>좋아하다</b> = 喜歡（他動詞）"
      }
    }
  }
}
```

### 2.2 欄位說明

#### segments（句塊陣列）

| 欄位 | 類型 | 必填 | 說明 |
|------|------|------|------|
| `word` | String | ✅ | 表面形式（含助詞） |
| `lemma` | String | ✅ | 字典形式（用於搜尋） |
| `pos` | String | ✅ | 詞性（Noun, Verb, Adj...）|
| `pronunciation` | String | 推薦 | 實際發音 |
| `romanization` | String | 推薦 | 羅馬拼音 |
| `icon` | String | 可選 | Emoji 視覺錨點 |
| `reading` | String | 可選 | 漢字/假名等 |

#### meta（元資料）

| 欄位 | 類型 | 說明 |
|------|------|------|
| `level` | String | TOPIK_1, JLPT_N5, HSK_1... |
| `tone` | String | polite, casual, formal_high |
| `type` | String | statement, question, command |
| `topics` | Array | 主題標籤（如 "food", "travel"）|
| `grammar` | Array | 文法點（如 "-를", "-아요"）|

#### locales（翻譯）

| 欄位 | 類型 | 說明 |
|------|------|------|
| `sourceText` | String | 完整翻譯 |
| `segmentMeanings` | Array | 逐詞意義（與 segments 長度一致）|
| `grammarNote` | Object | 文法說明（title + content）|

---

## 3. 目錄結構

### 3.1 現有結構

```
content/
├── production/ko/          # 正式內容
│   ├── manifest.json       # 課程索引
│   ├── TOPIK_1/
│   │   └── foundation/
│   │       ├── topik1_01_greetings.json
│   │       └── topik1_02_objects.json
│   ├── course_survival/
│   │   ├── unit_01_survival.json
│   │   ├── unit_02_airport.json
│   │   └── ...
│   └── course_culture/
│       ├── unit_01_kpop.json
│       └── ...
│
└── staging/                # 待遷移
    └── data_content/
        ├── noun.js
        ├── verb.js
        └── grammar.js
```

### 3.2 未來結構（Firestore）

完整設計請參閱 [doc/database_design.md](./doc/database_design.md)

```
Firestore:
├── /courses/{courseId}/sentences/{sentenceId}
├── /chunks/{chunkId}  (混合：部分本地，部分雲端)
└── /translations/{targetLang}/{learnerLang}/{sentenceId}

本地打包:
├── chunks.json (150 KB)
└── sentences_core.json (50 KB)
```

---

## 4. 資料遷移

### 4.1 當前狀態

| 項目 | 狀態 |
|------|------|
| JSON 格式定義 | ✅ 已確認 |
| 重組測試 | ✅ 98.7% 準確率 |
| Chunks 提取 | 🚧 規劃中 |
| Firestore 遷移 | 📋 設計完成 |

### 4.2 遷移步驟

詳見 [doc/refactoring_plan.md](./doc/refactoring_plan.md)

1. Chunks 提取與驗證
2. Firestore schema 建立
3. 資料遷移與測試
4. App 整合

---

## 5. 驗證與測試

### 5.1 格式驗證

```bash
# 驗證 JSON 結構
node tools/validate_hooks.js

# 測試句子重組
node tools/test_chunk_reconstruction.js
```

### 5.2 品質指標

- ✅ segments 與 targetText 可重組匹配
- ✅ segmentMeanings 長度 = segments 長度
- ✅ 所有必填欄位存在
- ✅ locales 至少有一個語言

---

## 6. 相關文檔

| 文檔 | 用途 |
|------|------|
| [doc/database_design.md](./doc/database_design.md) | 完整資料庫架構設計 |
| [doc/content_inventory.md](./doc/content_inventory.md) | 現有資料盤點 |
| [doc/refactoring_plan.md](./doc/refactoring_plan.md) | 遷移計畫 |
| [doc/content_concepts.md](./doc/content_concepts.md) | 內容設計指南 |

---

**維護者**: LingoVibe Team  
**版本**: 2.0 (LingoBlocks)  
**最後更新**: 2025-12-07
