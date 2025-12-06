# Frontend Developer Handover Guide
**Version:** 1.0
**Context:** Implementing the new "Dual Experience" UI and Hanja support.

---

## 1. Deliverables Checklist (`doc/UI/`)

| File | Type | Purpose |
| :--- | :--- | :--- |
| `ui_concept_v1_adult.html` | Prototype | **Adult Mode** Home Screen (The new `index.html` structure for adults). |
| `ui_concept_v3_gamified.html` | Prototype | **Child Mode** Home Screen (Alternative view for kids). |
| `component_hanja_card.html` | Logic Demo | Demonstrates how to render the **Hanja (Inline Stack)** component. |
| `ui_design.md` | Spec | Full design specifications and decision log. |

---

## 2. Integration Strategy

The goal is to replace the current simple `index.html` list with a rich **Home Screen** that routes to the existing "Learning Activity" pages (`review.html`, `di.html`).

### A. New Architecture Flow
```mermaid
graph TD
    Splash[Splash / Mode Select] -->|Choice stored in LocalStorage| Home
    Home -->|If Mode = Adult| ViewAdult[Adult Home (v1)]
    Home -->|If Mode = Child| ViewChild[Child Home (v3)]

    ViewAdult -->|Select Unit| Activity[Existing review.html]
    ViewChild -->|Select Unit| Activity[Existing review.html]
```

### B. Shared State Implementation
Add a new field to `appConfig` or `userSettings`:

```javascript
// js/config.js
ui_mode: 'adult' // or 'child'
```

### C. Implementation Steps

1.  **Hanja Support (Immediate)**:
    *   Update the `renderWord()` or segment rendering logic in `templates.js` / `ui_manager.js`.
    *   Refer to `component_hanja_card.html` lines ~300 for the specific HTML structure (Inline Stack).
    *   **Rule**: Only render the Hanja div if `segment.reading` exists.

2.  **Home Screen Revamp**:
    *   Use `ui_concept_v1_adult.html` as the base markup for the main course list.
    *   Map the existing `courses` JSON data to these cards.
    *   **Child Mode**: Can be a "Phase 2" feature if time is tight, but the architecture (Dual Mode) should be set up now.

---

## 3. Dependencies

### Fonts (Google Fonts)
Please add these to `styles/main.css` or `index.html` head.

*   **Adult Mode**: `Inter`, `Noto Sans TC`
*   **Child Mode**: `Nunito` (Rounded), `Noto Sans KR` (Black weight)
*   **Minimal Variant (Optional)**: `Outfit`, `Noto Serif TC` (Polite/Formal)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Noto+Sans+TC:wght@400;700&family=Nunito:wght@700;800&display=swap');
```

---

## 4. Key CSS Variables
To maintain consistency between modes, map these semantic variables:

| Variable | Adult (v1) | Child (v3) |
| :--- | :--- | :--- |
| `--bg-main` | `#0f172a` (Dark) | `#dff6ff` (Sky Blue) |
| `--color-primary` | `#38bdf8` (Blue) | `#58cc02` (Green) |
| `--card-radius` | `16px` | `24px` |

---

## 5. Mockup Usage Notes
*   **Icons**: The prototypes use Unicode Emojis (e.g., ✈️, 🎓) for simplicity. You may replace them with SVG assets (FontAwesome / Heroicons) for production.
*   **Images**: Placeholder images are from Unsplash. Please replace with local assets in `assets/images/`.
