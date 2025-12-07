# 語言規劃與擴展策略

**定位**: 多語言學中日韓（CJK 專精）  
**時程**: 3 年路線圖  
**更新日期**: 2025-12-07

---

## 1. 市場定位

### 1.1 目標區隔

**LingoVibe = 東亞語言專家**

```
不做: 英語、西語（紅海市場）
專注: 中日韓三語互學（藍海）
優勢: LingoBlocks 完美適配黏著語
```

### 1.2 潛在市場

| 語言對 | 全球學習者 | 年增長率 | 主要驅動力 |
|--------|-----------|---------|-----------|
| 🇹🇼🇺🇸🇯🇵 → 🇰🇷 韓語 | 1500萬 | +25% | K-Pop, K-Drama |
| 🇹🇼🇰🇷🇺🇸 → 🇯🇵 日語 | 500萬 | +15% | 動漫、商務 |
| 🇺🇸🇯🇵🇰🇷 → 🇨🇳 中文 | 4000萬 | +8% | 商務、文化 |
| **LingoVibe 可攻佔** | **600-1100萬** | **+18%** | 文化 + 商務 |

---

## 2. LingoBlocks 語言適用性

### 2.1 完美適配（⭐⭐⭐⭐⭐）

**黏著語：韓語、日語**

```javascript
// 核心機制：助詞粘合
chunk("물") + particle("object") → "물을"
chunk("사과") + particle("object") → "사과를"

// 自動判斷收音（Batchim）
hasBatchim("물") → false → "물을"
hasBatchim("사과") → true → "사과를"
```

**為何完美？**
- ✅ 詞根 + 助詞結構清晰
- ✅ 規則性極高（90%+ 可自動生成）
- ✅ 例外少（可預存表處理）
- ✅ 用戶學習時需要理解粘合邏輯

**日語類似**：
```javascript
chunk("水") + particle("を") → "水を"
chunk("本") + particle("が") → "本が"

// 敬語變化
chunk("食べる") → {
  polite: "食べます",
  humble: "いただきます",
  honorific: "召し上がります"
}
```

---

### 2.2 良好適配（⭐⭐⭐⭐）

**孤立語：中文**

```javascript
// 無粘合，純詞序 + 模板
template("request_item", {
  ITEM: "水",
  QUANTITY: "三",
  CLASSIFIER: "杯"
})
→ "請給我 三 杯 水"

// LingoBlocks 簡化版
// - 無需 Smart Glue
// - 用模板句型
// - Chunks 仍可複用（詞彙意義）
```

**適合原因**：
- ✅ 無詞形變化（簡單）
- ✅ 詞序固定（模板化）
- ✅ 量詞系統（可槽位填空）
- 🟡 無粘合邏輯（特色減弱）

---

### 2.3 困難適配（⭐⭐）

**屈折語：西班牙語、德語**

```javascript
// 問題：詞形變化複雜
chunk("hablar") → 需要 96 種變位
{
  present_1sg: "hablo",
  present_2sg: "hablas",
  preterite_1sg: "hablé",
  // ... 還有 93 種
}

// 無法自動生成，必須預存
// LingoBlocks 優勢大減
```

**為何困難？**
- ❌ 動詞變位複雜（需大量預存表）
- ❌ 名詞性數格（形容詞需一致性檢查）
- ❌ 不規則多（自動生成失效）
- 🟡 可做到，但失去技術優勢

---

### 2.4 不適用（❌）

**複綜語：納瓦荷語、因紐特語**

```javascript
// 問題：一個詞 = 整句話
yishtłish → "我殺了它"（無法拆解）

// LingoBlocks 核心是"組裝"
// 複綜語是"融合"，完全不同邏輯
```

---

## 3. 語言擴展路線圖

### Phase 1: 韓語立足（Year 1）

**目標**: 成為最專業的韓語學習 App

**內容規劃**：
```
TOPIK 1: 100 句（已完成 ✅）
TOPIK 2: 200 句
TOPIK 3: 300 句
────────────────────
總計: 600 句核心課程
```

**翻譯策略**：
```
zh-TW（預裝）: 100%
en-US（按需）: 100%
ja（按需）: 100%
```

**技術重點**：
- Smart Glue 引擎完善
- Batchim 檢測優化
- 敬語系統建立
- 韓語語法資料庫

**成功指標**：
- 10,000 下載
- 1,000 付費用戶
- 4.5+ 評分

---

### Phase 2: 日語擴展（Year 2）

**目標**: 建立東亞雙語優勢

**內容規劃**：
```
JLPT N5: 100 句
JLPT N4: 200 句
敬語專題: 50 場景
────────────────────
總計: 350 句
```

**殺手級功能：漢字整合**

```javascript
// 中日韓漢字對照
{
  character: "愛",
  zh: { pinyin: "ài", meaning: "愛" },
  ja: { onyomi: "アイ", kunyomi: "あい" },
  ko: { hanja: "애", modern: "사랑" }
}

// 學習提示
"認識這個漢字？日語讀音是..."
```

**翻譯策略**：
```
zh-TW: 100%（預裝）
en-US: 100%
ko: 50%（韓國用戶學日語）
```

**技術重點**：
- 漢字資料庫（3000 常用字）
- 敬語系統（丁寧語/尊敬語/謙讓語）
- 助詞引擎（は/が 區別）
- Te-form 自動生成

**累計用戶**：
- 15,000 下載
- 1,800 付費用戶

---

### Phase 3: 中文完成（Year 3）

**目標**: CJK 三語生態圈

**內容規劃**：
```
HSK 1: 100 句
HSK 2: 150 句
HSK 3: 150 句
量詞專題: 50 組
────────────────────
總計: 450 句
```

**中文特色功能**：

```javascript
// 聲調練習
{
  word: "好",
  tone: 3,
  toneMarks: ["hǎo"],
  tonePairs: [
    { combine: "你好", tones: [3, 3], changed: [2, 3] }
  ]
}

// 簡繁切換
{
  traditional: "學習",
  simplified: "学习",
  userPreference: await getUserSetting('script')
}

// 量詞系統
classifierRules = {
  "杯": ["水", "咖啡", "茶"],  // 容器類
  "本": ["書", "雜誌"],        // 書籍類
  "個": ["蘋果", "人", "..."]  // 通用
}
```

**翻譯策略**：
```
en-US: 100%（主要市場）
ja: 80%（日本用戶學中文）
ko: 50%（韓國用戶學中文）
```

**技術重點**：
- 拼音系統
- 聲調標註與練習
- 簡繁體自動轉換
- 量詞配對邏輯

**累計用戶**：
- 23,000 下載
- 3,000 付費用戶

---

## 4. 多語言架構設計

### 4.1 共用 vs 特定

#### 共用組件（90%）

```javascript
// 核心引擎
class LingoBlocksEngine {
  reconstructSentence(chunkIds);
  renderSegments(sentence);
  trackProgress(userId, sentenceId);
}

// UI 組件
<SentenceCard />
<ChunkBreakdown />
<ProgressTracker />

// 資料結構
Sentence { id, text, chunkIds, meta, ... }
Chunk { id, text, lemma, pos, ... }
```

#### 語言特定組件（10%）

```javascript
// 韓語
class KoreanGlue extends GlueEngine {
  hasBatchim(text);
  attachParticle(noun, type);
  conjugateVerb(stem, ending);
}

// 日語
class JapaneseGlue extends GlueEngine {
  selectParticle(context);
  conjugateVerb(verb, form);
  applyKeigo(sentence, level);
}

// 中文
class ChineseTemplates extends GlueEngine {
  renderTemplate(id, slots);
  selectClassifier(noun);
  applyToneRules(pinyin);
}
```

### 4.2 內容複用策略

```javascript
// 句型模板跨語言複用
const requestTemplate = {
  id: "request_item_polite",
  
  slots: ["ITEM", "QUANTITY?", "CLASSIFIER?"],
  
  ko: "{{ITEM}}을/를 주세요",
  ja: "{{ITEM}}を ください",
  zh: "請給我 {{ITEM}}",
  
  render: function(lang, slots) {
    const pattern = this[lang];
    return applySlots(pattern, slots, lang);
  }
};

// 一次定義，三語可用
```

---

## 5. 漢字圈優勢

### 5.1 漢字學習加速

**中文母語者學日韓**：
- 已認識 3000+ 漢字
- 只需學讀音 + 用法
- 學習速度 3x

**日韓母語者學中文**：
- 熟悉漢字概念
- 認識部分字形
- 學習速度 2x

### 5.2 跨語言記憶卡

```javascript
// 同一個漢字，三語展示
{
  character: "學",
  
  zh: {
    pinyin: "xué",
    word: "學習",
    meaning: "study, learn"
  },
  
  ja: {
    onyomi: "ガク",
    word: "学ぶ (まなぶ)",
    meaning: "to learn"
  },
  
  ko: {
    hanja: "학 (hak)",
    word: "학습 (學習)",
    modernUsage: "rare"
  }
}
```

---

## 6. 擴展決策樹

```
Q1: 是否為黏著語或孤立語？
├─ 是 → LingoBlocks 高度適配 ✅
│   ├─ 韓日土芬（黏著）→ 最優先
│   └─ 中越泰（孤立）→ 次優先
│
└─ 否 → 評估複雜度
    ├─ 屈折語（英西法德）→ 可做但失去優勢 🟡
    └─ 複綜語（納瓦荷）→ 不適用 ❌
    
Q2: 市場規模是否 > 100萬學習者？
├─ 是 → 考慮擴展
└─ 否 → 暫不優先

Q3: 是否與現有語言有協同效應？
├─ 是（如漢字圈）→ 優先級↑
└─ 否 → 評估獨立市場價值
```

**結論：中日韓是最佳選擇**
- ✅ 技術完美適配
- ✅ 市場規模充足（6000萬學習者）
- ✅ 協同效應強（漢字圈）
- ✅ 增長紅利大（文化驅動）

---

## 7. 不擴展的語言

### 7.1 為何不做英語？

| 因素 | 分析 |
|------|------|
| 市場 | 15億學習者（最大）|
| 競爭 | 極端激烈（Duolingo, Babbel...）|
| 技術 | LingoBlocks 優勢不明顯 |
| 結論 | ❌ 紅海市場，難以突圍 |

### 7.2 為何不做西班牙語？

| 因素 | 分析 |
|------|------|
| 市場 | 2200萬學習者 |
| 技術 | 動詞變位複雜，需大量預存 |
| 優勢 | 失去 LingoBlocks 核心價值 |
| 結論 | 🟡 可做但不優先 |

---

## 8. 成功指標

### Year 1（韓語）
- 📥 10,000 下載
- 💎 1,000 付費用戶（10% 轉換）
- ⭐ 4.5+ 評分
- 📊 60% 7-day retention

### Year 2（+ 日語）
- 📥 15,000 累計
- 💎 1,800 付費用戶
- 🔄 20% 學習 2+ 語言
- 💰 ARR $90K

### Year 3（+ 中文）
- 📥 23,000 累計
- 💎 3,000 付費用戶
- 🌍 30% 非亞洲用戶
- 💰 ARR $150K

---

**文件狀態**: ✅ 已完成  
**策略狀態**: 已確認  
**相關文件**: `market_analysis.md` (待建立)
