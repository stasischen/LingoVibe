# LingoVibe v1.2 Database Schema & Architecture
**Version:** 1.2 (Multi-Language / Offline-First / Firebase NoSQL)
**Last Updated:** 2025-12-06

---

## 1. Core Philosophy (Design Principles)
1.  **Public Content / Private Progress Separation**: 
    * Content is static, read-only, and shared (Collection: `courses`).
    * User data is private, read-write, and synced (Collection: `users`).
2.  **Korean-Centric Segments**: 
    * Sentence segmentation (`segments`) follows **Korean Eojeol logic** (Spacing units). 
    * We do NOT create different segmentations for different user languages.
3.  **Lazy Localization**: 
    * Translations and explanations are stored in a `locales` map or sub-collection to allow on-demand loading.
4.  **Forward Compatibility**: 
    * Fields like `romanization`, `reading`, and `audio` are optional. If missing, the app handles them gracefully (e.g., fallback to browser TTS).

---

## 2. Public Content (Collection: `courses`)
**Access**: Read-Only for Client App.
**Path**: `courses/{courseId}/sentences/{sentenceId}`

### A. Document: Sentence Object (The Core Unit)

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | ✅ | Unique ID (e.g., `travel_001`). |
| `index` | Number | ✅ | Sorting order within a unit. |
| `targetText` | String | ✅ | The source sentence in the target language (Korean). |
| `audio` | String | ❌ | Path to MP3. If `null`, use Browser TTS. |
| `segments` | Array | ✅ | Structural breakdown of the sentence (See below). |
| `meta` | Object | ✅ | Tags for filtering/logic (See below). |
| `locales` | Map | ✅ | Translations keyed by ISO code (See below). |

#### 🔍 Detail: `segments` Array Structure
This array defines the "clickable chunks" in the UI.

```json
[
  {
    "word": "여권을",       // Display text (Surface form)
    "lemma": "여권",        // Dictionary form (For search/stats)
    "pos": "Noun",          // Part of Speech code (N, V, Adj, Prt)
    "romanization": "yeogwon", // (Optional) Pinyin / IPA / Romaji (Strongly recommended for Thai/Chinese/Japanese)
    "reading": null,        // (Optional) Furigana / Bopomofo / Hanja
    "icon": "🛂",           // (Optional) Emoji visual anchor
    "alignment": {          // (Optional) For Karaoke mode
      "start": 0.5, 
      "end": 1.2 
    }
  }
]
```

#### 🔍 Detail: `meta` Object Structure (Strict English Keys)
Used for programmatic filtering (e.g., "Show me all polite requests").

```json
{
  "level": "TOPIK_1",       // Difficulty: TOPIK_1 (KR), JLPT_N5 (JP), CEFR_A1 (EN/FR)
  "tone": "polite",         // Tone: polite, casual, formal_high
  "type": "command",        // Type: statement, question, command
  "topics": ["airport"],    // Context tags
  "grammar": ["imperative"] // Grammar tags
}
```

#### 🔍 Detail: `locales` Map Structure
Stores explanations for specific user languages.

```json
{
  "zh-TW": {
    "sourceText": "請出示護照。",
    "segmentMeanings": ["護照", "請給看"], // Must match segments length
    "grammarNote": {
      "title": "Request Pattern",
      "content": "Use <b>Noun + 주세요</b> to ask politely."
    }
  },
  "en-US": {
    "sourceText": "Please show me your passport.",
    "segmentMeanings": ["Passport", "Please show"],
    "grammarNote": { ... }
  }
}
```

## 3. Private User Data (Collection: `users`)
**Access**: Read-Write for Client App.
**Path**: `users/{userId}/progress/{courseId}`

### A. Document: Progress Map

```json
{
  "travel_001": {
    "status": "learning", // new, learning, review, mastered
    "interval": 1,        // Next review in X days
    "easeFactor": 2.5,    // SuperMemo-2 multiplier
    "dueDate": 1701820000000, // Timestamp
    "reps": 3             // Total reviews count
  },
  "travel_001_DICT": {    // Separate progress for Dictation Mode
    "status": "new",
    ...
  }
  }
}
```

## 4. Directory Structure & File Naming
To ensure the multi-language content is organized and scalable, we follow this strict directory structure.

### A. Root Directory
# LingoVibe v1.2 Database Schema & Architecture
**Version:** 1.2 (Multi-Language / Offline-First / Firebase NoSQL)
**Last Updated:** 2025-12-06

---

## 1. Core Philosophy (Design Principles)
1.  **Public Content / Private Progress Separation**: 
    * Content is static, read-only, and shared (Collection: `courses`).
    * User data is private, read-write, and synced (Collection: `users`).
2.  **Korean-Centric Segments**: 
    * Sentence segmentation (`segments`) follows **Korean Eojeol logic** (Spacing units). 
    * We do NOT create different segmentations for different user languages.
3.  **Lazy Localization**: 
    * Translations and explanations are stored in a `locales` map or sub-collection to allow on-demand loading.
4.  **Forward Compatibility**: 
    * Fields like `romanization`, `reading`, and `audio` are optional. If missing, the app handles them gracefully (e.g., fallback to browser TTS).

---

## 2. Public Content (Collection: `courses`)
**Access**: Read-Only for Client App.
**Path**: `courses/{courseId}/sentences/{sentenceId}`

### A. Document: Sentence Object (The Core Unit)

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | ✅ | Unique ID (e.g., `travel_001`). |
| `index` | Number | ✅ | Sorting order within a unit. |
| `targetText` | String | ✅ | The source sentence in the target language (Korean). |
| `audio` | String | ❌ | Path to MP3. If `null`, use Browser TTS. |
| `segments` | Array | ✅ | Structural breakdown of the sentence (See below). |
| `meta` | Object | ✅ | Tags for filtering/logic (See below). |
| `locales` | Map | ✅ | Translations keyed by ISO code (See below). |

#### 🔍 Detail: `segments` Array Structure
This array defines the "clickable chunks" in the UI.

```json
[
  {
    "word": "여권을",       // Display text (Surface form)
    "lemma": "여권",        // Dictionary form (For search/stats)
    "pos": "Noun",          // Part of Speech code (N, V, Adj, Prt)
    "romanization": "yeogwon", // (Optional) Pinyin / IPA / Romaji (Strongly recommended for Thai/Chinese/Japanese)
    "reading": null,        // (Optional) Furigana / Bopomofo / Hanja
    "icon": "🛂",           // (Optional) Emoji visual anchor
    "alignment": {          // (Optional) For Karaoke mode
      "start": 0.5, 
      "end": 1.2 
    }
  }
]
```

#### 🔍 Detail: `meta` Object Structure (Strict English Keys)
Used for programmatic filtering (e.g., "Show me all polite requests").

```json
{
  "level": "TOPIK_1",       // Difficulty: TOPIK_1 (KR), JLPT_N5 (JP), CEFR_A1 (EN/FR)
  "tone": "polite",         // Tone: polite, casual, formal_high
  "type": "command",        // Type: statement, question, command
  "topics": ["airport"],    // Context tags
  "grammar": ["imperative"] // Grammar tags
}
```

#### 🔍 Detail: `locales` Map Structure
Stores explanations for specific user languages.

```json
{
  "zh-TW": {
    "sourceText": "請出示護照。",
    "segmentMeanings": ["護照", "請給看"], // Must match segments length
    "grammarNote": {
      "title": "Request Pattern",
      "content": "Use <b>Noun + 주세요</b> to ask politely."
    }
  },
  "en-US": {
    "sourceText": "Please show me your passport.",
    "segmentMeanings": ["Passport", "Please show"],
    "grammarNote": { ... }
  }
}
```

## 3. Private User Data (Collection: `users`)
**Access**: Read-Write for Client App.
**Path**: `users/{userId}/progress/{courseId}`

### A. Document: Progress Map

```json
{
  "travel_001": {
    "status": "learning", // new, learning, review, mastered
    "interval": 1,        // Next review in X days
    "easeFactor": 2.5,    // SuperMemo-2 multiplier
    "dueDate": 1701820000000, // Timestamp
    "reps": 3             // Total reviews count
  },
  "travel_001_DICT": {    // Separate progress for Dictation Mode
    "status": "new",
    ...
  }
  }
}
```

## 4. Directory Structure & File Naming
To ensure the multi-language content is organized and scalable, we follow this strict directory structure.

### A. Root Directory
`content/` is the main warehouse.

### B. High-Level Separation
*   **`content/staging/`**: The "Workshop". Place for raw AI outputs and files pending validation.
*   **`content/production/`**: The "Showroom". Only verified, error-free JSON files go here. The App reads from here.

### B. Hierarchy
`content/{target_language_code}/{level}/{category}/{topic_name}.json`

*   **target_language_code**: ISO 639-1 code (e.g., `ko`).
*   **level**: Difficulty Level (e.g., `A1`, `A2`, `TOPIK_1`).
*   **category**: Broad category (e.g., `travel`).
*   **topic_name**: Specific unit (e.g., `airport_arrival`).

### C. Example
```text
content/
  ├── staging/
  │    └── ko/
  │         ├── A1/
  │         │    └── travel/
  │         │         └── airport_arrival.json
  │         └── B1/
  │              └── ...
```

## 5. Scalability & Level Expansion
To add higher levels (Introduction of A2, B1, etc.):

1.  **Directory**: Simply create the new level folder (e.g., `content/ko/B1/`).
2.  **Schema**: The `meta.level` field supports any string (e.g., "TOPIK_2", "JLPT_N4").
3.  **Pipeline**: When running Stage 1, change the `{{Level}}` variable in the prompt.

## 6. Assets & Media Organization
To avoid directory clutter, binary assets (images, audio) are stored separately from JSON data.

*   **Root**: `assets/`
*   **Audio**: `assets/audio/{lang_code}/{filename}.mp3`
*   **Images**: `assets/images/{filename}.png`

**Constraint**: The `audio` field in JSON should store the **relative path** or **filename**.
*   *Recommended*: Store just filename (e.g., `apple.mp3`) if the App knows to look in `assets/audio/{lang}/`.
*   *Alternative*: Store relative path (e.g., `audio/ko/apple.mp3`). **(Current Choice: Filename only)**.

## 7. App Integration Interface
The Client App (Mobile/Web) should interact with this repository as follows:

1.  **Source of Truth**: Read ONLY from `content/production/`.
2.  **Discovery**:
    *   **Option A (FileSystem)**: Recursively scan `content/production/` to build the catalog.
    *   **Option B (Manifest)**: We recommend generating a `manifest.json` at the root of `content/production/` during the build process.
3.  **Asset Loading**:
    *   When a JSON references `"audio": "hello.mp3"`, the App resolves it to `assets/audio/{lang}/hello.mp3`.

## 8. Firebase Synchronization Strategy (Future)
Since the App will eventually use **Firebase Firestore**, this repository serves as the **Content Management System (CMS)**.

### A. The "Sync" Concept
We do not manually edit Firestore. We edit JSON files here, valid them, and then "Push" them to Firebase.

`Local JSON (Production)` -> **Admin Script** -> `Firestore (Collection: courses)`

### B. Mapping Rule
*   **File**: `content/production/ko/travel/airport_arrival.json`
*   **Firestore Document**: `courses/airport_arrival` (The `id` field in JSON becomes the Doc ID).

### C. Deployment Workflow (Draft)
1.  **Generate**: Agents create content in `staging/`.
2.  **Validate**: `validate_json.js` ensures correctness.
3.  **Merge**: Move to `production/`.
4.  **Deploy**: Run a future script (e.g., `npm run deploy-firebase`) which reads all JSONs in `production/` and updates Firestore.
