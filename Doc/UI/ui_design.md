# UI Design Guidelines: LingoVibe Korean Learning

> Version: 1.0 | Last Updated: 2024-12-07

---

## 1. Word Detail Card (單字卡)

### Current Fields
| Field | Source | Example |
|-------|--------|---------|
| word | `segment.word` | 학생 |
| pronunciation | `segment.pronunciation` | 학쌩 |
| romanization | `segment.romanization` | hakssaeng |
| meaning | `locale.segmentMeanings[]` | 學生 |
| icon | `segment.icon` | 🎓 |

### New Field: Hanja (漢字)
| Field | Source | Example |
|-------|--------|---------|
| hanja | `segment.reading` | 學生 |

---

## 2. Hanja Display Options

### Selected Design: Inline Stack (Option A)
直接在單字卡內顯示 Hanja，採用垂直堆疊方式 (`word` > `hanja` > `meaning`)。

```
┌─────────────────────────────────────┐
│ 🎓  학생                            │
│                                     │
│     hakssaeng                       │
│     ─────────────────               │
│     漢 學生                         │  ← Hanja
│     中 學生                         │  ← zh-TW meaning
└─────────────────────────────────────┘
```

**Reasoning**: 已經由 Prototype 驗證不影響閱讀動線，對漢字文化圈學習者 (TW/HK/JP) 有極大幫助。
**Status**: [Prototype Verified] (See `preview_hanja.html`)
*(Rejected Options: Toggle Mode, Tooltip)*



## 3. Course Navigation Structure

根據 Syllabus 設計三層架構：

```
Part (主題區)
 └── Course / Module (課程)
      └── Unit (單元)
           └── Item (內容項目)
```

### Home Screen: Dual Experience Strategy

為了滿足不同年齡層與學習動機的使用者，我們將採用 **"雙模式 (Dual Mode)"** 策略。App 在 Onboarding (首次開啟) 時讓使用者選擇風格，後續也可在設定中切換。

#### Mode A: Adult / Serious Learner (成人模式)
*   **Base Design**: `ui_concept_v1_adult.html` (Cyber/Dark)
*   **Philosophy**: "Efficiency & Structure"
*   **Layout**:
    *   **Part 0**: Carousel (Quick access to phrasebooks).
    *   **Part A/B**: Vertical Module List (Clear progress tracking).
*   **Vibe**: Professional, sleek, high-info density.

#### Mode B: Child / Casual Learner (兒童/趣味模式)
*   **Base Design**: `ui_concept_v3_gamified.html` (Gamified/Path)
*   **Philosophy**: "Engagement & Fun"
*   **Layout**:
    *   **Unilinear Path**: S-shaped map (Candy Crush / Duolingo style).
    *   **Gamification**: Big buttons, treasure chests, boss levels.
*   **Vibe**: Vibrant, playful, simplified navigation.

*(Note: Data structure remains identical for both modes; only the visualization layer changes.)*

---

### Reference Prototypes
*   **Adult Mode**: `doc/UI/ui_concept_v1_adult.html`
*   **Child Mode**: `doc/UI/ui_concept_v3_gamified.html`
*(Other concepts v2/v4 are archived for reference)*

---

### Course Detail Screen

點擊某個 Course/Module 後：

```
┌─────────────────────────────────────────────────┐
│  ← 返回                     Survival Korean     │
├─────────────────────────────────────────────────┤
│                                                 │
│  進度: 3/5 Units                                │
│  ████████░░░░░░ 60%                            │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │ ✅ Unit 01: Survival Basics               │  │
│  │    네, 아니요, 감사합니다                   │  │
│  │    22/22 ✓                                │  │
│  └───────────────────────────────────────────┘  │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │ ✅ Unit 02: Airport & Wifi                │  │
│  │    와이파이, 유심, 데이터                   │  │
│  │    22/22 ✓                                │  │
│  └───────────────────────────────────────────┘  │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │ 🔵 Unit 03: Taxi & Subway                 │  │
│  │    가주세요, 여기요, 카드                   │  │
│  │    15/22 ⏳                                │  │
│  └───────────────────────────────────────────┘  │
│                                                 │
│  ┌───────────────────────────────────────────┐  │
│  │ ⚪ Unit 04: Convenience Store             │  │
│  │    1+1, 편의점, 맥주                       │  │
│  │    0/22                                   │  │
│  └───────────────────────────────────────────┘  │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 4. Unit Learning Flow

進入 Unit 後的學習流程：

```
┌──────────────────────────────────────────────────┐
│                                                  │
│                 Unit 01: Survival                │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │                                            │  │
│  │     김치를 좋아해요?                        │  │
│  │                                            │  │
│  │         네, 좋아해요.                       │  │
│  │                                            │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
│  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐    │
│  │김치 │  │를   │  │좋아 │  │해요 │  │?   │    │
│  │🥬   │  │     │  │❤️   │  │     │  │    │    │
│  └─────┘  └─────┘  └─────┘  └─────┘  └─────┘    │
│                                                  │
│         ← Tap word for details →                 │
│                                                  │
│  ┌────────────────────────────────────────────┐  │
│  │ 🔊 播放  │  📖 文法  │  ✏️ 練習           │  │
│  └────────────────────────────────────────────┘  │
│                                                  │
│              [1/22]          →                   │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 5. Word Detail Modal

點擊單字後顯示詳細資訊：

```
┌──────────────────────────────────────┐
│           🥬 김치                     │
│                                      │
│  ┌────────────────────────────────┐  │
│  │ 韓  gimchi                     │  │
│  │ 漢  —                          │  │
│  │ 中  泡菜                        │  │
│  │ 詞  名詞 (Noun)                 │  │
│  └────────────────────────────────┘  │
│                                      │
│           [🔊 播放]                   │
│                                      │
└──────────────────────────────────────┘
```

**有 Hanja 時**:
```
┌──────────────────────────────────────┐
│           🎓 학생                     │
│                                      │
│  ┌────────────────────────────────┐  │
│  │ 韓  hakssaeng                  │  │
│  │ 漢  學生                        │  │  ← Hanja
│  │ 中  學生                        │  │
│  │ 詞  名詞 (Noun)                 │  │
│  └────────────────────────────────┘  │
│                                      │
│           [🔊 播放]                   │
│                                      │
└──────────────────────────────────────┘
```

---

## 6. Grammar Note Display

顯示 `grammarNote` 內容：

```
┌──────────────────────────────────────────────────┐
│  📖 肯定回答                                      │
├──────────────────────────────────────────────────┤
│                                                  │
│  <b>네</b> (是的/對) 用於同意對方的提問。           │
│                                                  │
│  例句:                                           │
│  A: 김치를 좋아해요?                              │
│  B: 네, 좋아해요.                                 │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 7. Progress Tracking

### Data Model
```typescript
interface UserProgress {
  courseId: string;         // "course_survival"
  unitId: string;           // "unit_01_survival"
  itemsCompleted: string[]; // ["s01_001", "s01_002", ...]
  lastAccessed: Date;
  score: number;            // 0-100
}
```

### Visual Indicators
| Status | Icon | Color |
|--------|------|-------|
| Completed | ✅ | Green |
| In Progress | 🔵 | Blue |
| Not Started | ⚪ | Gray |
| Locked | 🔒 | Dark Gray |

---

## 8. Responsive Design

### Mobile (< 768px)
- 單欄佈局
- 底部導航
- 側滑手勢

### Tablet (768px - 1024px)
- 雙欄佈局（課程列表 + 內容）
- 側邊導航

### Desktop (> 1024px)
- 三欄佈局
- 固定側邊欄

---

## 9. Color Palette

| Purpose | Light | Dark |
|---------|-------|------|
| Primary | #4A90D9 | #5BA3EC |
| Success | #34C759 | #30D158 |
| Warning | #FF9500 | #FFB340 |
| Error | #FF3B30 | #FF453A |
| Background | #FFFFFF | #1C1C1E |
| Card | #F5F5F7 | #2C2C2E |
| Text | #1C1C1E | #FFFFFF |

---

## 10. Implementation Priority

| Phase | Feature | Effort |
|-------|---------|--------|
| 1 | Home Screen with Course List | Medium |
| 1 | Unit Learning Flow | Medium |
| 2 | Word Detail Modal with Hanja | Low |
| 2 | Progress Tracking | Medium |
| 3 | Settings (Hanja toggle) | Low |
| 3 | Review & Practice Mode | High |

---

## Appendix: Data Mapping

### From JSON to UI

```
manifest.json
 └── courses[]
      └── unit_01_survival.json
           └── items[]
                ├── targetText → 主要顯示
                ├── segments[] → 單字拆解
                │    ├── word → 單字
                │    ├── reading → Hanja (if exists)
                │    ├── pronunciation → 發音
                │    └── icon → 圖標
                └── locales.zh-TW
                     ├── sourceText → 翻譯
                     ├── segmentMeanings[] → 單字翻譯
                     └── grammarNote → 文法說明
```
