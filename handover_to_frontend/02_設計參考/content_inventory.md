# 內容資料現況盤點

**更新日期**: 2025-12-07  
**狀態**: 已完成重組測試

---

## 1. 內容概覽

### 1.1 檔案結構

```
content/
├── production/ko/          # 正式課程內容
│   ├── manifest.json       # 課程索引
│   ├── TOPIK_1/
│   │   └── foundation/
│   │       ├── topik1_01_greetings.json (5 句)
│   │       └── topik1_02_objects.json (10 句)
│   ├── course_survival/    # 生存韓語
│   │   ├── unit_01_survival.json (22 句)
│   │   ├── unit_02_airport.json (22 句)
│   │   ├── unit_03_taxi.json (22 句)
│   │   ├── unit_04_convenience.json (22 句)
│   │   └── unit_05_emergency.json (22 句)
│   └── course_culture/     # 流行文化
│       ├── unit_01_kpop.json (22 句)
│       ├── unit_02_drama.json (22 句)
│       ├── unit_03_variety.json (22 句)
│       ├── unit_04_slang.json (22 句)
│       └── unit_05_foodie.json (22 句)
│
└── staging/data_content/   # 舊格式（待遷移）
    ├── noun.js (876 詞條)
    ├── verb.js (1608 詞條)
    └── grammar.js (821 詞條)
```

### 1.2 內容統計

#### JSON 課程檔案（新格式）

| 課程 | 單元數 | 句子數 | 容量 | 狀態 |
|------|--------|--------|------|------|
| TOPIK 1 Foundation | 2 | 15 | ~50 KB | ✅ 完成 |
| Survival Korean | 5 | 110 | ~330 KB | ✅ 完成 |
| Culture Korean | 5 | 110 | ~330 KB | ✅ 完成 |
| **總計** | **12** | **235** | **~710 KB** | - |

#### 舊格式詞彙檔案

| 檔案 | 詞條數 | 容量 | 格式 |
|------|--------|------|------|
| noun.js | 876 | ~80 KB | JavaScript |
| verb.js | 1608 | ~150 KB | JavaScript |
| grammar.js | 821 | ~75 KB | JavaScript |
| **總計** | **3305** | **~305 KB** | - |

---

## 2. 資料格式

### 2.1 新格式（JSON）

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
        "title": "표현표현 (表達喜好)",
        "content": "<b>좋아하다</b> = 喜歡 (他動詞)。"
      }
    }
  }
}
```

**欄位說明**：
- `targetText`: 完整句子（目標語言）
- `segments`: 句塊分解（詞、詞性、發音、圖示等）
- `meta`: 分類標籤（程度、語氣、主題、文法點）
- `locales`: 翻譯資料（支援多學習者語言）

### 2.2 舊格式（JavaScript）

```javascript
courseData.push({
  id: "N_001",
  targetText: "사람",
  segments: [{
    word: "사람",
    lemma: "사람",
    pos: "Noun",
    meaning: "人"
  }]
  // 無 locales 結構，只有簡單翻譯
});
```

---

## 3. 測試結果

### 3.1 重組測試（2025-12-07）

**範圍**: 全部 235 個 JSON 句子  
**方法**: 從 `segments` 重組，與 `targetText` 比對

**結果**: 98.7% 準確率（232/235）

#### 錯誤分析

| ID | 檔案 | 問題類型 | 詳情 |
|-----|------|---------|------|
| topik1_02_002 | topik1_02_objects.json | 內容錯誤 | "몇 **식**입니까" 應為 "몇 **시**입니까" |
| s02_017 | unit_02_airport.json | 內容錯誤 | "3시**예**요" 應為 "3시**에**요" |
| c03_002 | unit_03_variety.json | 空格問題 | "헐... " vs "헐..." |

**待修正**: 3 處資料錯誤

---

## 4. 內容品質評估

### 4.1 優勢

✅ **結構一致**: 所有新格式檔案結構統一  
✅ **資料完整**: segments 包含發音、圖示、漢字等豐富資訊  
✅ **多語支援**: locales 結構支援多學習者語言  
✅ **標籤系統**: meta 欄位提供豐富的篩選維度

### 4.2 問題

⚠️ **資料錯誤**: 3 處已發現的錯別字/空格問題  
⚠️ **舊格式遺留**: 3305 詞條仍在 staging 目錄  
⚠️ **翻譯覆蓋**: 目前只有 zh-TW，缺少 en, ja  
⚠️ **音頻缺失**: audioUrl 欄位有定義但無檔案

---

## 5. Chunks 分析

### 5.1 唯一 Chunks 統計

從 235 句子中提取的唯一詞塊：

| 類型 | 數量 | 示例 |
|------|------|------|
| Noun | ~200 | 김치, 물, 커피 |
| Verb | ~150 | 좋아하다, 주다, 가다 |
| Adj | ~50 | 맛있다, 크다 |
| Adverb | ~30 | 매일, 아주 |
| Particle | ~15 | 을/를, 이/가, 은/는 |
| Punct | 5 | . ? ! , ... |

**總計**: 約 **500 個唯一 chunks**

### 5.2 複用率

```
總 segments: 235 句 × 平均 7 chunks = ~1645 segments
唯一 chunks: ~500
複用率: (1645 - 500) / 1645 = 69.6%
```

**結論**: 資料高度重複，適合 chunk-based 架構

---

## 6. 翻譯完整性

### 6.1 現有翻譯

| 語言 | 覆蓋率 | 品質 | 備註 |
|------|--------|------|------|
| zh-TW | 100% (235/235) | 高 | 人工翻譯 |
| en-US | 0% | - | 待製作 |
| ja | 0% | - | 待製作 |

### 6.2 翻譯資料結構

每個句子的 `locales.zh-TW` 包含：
- `sourceText`: 完整翻譯
- `segmentMeanings`: 逐詞意義（與 segments 對應）
- `grammarNote`: 文法說明（標題 + 內容）

---

## 7. 標籤系統分析

### 7.1 Meta 欄位使用

#### Level（程度）
- TOPIK_1: 235 句（100%）
- 待擴充: TOPIK_2, TOPIK_3...

#### Tone（語氣）
- polite (반말): ~150 句
- formal_high (합쇼체): ~85 句

#### Context Type
- dialogue: ~200 句
- statement: ~35 句

#### Topics（主題標籤）
最常見：
- food, preference, greeting, location, time
- travel, shopping, emergency
- kpop, drama, slang

#### Grammar（文法點）
- 助詞: -를/을, -는/은, -이/가
- 語尾: -아/어요, -습니다, -고 싶다
- 特殊: 不規則動詞、連結語尾

---

## 8. 建議改進

### 優先級 1（立即）
1. ✅ 修正 3 處資料錯誤
2. 📝 補充英語/日語翻譯

### 優先級 2（短期）
3. 🔄 遷移舊格式詞彙（3305 詞條）
4. 🎵 製作音頻檔案
5. 📊 擴充到 TOPIK 2 內容

### 優先級 3（長期）
6. 🏷️ 豐富標籤系統（更細緻分類）
7. 🌐 加入其他學習者語言（西語、越南語）
8. 📸 加入圖片資源

---

## 9. 遷移計畫

### Stage 1: 修正現有資料
- 修正 3 處錯誤
- 標準化空格規則
- 驗證所有 segments 可重組

### Stage 2: 舊資料遷移
- 分析 noun/verb/grammar.js 結構
- 轉換為新 JSON 格式
- 整合到 chunks 資料庫

### Stage 3: 內容擴充
- TOPIK 2 課程（目標 300 句）
- 多語言翻譯
- 音頻資源

---

**文件狀態**: ✅ 已完成  
**下次更新**: 資料修正後
