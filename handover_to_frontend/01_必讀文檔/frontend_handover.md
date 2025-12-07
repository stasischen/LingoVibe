# 前端工程師技術交接文檔

**專案**: LingoVibe Korean Learning App  
**架構版本**: LingoBlocks v2.0  
**交接日期**: 2025-12-07

---

## 🎯 專案概述

### 核心定位
專注於**東亞語言（中日韓）**的智能學習平台，採用創新的 **LingoBlocks** chunk-based 架構。

### 技術護城河
- 🧱 **LingoBlocks**: Chunks 全域複用，零資料重複
- 🔗 **Smart Glue**: 自動助詞粘合（韓日語特化）
- 🌏 **漢字整合**: 中日韓漢字對照系統

---

## 🔄 重構 vs 重新開始？

### 建議：**重新開始（推薦）✅**

#### 原因

**架構本質變化**：
| 層面 | 舊架構 | 新架構（LingoBlocks）| 影響 |
|------|--------|---------------------|------|
| 資料結構 | 每句完整 segments | 句子參照 chunk IDs | 🔴 根本性變化 |
| 資料來源 | 本地 JSON 打包 | Firestore + 本地混合 | 🔴 完全不同 |
| 儲存策略 | 全部本地（710 KB）| 本地 200 KB + 雲端按需 | 🔴 架構重設計 |
| 資料載入 | 一次載入全部 | 漸進式載入 | 🟡 邏輯改變 |
| 翻譯管理 | 嵌入每句 | 獨立 collection | 🟡 API 改變 |

**優勢**：
- ✅ 乾淨的程式碼基礎
- ✅ 技術債歸零
- ✅ UI 全新設計（已確認要重來）
- ✅ 採用最新技術棧
- ✅ 更容易整合 Firebase

**劣勢**：
- ⏱️ 初期開發時間較長
- 📦 無法利用舊程式碼（但舊程式碼可能不適用）

### 如果選擇重構（不推薦）

**可保留的部分**：
- UI 組件邏輯（如 SentenceCard 概念）
- 學習進度追蹤邏輯
- 遊戲化模組框架

**必須重寫的部分**：
- 資料載入層（API 呼叫完全不同）
- 資料模型（Sentence, Chunk 分離）
- 狀態管理（不同的資料流）
- 離線快取策略

**結論**: 由於核心架構變化太大，重構成本 ≈ 重新開始，且會保留技術債。

---

## 📚 必讀文檔清單

### 第一優先級（必讀）⭐⭐⭐

1. **[README.md](../README.md)**  
   專案總覽、快速開始

2. **[SCHEMA.md](../SCHEMA.md)**  
   資料格式規範（前端最重要）

3. **[doc/database_design.md](../doc/database_design.md)**  
   完整資料庫架構（Firestore + 本地混合策略）

4. **[doc/content_inventory.md](../doc/content_inventory.md)**  
   現有內容盤點（235 句，12 單元）

### 第二優先級（建議閱讀）⭐⭐

5. **[doc/content_concepts.md](../doc/content_concepts.md)**  
   UI 設計概念（Emoji、標籤、分類）

6. **[doc/language_strategy.md](../doc/language_strategy.md)**  
   中日韓擴展策略（3 年路線圖）

7. **[content/README.md](../content/README.md)**  
   內容目錄結構

### 第三優先級（參考用）⭐

8. **[doc/refactoring_plan.md](../doc/refactoring_plan.md)**  
   後端遷移計畫（前端可略過）

9. **[tools/README.md](../tools/README.md)**  
   後端工具腳本（前端可略過）

---

## 🏗️ 前端技術架構建議

### 技術棧推薦

#### 核心框架
- **React Native** - 跨平台 App 開發
  - 或 **Flutter**（如團隊熟悉）
  - 或 **React** + **Capacitor**（Web 優先）

#### 狀態管理
- **Redux Toolkit** - 全域狀態
  - 或 **Zustand**（輕量）
  - 或 **Jotai**（原子化）

#### 資料層
- **Firebase SDK**
  - Firestore（資料庫）
  - Authentication（登入）
  - Storage（音頻）
- **React Query** / **TanStack Query** - 資料快取與同步

#### 本地儲存
- **AsyncStorage** (React Native)
- **IndexedDB** (Web)
- **SQLite** (進階離線支援)

#### UI 組件
- **React Native Paper** - Material Design
  - 或 **NativeBase**
  - 或 **Tamagui**（高效能）

### 推薦架構模式

```
src/
├── api/                    # API 層
│   ├── firestore.js       # Firestore 查詢
│   ├── chunks.js          # Chunks API
│   └── sentences.js       # Sentences API
│
├── models/                 # 資料模型
│   ├── Chunk.js
│   ├── Sentence.js
│   └── UserProgress.js
│
├── hooks/                  # 自訂 Hooks
│   ├── useChunks.js
│   ├── useSentences.js
│   └── useOfflineCache.js
│
├── components/             # UI 組件
│   ├── SentenceCard/
│   ├── ChunkBreakdown/
│   └── ProgressTracker/
│
├── screens/                # 畫面
│   ├── LearningScreen/
│   ├── CourseScreen/
│   └── ProfileScreen/
│
└── store/                  # 狀態管理
    ├── slices/
    └── store.js
```

---

## 📊 關鍵資料結構（前端視角）

### 1. Chunk（詞塊）

```typescript
interface Chunk {
  id: string;                    // "ko_n_001"
  targetLang: string;            // "ko"
  text: string;                  // "김치"
  lemma: string;                 // "김치"
  pos: string;                   // "Noun"
  pronunciation?: string;        // "김치"
  romanization?: string;         // "gimchi"
  icon?: string;                 // "🥬"
  
  // 預計算型態（韓語）
  forms?: {
    subject?: string;            // "김치가"
    object?: string;             // "김치를"
    topic?: string;              // "김치는"
  };
  
  // 翻譯（可選，離線時用）
  meanings?: {
    [locale: string]: string;    // { "zh-TW": "泡菜" }
  };
}
```

### 2. Sentence（句子）

```typescript
interface Sentence {
  id: string;                    // "s01_001"
  source_lang: string;           // "ko"
  index: number;                 // 1
  targetText: string;            // "김치를 좋아해요?"
  
  // ⭐ 核心：參照 chunk IDs
  chunkIds: string[];            // ["ko_n_001", "ko_v_042", ...]
  
  // 或保留 segments（舊格式相容）
  segments?: Segment[];
  
  meta: {
    level: string;               // "TOPIK_1"
    tone: string;                // "polite"
    topics: string[];            // ["food", "preference"]
    grammar: string[];           // ["-를", "-아/어하다"]
  };
  
  // 翻譯
  locales: {
    [locale: string]: {
      sourceText: string;        // "你喜歡泡菜嗎？"
      chunkMeanings: {
        [chunkId: string]: string; // { "ko_n_001": "泡菜" }
      };
      grammarNote?: {
        title: string;
        content: string;         // HTML
      };
    };
  };
  
  audio?: string;                // "s01_001.mp3"
}
```

### 3. Course（課程）

```typescript
interface Course {
  id: string;                    // "course_survival"
  title: {
    [locale: string]: string;    // { "zh-TW": "生存韓語" }
  };
  description: {
    [locale: string]: string;
  };
  level: string;                 // "TOPIK_1"
  icon: string;                  // "✈️"
  units: Unit[];
}

interface Unit {
  id: string;                    // "unit_01_survival"
  title: { [locale: string]: string };
  sentenceIds: string[];         // 句子 ID 陣列
  totalSentences: number;
}
```

---

## 🔌 API 設計

### Firestore 查詢範例

#### 取得課程列表
```javascript
// GET /courses
const courses = await firestore
  .collection('courses')
  .where('targetLang', '==', 'ko')
  .get();
```

#### 取得句子（含翻譯）
```javascript
// GET /courses/{courseId}/sentences/{sentenceId}
const sentence = await firestore
  .collection('courses')
  .doc(courseId)
  .collection('sentences')
  .doc(sentenceId)
  .get();

// 句子包含 locales.zh-TW（預設翻譯）
// 其他翻譯按需載入
```

#### 取得 Chunks（本地優先）
```javascript
// 策略 1: 本地打包（推薦）
import chunksData from './assets/chunks_korean.json';
const chunks = chunksData; // 直接使用

// 策略 2: Firestore（按需）
const chunk = await firestore
  .collection('chunks')
  .doc(chunkId)
  .get();
```

#### 用戶進度
```javascript
// GET /users/{userId}/progress/{sentenceId}
const progress = await firestore
  .collection('users')
  .doc(userId)
  .collection('progress')
  .doc(sentenceId)
  .get();
```

---

## 🎮 核心功能實作建議

### 1. 句子渲染

```jsx
function SentenceCard({ sentenceId }) {
  const sentence = useSentence(sentenceId);
  const chunks = useChunks(sentence.chunkIds);
  const locale = useLocale(); // "zh-TW"
  
  return (
    <View>
      {/* 韓語原文 */}
      <Text style={styles.korean}>
        {sentence.targetText}
      </Text>
      
      {/* 詞塊分解 */}
      <View style={styles.breakdown}>
        {chunks.map(chunk => (
          <ChunkItem 
            key={chunk.id}
            chunk={chunk}
            meaning={sentence.locales[locale].chunkMeanings[chunk.id]}
          />
        ))}
      </View>
      
      {/* 翻譯 */}
      <Text style={styles.translation}>
        {sentence.locales[locale].sourceText}
      </Text>
      
      {/* 文法說明 */}
      {sentence.locales[locale].grammarNote && (
        <GrammarNote note={sentence.locales[locale].grammarNote} />
      )}
    </View>
  );
}
```

### 2. 離線快取策略

```javascript
// useSentences Hook
function useSentences(courseId) {
  return useQuery({
    queryKey: ['sentences', courseId],
    queryFn: async () => {
      // 1. 先檢查本地快取
      const cached = await AsyncStorage.getItem(`sentences_${courseId}`);
      if (cached) return JSON.parse(cached);
      
      // 2. 從 Firestore 載入
      const sentences = await fetchSentencesFromFirestore(courseId);
      
      // 3. 快取到本地
      await AsyncStorage.setItem(
        `sentences_${courseId}`,
        JSON.stringify(sentences)
      );
      
      return sentences;
    },
    staleTime: 1000 * 60 * 60 * 24, // 1 天
  });
}
```

### 3. Smart Glue 展示（可選）

```jsx
// 展示助詞變化（進階功能）
function ChunkWithGlue({ chunk, context }) {
  const glued = useSmartGlue(chunk, context);
  
  return (
    <View>
      <Text>{chunk.text}</Text>
      {glued !== chunk.text && (
        <Text style={styles.highlight}>
          → {glued}
        </Text>
      )}
    </View>
  );
}
```

---

## 📱 UI/UX 重點

### 設計原則

參考 [doc/content_concepts.md](../doc/content_concepts.md)：

1. **Emoji 視覺錨點**
   - 每個主題/句子配 Emoji
   - 提升記憶與辨識

2. **情境標籤**
   ```
   [🎭 韓劇名台詞] 不要走！
   [☕ 咖啡廳] 請給我冰美式
   [💼 職場] 我想辭職
   ```

3. **語氣指示**
   ```
   존댓말 (禮貌) → 粉色標籤
   반말 (隨興) → 藍色標籤
   ```

4. **進度視覺化**
   - 句子狀態：new, learning, review, mastered
   - 顏色編碼 + 進度條

### 關鍵畫面

#### 1. 學習畫面
- SentenceCard（主卡片）
- ChunkBreakdown（詞塊分解，可點擊）
- AudioPlayer（音頻播放）
- ActionButtons（我會了/再複習）

#### 2. 課程選擇
- CourseGrid（課程網格）
- 顯示：Icon, Title, Progress, Level
- Filter by: Level, Topic

#### 3. 詞彙複習
- ChunkList（詞彙列表）
- 按 lemma 分組
- 顯示所有型態（forms）

---

## 🧪 測試資料

### 範例句子（完整格式）

```json
{
  "id": "cafe_001",
  "source_lang": "ko",
  "index": 1,
  "targetText": "아이스 아메리카노 주세요.",
  "chunkIds": ["ko_adj_001", "ko_n_042", "ko_v_015"],
  "meta": {
    "level": "TOPIK_1",
    "tone": "polite",
    "type": "request",
    "topics": ["cafe", "ordering"],
    "grammar": ["-주세요"],
    "icon": "☕"
  },
  "locales": {
    "zh-TW": {
      "sourceText": "請給我一杯冰美式。",
      "chunkMeanings": {
        "ko_adj_001": "冰的",
        "ko_n_042": "美式咖啡",
        "ko_v_015": "請給"
      },
      "grammarNote": {
        "title": "禮貌請求",
        "content": "使用 <b>名詞 + 주세요</b> 表達禮貌請求。"
      }
    }
  },
  "audio": "cafe_001.mp3"
}
```

### 測試用資料位置

- **現有內容**: `content/production/ko/`
- **235 句 JSON 檔案**（可直接測試）
- **Manifest**: `content/production/ko/manifest.json`

---

## 🔧 開發環境設定

### Firebase 設定

```javascript
// firebase.config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  // 待提供
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
```

### 環境變數

```bash
# .env
FIREBASE_API_KEY=...
FIREBASE_AUTH_DOMAIN=...
FIREBASE_PROJECT_ID=...
```

---

## 📝 前端開發檢查清單

### Phase 1: 基礎架構（Week 1-2）
- [ ] 專案初始化（React Native / Flutter）
- [ ] Firebase 整合
- [ ] 基本導航架構
- [ ] 資料模型定義（TypeScript interfaces）
- [ ] API 層實作（Firestore queries）

### Phase 2: 核心功能（Week 3-4）
- [ ] SentenceCard 組件
- [ ] ChunkBreakdown 組件
- [ ] 課程列表畫面
- [ ] 句子學習畫面
- [ ] 離線快取實作

### Phase 3: 進階功能（Week 5-6）
- [ ] 用戶進度追蹤
- [ ] 音頻播放
- [ ] 複習系統（SRS）
- [ ] 收藏功能

### Phase 4: 優化（Week 7-8）
- [ ] 效能優化
- [ ] 離線體驗完善
- [ ] 錯誤處理
- [ ] 測試

---

## 🤝 後端協作

### 你（前端）負責
- UI/UX 實作
- 資料呈現邏輯
- 用戶互動
- 離線快取
- 進度追蹤

### 後端負責
- Chunks 提取與管理
- Firestore schema 建立
- 內容遷移
- Firebase rules 設定
- 音頻資源處理

### 協作介面
- **Firestore Collections** - 已定義（見 database_design.md）
- **資料格式** - 已固定（見 SCHEMA.md）
- **API 不需自己寫** - 直接用 Firebase SDK

---

## 📞 聯絡與支援

### 問題回報
- 架構問題 → 參考 `doc/database_design.md`
- 資料格式 → 參考 `SCHEMA.md`
- 內容相關 → 參考 `doc/content_inventory.md`

### 文檔位置
- **主要文檔**: `doc/` 目錄
- **測試資料**: `content/production/ko/`
- **工具腳本**: `tools/`（後端用，前端可忽略）

---

**建議**: 重新開始新專案 ✅  
**預估時間**: 8-10 週完成 MVP  
**技術難度**: 中等（Firebase 整合 + 離線快取）
