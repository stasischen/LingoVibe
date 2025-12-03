/*
 * ----------------------------------------------------------------------
 * CORE DATA STRUCTURE LingoVibe (FINAL SPEC)
 * ----------------------------------------------------------------------
 *
 * This data file utilizes the Append Mode (courseData.push()) and is designed
 * for Target Language (Korean) vs. Source Language (Traditional Chinese).
 * 本資料檔使用追加模式 (courseData.push())，設計用於目標語言 (韓文) 對 來源語言 (繁體中文)。
 *
 * --- SENTENCE OBJECT FIELDS / 句子物件欄位 ---
 * 1. id (Number): Unique ID (e.g. Vocab: 1-999; Grammar: 1001-1097).
 *    唯一 ID (例如：單字: 1-999; 文法: 1001-1097)。
 * 2. targetText (String): Target Language Sentence (Korean).
 *    目標語言句子 (韓文)。
 * 3. sourceText (String): Source Language Sentence (Traditional Chinese).
 *    來源語言句子 (繁體中文)。
 * 4. roman (String): Romanization (RETAINED).
 *    羅馬拼音 (保留)。
 * 5. learningTarget (Object): Core subject for filtering/card display.
 *    核心學習目標，用於篩選/卡片顯示。
 * - ko (String): Target keyword/pattern (e.g., '집' or 'N-입니다').
 *   目標關鍵字/句型 (例如：'집' 或 'N-입니다')。
 * - zh (String): Source translation of the pattern. (CURRENTLY: Chinese)
 *   句型來源翻譯 (目前：中文)。
 * 6. imageUrl (String): Visualization URL. (CURRENTLY: Use "" only).
 *    視覺化 URL (目前：僅使用 "")。
 * 7. grammarNote (Object): Detailed linguistic explanation (title/content).
 *    詳細語言解釋 (標題/內容)。
 * 8. segments (Array): Word-level breakdown (Punctuation must be in 'word' field).
 *    字詞級細分 (標點符號必須在 'word' 欄位中)。
 */

const courseData = [];
