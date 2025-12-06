// ui_adapter.js - Prototype Adapter (v2.7 - ROBUST UI)
// Maps existing Core logic to the new Dashboard UI

// 0. FETCH INTERCEPTOR
const originalFetch = window.fetch;
window.fetch = function (url, options) {
    let finalUrl = url;
    if (typeof url === 'string' && url.startsWith('content/')) {
        finalUrl = '../../' + url;
    }
    return originalFetch(finalUrl, options);
};

// 1. Override Init
const originalInit = UIManager.init;
UIManager.init = function () {
    this.renderIcons();
    this.injectModalHTML();

    // Force Hide Settings
    const loopHider = setInterval(() => {
        const settingsModal = document.getElementById('settingsModal');
        if (settingsModal) {
            settingsModal.style.display = 'none';
            settingsModal.style.visibility = 'hidden';
            settingsModal.classList.remove('show');
            clearInterval(loopHider);
        }
    }, 100);

    document.body.style.overflow = 'auto';
};

// --- HELPER: DEBUG UI ---
// Defined outside to be callable anytime
function initDebugUI() {
    let debugPanel = document.getElementById('protoDebug');
    if (debugPanel) return; // Already exists

    debugPanel = document.createElement('div');
    debugPanel.id = 'protoDebug';
    debugPanel.style.cssText = "background:#222; color:#0f0; padding:10px; font-family:monospace; margin-bottom:10px; font-size:12px; white-space:pre-wrap; max-height: 150px; overflow-y:auto; border-bottom:1px solid #444; position:relative; z-index:9999;";

    // Add to body or container
    const container = document.querySelector('.app-container');
    if (container) {
        container.prepend(debugPanel);
    } else {
        document.body.prepend(debugPanel);
    }

    // HANJA DEMO BUTTON
    const btn = document.createElement('button');
    btn.id = 'btnHanjaDemo';
    btn.textContent = "Test Hanja Card";
    btn.style.cssText = "display:block; margin-bottom:5px; padding:4px 12px; background:#38bdf8; border:none; border-radius:4px; color:#0f172a; cursor:pointer; font-weight:bold;";
    btn.onclick = () => UIManager.renderHanjaDemo();

    debugPanel.appendChild(btn);

    // Initial Log
    const logDiv = document.createElement('div');
    logDiv.id = 'protoDebugLog';
    debugPanel.appendChild(logDiv);

    window.logToProto = (msg) => {
        logDiv.textContent += msg + "\n";
        console.log("[Proto]", msg);
    };
}


// 2. Dashboard Logic
UIManager.renderDashboard = function (courseData) {
    const log = window.logToProto || console.log;

    log(`Render called. Data type: ${typeof courseData}`);

    if (!courseData || !Array.isArray(courseData) || courseData.length === 0) {
        log("ERROR: CourseData is empty or invalid.");
        return;
    }

    // Normalizing Data Structure
    const validCats = courseData.map(c => {
        if (!c || typeof c !== 'object') return null;
        return {
            id: c.category || 'Unknown',
            name: c.category || 'Unknown',
            units: c.units || []
        };
    }).filter(x => x !== null);

    log(`Normalized ${validCats.length} categories.`);

    // A. Hook (Survival / Culture)
    const hookContainer = document.querySelector('.hook-scroller');
    if (hookContainer) {
        hookContainer.innerHTML = '';

        const hookData = validCats.filter(cat => {
            const name = cat.name.toLowerCase();
            return name.includes('survival') || name.includes('culture');
        });

        hookData.forEach(cat => {
            const name = cat.name.toLowerCase();
            const isSurvival = name.includes('survival');

            const bgGradient = isSurvival ? 'linear-gradient(45deg, #FF6B6B, #556270)' : 'linear-gradient(45deg, #8E2DE2, #4A00E0)';
            const badgeClass = isSurvival ? 'survival' : 'k-culture';
            const badgeText = isSurvival ? 'Survival' : 'Culture';
            const title = isSurvival ? 'Survival<br>Korean' : 'K-Culture<br>& Media';

            let desc = cat.name;
            if (isSurvival) desc = 'Essential phrases for airport, taxi, and emergencies.';
            else desc = 'Slang, K-Pop terms, and drama lines.';

            let total = cat.units.length;
            let completed = 0;
            const percent = total > 0 ? (completed / total) * 100 : 0;

            const card = document.createElement('div');
            card.className = 'hook-card';
            card.onclick = () => UIManager.expandModule(cat);

            card.innerHTML = `
                <div class="hook-bg" style="background: ${bgGradient};"></div>
                <div class="badge ${badgeClass}">${badgeText}</div>
                <div class="hook-overlay">
                    <div class="hook-title">${title}</div>
                    <div class="hook-desc">${desc}</div>
                    <div class="progress-mini">
                        <div class="progress-mini-bar" style="width: ${percent}%"></div>
                    </div>
                </div>
            `;
            hookContainer.appendChild(card);
        });
    }

    // B. Modules (TOPIK)
    const moduleContainer = document.querySelector('.module-list');
    if (moduleContainer) {
        moduleContainer.innerHTML = '';

        const topikCats = validCats.filter(cat => {
            const name = cat.name.toLowerCase();
            return name.includes('topik') || name.includes('level') || name.includes('a1') || name.includes('foundation');
        });

        if (topikCats.length > 0) {
            topikCats.forEach((mod, idx) => {
                const modHtml = `
                    <div class="module-header">
                        <span class="module-tag">Module ${idx + 1}</span>
                        <span style="font-size:1.2rem">📚</span>
                    </div>
                    <div class="module-name">${capitalize(mod.name)}</div>
                    <div class="module-meta">${mod.units.length} Units</div>
                    <div class="progress-row">
                        <div class="progress-track">
                            <div class="progress-fill" style="width: 0%"></div>
                        </div>
                    </div>
                `;

                const div = document.createElement('div');
                div.className = 'module-card';
                div.innerHTML = modHtml;
                div.onclick = () => UIManager.expandModule(mod);
                moduleContainer.appendChild(div);
            });

        } else {
            const remaining = validCats.filter(c => !c.name.match(/survival|culture/i));
            remaining.forEach((mod, idx) => {
                const div = document.createElement('div');
                div.className = 'module-card';
                div.innerHTML = `<div class="module-name">${mod.name}</div><div class="module-meta">${mod.units.length} Units</div>`;
                div.onclick = () => UIManager.expandModule(mod);
                moduleContainer.appendChild(div);
            });
        }
    }
};

// HANJA DEMO FUNCTION
UIManager.renderHanjaDemo = function () {
    let overlay = document.getElementById('hanjaDemoOverlay');
    if (overlay) { overlay.remove(); }

    overlay = document.createElement('div');
    overlay.id = 'hanjaDemoOverlay';
    overlay.style.cssText = `
        position:fixed; top:0; left:0; width:100%; height:100%;
        background:rgba(0,0,0,0.8); z-index:3000;
        display:flex; align-items:center; justify-content:center;
    `;

    const dummySegment = {
        word: "여권",
        reading: "旅券",
        romanization: "yeogwon",
        meaning: "Passport",
        pos: "Noun"
    };

    overlay.innerHTML = `
        <div style="background:#1e293b; padding:20px; border-radius:16px; width:90%; max-width:400px; position:relative;">
            <button onclick="this.closest('#hanjaDemoOverlay').remove()" style="position:absolute; top:10px; right:15px; background:none; border:none; color:white; font-size:20px;">✕</button>
            <h3 style="margin-top:0; color:#cbd5e1;">Hanja Preview</h3>
            
            <div id="demoCardContainer" style="background:#0f172a; padding:15px; border-radius:12px;">
                <!-- Word Detail Card Shim -->
                <div class="word-detail-card">
                    <div style="display: flex; align-items: center; margin-bottom: 4px;">
                        <span id="demoWord" class="word-detail-title" style="font-size:1.5rem; font-weight:bold; color:white;"></span>
                        <span id="demoReading" class="reading" style="margin-left: 10px; color: #94a3b8;"></span>
                    </div>
                    <div>
                        <span id="demoPos" class="word-detail-pos" style="background:#334155; color:#cbd5e1; padding:2px 6px; border-radius:4px; font-size:0.8rem;"></span>
                        <span id="demoMeaning" class="word-detail-meaning" style="color:#cbd5e1; margin-left:8px;"></span>
                    </div>
                </div>
            </div>
            
            <p style="color:#64748b; font-size:0.8rem; margin-bottom:0;">
                Original: ${dummySegment.word} (${dummySegment.romanization})<br>
                With Hanja: ${dummySegment.word} <span style="color:#fcd34d">${dummySegment.reading}</span> ${dummySegment.romanization}
            </p>
        </div>
    `;

    document.body.appendChild(overlay);

    const wordEl = document.getElementById('demoWord');
    const readingEl = document.getElementById('demoReading');
    const posEl = document.getElementById('demoPos');
    const meanEl = document.getElementById('demoMeaning');

    wordEl.textContent = dummySegment.word;
    posEl.textContent = dummySegment.pos;
    meanEl.textContent = dummySegment.meaning;

    if (dummySegment.reading) {
        readingEl.innerHTML = ` <span style="color:#fcd34d; font-weight:bold; margin-right:6px;">${dummySegment.reading}</span> ` + (dummySegment.romanization || '');
    } else {
        readingEl.textContent = dummySegment.romanization;
    }
};

// ... [Overlay Logic Same as Before] ...

UIManager.expandModule = function (moduleData) {
    if (!moduleData) return;

    let overlay = document.getElementById('unitListOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'unitListOverlay';
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.95); z-index: 2000;
            display: flex; flex-direction: column; padding: 20px;
            box-sizing: border-box; backdrop-filter: blur(5px);
            opacity: 0; transition: opacity 0.3s;
        `;
        overlay.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:20px; color:white;">
                <h2 id="overlayTitle" style="margin:0;">Module</h2>
                <button id="overlayClose" style="background:none; border:none; color:white; font-size:24px;">✕</button>
            </div>
            <div id="overlayContent" style="flex:1; overflow-y:auto; display:flex; flex-direction:column; gap:10px;"></div>
        `;
        document.body.appendChild(overlay);

        document.getElementById('overlayClose').onclick = () => {
            overlay.style.display = 'none';
        };
    }

    overlay.style.display = 'flex';
    setTimeout(() => overlay.style.opacity = '1', 10);

    document.getElementById('overlayTitle').textContent = capitalize(moduleData.name);
    const container = document.getElementById('overlayContent');
    container.innerHTML = '';

    moduleData.units.forEach((unit, idx) => {
        const div = document.createElement('div');
        div.style.cssText = `
            background: #1e293b; padding: 15px; border-radius: 12px;
            border: 1px solid #334155; cursor: pointer; display:flex; align-items:center; gap:10px;
        `;

        let catIndex = -1, unitIndex = -1;
        const cIdx = processedCourseData.findIndex(c => c.category === moduleData.name);
        if (cIdx !== -1) {
            catIndex = cIdx;
            unitIndex = processedCourseData[cIdx].units.findIndex(u => u === unit);
        }

        div.onclick = () => {
            if (catIndex !== -1 && unitIndex !== -1) {
                window.location.href = `../../index.html?c=${catIndex}&u=${unitIndex}&s=0`;
            } else {
                alert("Link error: Indices not found. (Prototype Limit)");
            }
        };

        div.innerHTML = `
            <div style="font-size:1.2rem;">📝</div>
            <div>
                <div style="font-weight:bold; color:#f8fafc;">${unit.title || unit.name || 'Unit ' + (idx + 1)}</div>
                <div style="font-size:0.8rem; color:#94a3b8;">${unit.sentences ? unit.sentences.length : 0} sent.</div>
            </div>
            <div style="margin-left:auto; color: #38bdf8;">▶</div>
        `;
        container.appendChild(div);
    });
};

UIManager.showModuleDetail = function (catData) {
    UIManager.expandModule(catData);
};

function capitalize(s) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}

const originalShowWord = UIManager.showWordDetail;
UIManager.showWordDetail = function (segment, meaning, idFunc) {
    if (!segment) return;
    originalShowWord.call(this, segment, meaning, idFunc);

    const getId = idFunc || ((name) => name);
    const wordEl = document.getElementById(getId('detailWord'));

    if (wordEl && segment.reading && segment.reading !== segment.word) {
        const readingEl = document.getElementById(getId('detailReading'));
        if (readingEl && !readingEl.innerHTML.includes(segment.reading)) {
            readingEl.innerHTML = ` <span style="color:#fcd34d; font-weight:bold; margin-right:6px;">${segment.reading}</span> ` + (segment.romanization || '');
        }
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Init Debug UI IMMEDIATELY
    initDebugUI();

    try {
        await App.init('index');

        let checks = 0;
        const poller = setInterval(() => {
            checks++;
            if (typeof processedCourseData !== 'undefined' && processedCourseData.length > 0) {
                UIManager.renderDashboard(processedCourseData);
                clearInterval(poller);
            }
            if (checks > 10) {
                clearInterval(poller);
                if (typeof processedCourseData !== 'undefined') UIManager.renderDashboard(processedCourseData);
            }
        }, 500);

    } catch (e) {
        console.error("Critical Init Error:", e);
        if (window.logToProto) window.logToProto("Critical Error: " + e.message);
    }
});
