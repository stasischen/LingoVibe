# 資料庫架構設計

**技術選型**: Firebase Firestore + 本地儲存  
**設計原則**: 離線優先、最小讀取、靈活擴展  
**更新日期**: 2025-12-07

---

## 1. 核心架構

### 1.1 混合儲存策略

```
📱 App 本地（打包在 Bundle）
├── chunks.json (150 KB)        ← 詞彙庫
├── sentences_core.json (50 KB) ← 核心句子
└── grammar_rules.json (20 KB)  ← 文法規則

☁️ Firestore（雲端按需）
├── /sentences/                 ← 完整句子庫
├── /translations/              ← 多語言翻譯
└── /users/                     ← 用戶資料

💾 用戶本地快取（AsyncStorage）
└── 已下載的課程包 + 進度資料
```

**為何混合？**
| 純本地 | 純 Firestore | 混合（推薦）|
|--------|-------------|-----------|
| 成本 $0 | 成本 $$$ | 成本 $0-5 |
| 更新困難 | 即時更新 | 靈活更新 |
| 離線 ✅ | 離線 🟡 | 離線 ✅ |
| 體積大 | 體積小 | 平衡 ✅ |

---

## 2. Firestore Collection 結構

### 2.1 Courses（課程索引）

```
/courses/{courseId}
```

**範例文檔**: `/courses/korean`

```json
{
  "id": "korean",
  "targetLang": "ko",
  "title": "Korean Language",
  "description": "Learn Korean with LingoBlocks",
  "sortOrder": 1,
  "unitCount": 12,
  "totalSentences": 235,
  "icon": "🇰🇷",
  "createdAt": Timestamp,
  "updatedAt": Timestamp
}
```

---

### 2.2 Sentences（句子庫）

```
/courses/{courseId}/sentences/{sentenceId}
```

**範例文檔**: `/courses/korean/sentences/s01_001`

```json
{
  "id": "s01_001",
  "targetLang": "ko",
  "index": 1,
  
  // 完整句子
  "text": "김치를 좋아해요? 네, 좋아해요.",
  "audioUrl": "gs://lingovibe/audio/ko/s01_001.mp3",
  
  // Metadata
  "level": "TOPIK_1",
  "contextType": "dialogue",
  "tone": "polite",
  "type": "question_answer",
  "icon": "🥬",
  
  // Tags（用於篩選）
  "tags": ["preference", "food", "-를", "-아/어하다"],
  
  // Grammar
  "grammar": ["-를", "-아/어하다"],
  "soundRules": [],
  
  // 預設翻譯（嵌入，避免額外讀取）
  "defaultLocale": "zh-TW",
  "translationText": "你喜歡泡菜嗎？是的，喜歡。",
  "grammarNote": {
    "title": "表達喜好",
    "content": "<b>좋아하다</b> = 喜歡"
  },
  
  // Chunk 參照
  "chunkIds": ["ko_n_042", "ko_v_108", "punct_qm", ...],
  
  // 時間戳
  "createdAt": Timestamp,
  "updatedAt": Timestamp
}
```

**欄位說明**：
- `chunkIds`: 參照本地 chunks（重組用）
- `defaultLocale` + `translationText`: 主要市場翻譯嵌入（省讀取）
- `tags`: 合併 topics + grammar（簡化查詢）

**大小估算**: ~1.5 KB/句

---

### 2.3 Translations（翻譯子集合）

```
/courses/{courseId}/sentences/{sentenceId}/translations/{locale}
```

**範例文檔**: `/courses/korean/sentences/s01_001/translations/en-US`

```json
{
  "locale": "en-US",
  "text": "Do you like kimchi? Yes, I like it.",
  "segmentMeanings": ["kimchi", "like", "?", "yes", ",", "like", "."],
  "grammarNote": {
    "title": "Expressing Preferences",
    "content": "<b>좋아하다</b> = to like"
  },
  "createdAt": Timestamp
}
```

**何時使用**：
- 嵌入：主要市場翻譯（zh-TW for 台灣 App）
- Subcollection：其他語言（en, ja, es）按需載入

**大小估算**: ~0.8 KB/翻譯

---

### 2.4 Chunks（全域詞彙庫）

> ⚠️ **Chunks 儲存在本地，不在 Firestore**

**本地檔案**: `app/assets/chunks_korean.json`

```json
{
  "version": "1.2.0",
  "targetLang": "ko",
  "chunks": [
    {
      "id": "ko_n_042",
      "targetLang": "ko",
      
      // 文字
      "text": "김치",
      "lemma": "김치",
      
      // 語言學資訊
      "pos": "Noun",
      "pronunciation": "김치",
      "romanization": "gimchi",
      "reading": null,
      
      // 視覺
      "icon": "🥬",
      
      // 預計算的粘合形式（韓語特有）
      "forms": {
        "subject": "김치가",
        "object": "김치를",
        "topic": "김치는"
      },
      
      // 使用統計
      "usageCount": 15
    }
  ]
}
```

**為何本地？**
- ✅ Chunks 幾乎不變（核心詞彙）
- ✅ 避免每次讀取都查 Firestore（省成本）
- ✅ 離線可用
- ✅ 隨 App 更新一起更新

**大小**: ~500 chunks × 300 bytes = **150 KB**

---

### 2.5 Users（用戶資料）

```
/users/{userId}
```

**Profile**:
```json
{
  "uid": "user123",
  "email": "user@example.com",
  "displayName": "學習者",
  "targetLang": "korean",
  "uiLang": "zh-TW",
  "subscription": "premium",
  "createdAt": Timestamp
}
```

**Progress（進度子集合）**:
```
/users/{userId}/progress/{sentenceId}
```

```json
{
  "sentenceId": "s01_001",
  "completed": true,
  "masteryLevel": 3,  // 1-5
  "lastReviewed": Timestamp,
  "reviewCount": 5
}
```

**Favorites（收藏）**:
```
/users/{userId}/favorites/{sentenceId}
```

```json
{
  "sentenceId": "s01_001",
  "note": "重要句型",
  "createdAt": Timestamp
}
```

---

## 3. 索引設計

### 3.1 Firestore Indexes

```javascript
// sentences collection
{
  collectionGroup: "sentences",
  fields: [
    { fieldPath: "level", order: "ASCENDING" },
    { fieldPath: "tags", arrayConfig: "CONTAINS" }
  ]
}

// 複合索引
{
  collectionGroup: "sentences",
  fields: [
    { fieldPath: "targetLang", order: "ASCENDING" },
    { fieldPath: "level", order: "ASCENDING" },
    { fieldPath: "index", order: "ASCENDING" }
  ]
}
```

### 3.2 本地索引（App 內建）

```javascript
// Chunk 快速查找（HashMap）
const chunkMap = new Map();
chunks.forEach(chunk => {
  chunkMap.set(chunk.id, chunk);
});

// O(1) 查找
const chunk = chunkMap.get("ko_n_042");
```

---

## 4. 查詢模式

### 4.1 取得單元所有句子

```javascript
// Firestore
const sentencesRef = db
  .collection('courses/korean/sentences')
  .where('level', '==', 'TOPIK_1')
  .orderBy('index')
  .limit(50);

const snapshot = await sentencesRef.get();

// 讀取次數: 50 reads
// 成本: $0.003
```

### 4.2 依標籤篩選

```javascript
const sentencesRef = db
  .collection('courses/korean/sentences')
  .where('tags', 'array-contains', '#Travel')
  .where('level', '==', 'TOPIK_1')
  .limit(20);

// 讀取: 20 reads
// 成本: $0.0012
```

> ⚠️ **Firestore 限制**: 每查詢只能有 1 個 `array-contains`  
> 多標籤篩選需客戶端過濾

### 4.3 載入替代翻譯

```javascript
// 預設翻譯已嵌入，無需額外讀取
const sentence = await db
  .doc('courses/korean/sentences/s01_001')
  .get();

console.log(sentence.data().translationText); // "你喜歡泡菜嗎？"

// 需要英語版本？
const enTrans = await db
  .doc('courses/korean/sentences/s01_001/translations/en-US')
  .get();

// 額外 +1 read
```

### 4.4 離線模式（下載整個單元）

```javascript
// 一次性下載，存入本地
const unitRef = db
  .collection('courses/korean/sentences')
  .where('level', '==', 'TOPIK_1')
  .orderBy('index');

const snapshot = await unitRef.get();

// 存入 AsyncStorage
const offlineData = snapshot.docs.map(doc => doc.data());
await AsyncStorage.setItem(
  'unit_topik1',
  JSON.stringify(offlineData)
);

// 後續完全離線使用，0 額外讀取
```

---

## 5. 容量與成本

### 5.1 儲存容量

| 資料類型 | Firestore | 本地 | 總計 |
|---------|-----------|------|------|
| Chunks | 0 KB | 150 KB | 150 KB |
| Sentences (235) | 350 KB | 50 KB (核心) | 400 KB |
| Translations (zh-TW) | 0 KB (嵌入) | 40 KB | 40 KB |
| Translations (en, ja) | 160 KB | 0 KB | 160 KB |
| **總計** | **510 KB** | **240 KB** | **750 KB** |

**對比原始 JSON**: 710 KB → 750 KB（+5.6%）

> 💡 容量稍增，但換來：離線優先 + 即時更新 + 多語言靈活

### 5.2 Firestore 成本（月活 10,000 用戶）

**讀取需求**：
```
新用戶首次載入:
- 下載 50 句: 50 reads
- 2,000 新用戶/月 = 100K reads

學習進度同步:
- 每天 5 reads × 10,000 用戶 × 30 天 = 1.5M reads

切換語言:
- 100 reads × 500 用戶 = 50K reads

總計: ~1.65M reads/月
```

**成本計算**：
```
Firestore 讀取: 1.65M × $0.06/100K = $0.99
儲存: 510 KB × $0.18/GB = $0.00
總成本: ~$1/月
```

> ✅ 完全在免費額度內（50K reads/day = 1.5M/month）

---

## 6. Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // 公開讀取內容
    match /courses/{course}/sentences/{sentence} {
      allow read: if true;
      allow write: if request.auth != null 
                   && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // 翻譯同樣公開
    match /courses/{course}/sentences/{sentence}/translations/{locale} {
      allow read: if true;
      allow write: if request.auth != null 
                   && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // 用戶資料（私有）
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      // 進度與收藏
      match /progress/{sentId} {
        allow read, write: if request.auth.uid == userId;
      }
      
      match /favorites/{sentId} {
        allow read, write: if request.auth.uid == userId;
      }
    }
  }
}
```

---

## 7. 資料同步策略

### 7.1 冷啟動（首次安裝）

```javascript
1. 載入本地 chunks (150 KB) - 立即可用
2. 背景下載核心句子 (50 句) - 展示基礎課程
3. 用戶選擇課程 → 下載對應單元
4. 存入本地快取 → 離線可用
```

### 7.2 熱啟動（後續使用）

```javascript
1. 從快取載入 - 0 網路請求
2. 背景檢查更新 - 不阻塞 UI
3. 有新內容 → 提示下載
```

### 7.3 版本管理

```javascript
// Firestore config collection
/config/version
{
  chunks: "1.2.0",
  content: "2.5.0",
  lastUpdated: Timestamp
}

// App 啟動檢查
const cloudVer = await db.doc('config/version').get();
if (cloudVer.data().content > localVersion) {
  showUpdateBanner("有新課程可用！");
}
```

---

## 8. 遷移腳本

### 8.1 JSON → Firestore

```javascript
// tools/migrate_to_firestore.js

const admin = require('firebase-admin');
const fs = require('fs');

admin.initializeApp({
  credential: admin.credential.cert('serviceAccountKey.json')
});

const db = admin.firestore();

async function migrateContent() {
  const files = [
    'content/production/ko/course_survival/unit_01_survival.json',
    // ... 其他檔案
  ];
  
  for (const file of files) {
    const content = JSON.parse(fs.readFileSync(file, 'utf8'));
    
    for (const item of content) {
      // 上傳句子
      await db
        .doc(`courses/korean/sentences/${item.id}`)
        .set({
          id: item.id,
          text: item.targetText,
          chunkIds: extractChunkIds(item.segments),
          level: item.meta.level,
          tags: [...item.meta.topics, ...item.meta.grammar],
          defaultLocale: 'zh-TW',
          translationText: item.locales['zh-TW'].sourceText,
          grammarNote: item.locales['zh-TW'].grammarNote
        });
      
      // 如果有其他翻譯
      for (const [locale, trans] of Object.entries(item.locales)) {
        if (locale !== 'zh-TW') {
          await db
            .doc(`courses/korean/sentences/${item.id}/translations/${locale}`)
            .set({
              locale: locale,
              text: trans.sourceText,
              segmentMeanings: trans.segmentMeanings,
              grammarNote: trans.grammarNote
            });
        }
      }
    }
  }
  
  console.log('Migration complete!');
}

migrateContent();
```

---

## 9. 監控與優化

### 9.1 關鍵指標

```javascript
// Firebase Analytics
logEvent('content_load', {
  source: 'firestore' | 'cache',
  duration_ms: 1250,
  sentence_count: 50
});

logEvent('firestore_read', {
  collection: 'sentences',
  read_count: 50,
  estimated_cost: 0.003
});
```

### 9.2 優化建議

**如果成本過高**:
1. 增加本地預裝內容（減少雲端讀取）
2. 延長快取時間
3. 實作增量更新（只下載變更部分）

**如果速度慢**:
1. 預載入下一單元（背景下載）
2. 壓縮 Firestore 文檔（移除冗餘欄位）
3. CDN 加速（音頻檔案）

---

**文件狀態**: ✅ 已完成  
**實作狀態**: 待開發  
**相關文件**: `refactoring_plan.md`
