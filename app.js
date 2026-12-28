const DEFAULT_DOCUMENT_TITLE = document.title || "Ne Sin Sen? — Kısa, saçma, fazla doğru testler";
const ISTANBUL_TIME_ZONE = "Europe/Istanbul";

let currentTest = null;
let currentQuestionIndex = 0;
let userScores = {};
let userAnswers = [];
let activeCategory = "all";
let searchQuery = "";
let openedFromRandom = false;
let resultTimer = null;
let toastTimer = null;

const views = {
    home: document.getElementById("homeView"),
    quiz: document.getElementById("quizView"),
    loading: document.getElementById("loadingView"),
    result: document.getElementById("resultView")
};

const testsGrid = document.getElementById("testsGrid");
const trendingList = document.getElementById("trendingList");
const testCount = document.getElementById("testCount");
const gridTitle = document.getElementById("gridTitle");
const searchInput = document.getElementById("searchInput");

document.addEventListener("DOMContentLoaded", () => {
    renderDailyTest();
    renderTrending();
    renderTests();
    setupEventListeners();
});

function getIstanbulDateKey(dayOffset = 0) {
    const targetDate = new Date(Date.now() + dayOffset * 24 * 60 * 60 * 1000);
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: ISTANBUL_TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(targetDate);

    const year = parts.find(p => p.type === "year")?.value;
    const month = parts.find(p => p.type === "month")?.value;
    const day = parts.find(p => p.type === "day")?.value;
    return `${year}-${month}-${day}`;
}

function hashSeedString(str) {
    let hash = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

function createSeededRandom(seed) {
    let state = seed >>> 0;
    return function () {
        state |= 0;
        state = (state + 0x6D2B79F5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function getSeededShuffledTests(dateKey, list) {
    const copy = list.slice();
    const rng = createSeededRandom(hashSeedString(`nesinsen-daily:${dateKey}`));
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getDailyTest() {
    if (typeof TESTS_DATA === "undefined" || !Array.isArray(TESTS_DATA) || TESTS_DATA.length === 0) {
        return null;
    }
    if (TESTS_DATA.length === 1) {
        return TESTS_DATA[0];
    }

    const todayKey = getIstanbulDateKey(0);
    const yesterdayKey = getIstanbulDateKey(-1);

    const todayOrder = getSeededShuffledTests(todayKey, TESTS_DATA);
    const yesterdayOrder = getSeededShuffledTests(yesterdayKey, TESTS_DATA);
    const yesterdayTopId = yesterdayOrder[0]?.id;

    if (todayOrder[0]?.id === yesterdayTopId && todayOrder.length > 1) {
        return todayOrder[1];
    }
    return todayOrder[0];
}

function renderDailyTest() {
    const dailyTest = getDailyTest();
    if (!dailyTest) return;

    const categoryEl = document.getElementById("dailyCategoryTag");
    const titleEl = document.getElementById("dailyTestTitle");
    const descEl = document.getElementById("dailyTestDesc");
    const metaEl = document.getElementById("dailyMetaPill");
    const startBtn = document.getElementById("dailyStartBtn");
    const cardEl = document.getElementById("featuredTestCard");

    if (cardEl && dailyTest.bannerColor) {
        cardEl.style.backgroundColor = dailyTest.bannerColor;
    }
    if (categoryEl) {
        categoryEl.textContent = dailyTest.categoryLabel || dailyTest.category || "Genel";
    }
    if (titleEl) {
        titleEl.innerHTML = `<span class="highlight">${dailyTest.title}</span>`;
    }
    if (descEl) {
        descEl.textContent = dailyTest.desc || "";
    }
    if (metaEl) {
        const qCount = Array.isArray(dailyTest.questions) ? dailyTest.questions.length : 0;
        const metaParts = [];
        if (qCount > 0) metaParts.push(`${qCount} soru`);
        if (dailyTest.duration) metaParts.push(dailyTest.duration);
        metaEl.textContent = metaParts.join(" · ");
    }
    if (startBtn) {
        startBtn.onclick = () => startTest(dailyTest.id, { fromRandom: false });
    }
}

function renderTrending() {
    if (!trendingList || typeof TESTS_DATA === "undefined") return;
    const items = TESTS_DATA.filter(t => t.trending).slice(0, 4);

    trendingList.innerHTML = items.map((test, i) => `
        <li class="trending-item" data-test-id="${test.id}" tabindex="0" role="button">
            <span class="trend-rank">${i + 1}</span>
            <div class="trend-info">
                <strong>${test.title}</strong>
                <span>${test.categoryLabel} · ${test.duration}</span>
            </div>
        </li>
    `).join("");
}

function renderTests() {
    if (!testsGrid || typeof TESTS_DATA === "undefined") return;
    const q = searchQuery.toLowerCase();

    const filtered = TESTS_DATA.filter(test => {
        const inCategory = activeCategory === "all" || test.category === activeCategory;
        const inSearch =
            test.title.toLowerCase().includes(q) ||
            test.desc.toLowerCase().includes(q) ||
            test.categoryLabel.toLowerCase().includes(q);
        return inCategory && inSearch;
    });

    if (testCount) {
        testCount.textContent = `${filtered.length} test`;
    }

    if (filtered.length === 0) {
        testsGrid.innerHTML = `
            <div class="empty-state">
                <h3>Bu aramaya uyan test yok.</h3>
                <p>Başka bir kelime dene ya da kategoriyi "Tümü"ne çek.</p>
            </div>
        `;
        return;
    }

    testsGrid.innerHTML = filtered.map(test => `
        <article class="test-card" data-test-id="${test.id}" data-cat="${test.category || ""}" tabindex="0" role="button">
            <div>
                <div class="card-banner" style="background-color: ${test.bannerColor};">
                    <span class="card-emoji">${test.emoji}</span>
                    <span class="card-cat-tag">${test.categoryLabel}</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${test.title}</h3>
                    <p class="card-desc">${test.desc}</p>
                </div>
            </div>
            <div class="card-footer">
                <span>${test.questions.length} soru · ${test.duration}</span>
                <span class="card-cta">Çöz →</span>
            </div>
        </article>
    `).join("");
}

function setupEventListeners() {
    document.querySelectorAll(".pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.cat;
            const headingText = activeCategory === "all" ? "Bütün testler" : btn.textContent.trim();
            gridTitle.innerHTML = `<span class="highlight">${headingText}</span>`;
            renderTests();
        });
    });

    searchInput.addEventListener("input", e => {
        searchQuery = e.target.value.trim();
        renderTests();
    });

    // Kart ve trend satırları için tek dinleyici (tıklama + Enter/Boşluk)
    const openFromEvent = e => {
        const el = e.target.closest("[data-test-id]");
        if (el) startTest(el.dataset.testId, { fromRandom: false });
    };

    [testsGrid, trendingList].forEach(list => {
        list.addEventListener("click", openFromEvent);
        list.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openFromEvent(e);
            }
        });
    });

    document.getElementById("logoBtn").addEventListener("click", e => {
        e.preventDefault();
        showView("home");
    });

    document.getElementById("randomTestBtn").addEventListener("click", () => {
        if (typeof TESTS_DATA === "undefined" || !TESTS_DATA.length) return;
        const pick = TESTS_DATA[Math.floor(Math.random() * TESTS_DATA.length)];
        startTest(pick.id, { fromRandom: true });
    });

    document.getElementById("backToHomeBtn").addEventListener("click", () => showView("home"));
    document.getElementById("moreTestsBtn").addEventListener("click", () => showView("home"));
    document.getElementById("retakeBtn").addEventListener("click", () => {
        if (currentTest) startTest(currentTest.id, { fromRandom: openedFromRandom });
    });

    document.getElementById("copyShareBtn").addEventListener("click", copyResultText);
    document.getElementById("downloadCardBtn").addEventListener("click", downloadStoryCard);
}

function showView(name) {
    // Yükleme ekranındayken başka yere geçilirse sonuç sonradan açılmasın
    if (name !== "loading" && resultTimer) {
        clearTimeout(resultTimer);
        resultTimer = null;
    }

    if (name === "home") {
        document.title = DEFAULT_DOCUMENT_TITLE;
        openedFromRandom = false;
        renderDailyTest();
    }

    Object.entries(views).forEach(([key, el]) => {
        el.classList.toggle("hidden", key !== name);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateQuizHeaderDisplay(test, isRandom) {
    const badgeEl = document.getElementById("quizCategoryBadge");
    const titleEl = document.getElementById("quizTestTitle");
    const randomBadgeEl = document.getElementById("quizRandomBadge");

    if (badgeEl) {
        badgeEl.textContent = test.categoryLabel || test.category || "Genel";
    }
    if (titleEl) {
        titleEl.textContent = `${test.emoji ? `${test.emoji} ` : ""}${test.title}`;
    }
    if (randomBadgeEl) {
        randomBadgeEl.classList.toggle("hidden", !isRandom);
    }

    document.title = test.title;
}

function startTest(testId, options = {}) {
    if (typeof TESTS_DATA === "undefined") return;
    const test = TESTS_DATA.find(t => t.id === testId);
    if (!test) return;

    currentTest = test;
    currentQuestionIndex = 0;
    userScores = Object.keys(test.results || { A: 0, B: 0, C: 0, D: 0 }).reduce((acc, key) => {
        acc[key] = 0;
        return acc;
    }, {});
    userAnswers = [];
    openedFromRandom = Boolean(options.fromRandom);

    updateQuizHeaderDisplay(test, openedFromRandom);
    showView("quiz");
    renderQuestion();
}
function renderQuestion() {
    const q = currentTest.questions[currentQuestionIndex];
    const total = currentTest.questions.length;
    const percent = Math.round(((currentQuestionIndex + 1) / total) * 100);

    document.getElementById("questionCounter").textContent = `Soru ${currentQuestionIndex + 1} / ${total}`;
    document.getElementById("progressPercent").textContent = `%${percent}`;
    document.getElementById("progressFill").style.width = `${percent}%`;
    document.getElementById("questionText").textContent = q.text;

    const list = document.getElementById("optionsList");
    list.innerHTML = "";

    const shuffledOptions = shuffle(q.options);
    shuffledOptions.forEach((opt, i) => {
        const letter = String.fromCharCode(65 + (i % 26));
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-letter">${letter}</span><span></span>`;
        btn.lastElementChild.textContent = opt.text;
        btn.addEventListener("click", () => selectOption(opt.type));
        list.appendChild(btn);
    });
}
// Şıklar veride A-B-C-D sırasıyla duruyor, ekranda her seferinde karışık gelir
function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function selectOption(type) {
    userScores[type] = (userScores[type] || 0) + 1;
    userAnswers.push(type);

    if (currentQuestionIndex + 1 < currentTest.questions.length) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        showView("loading");
        resultTimer = setTimeout(showResult, 1100);
    }
}

function pickWinningType() {
    const best = Math.max(...Object.values(userScores));
    const leaders = Object.keys(userScores).filter(k => userScores[k] === best);
    // Eşitlikte hep A çıkmasın diye berabere kalanlardan rastgele seç
    return leaders[Math.floor(Math.random() * leaders.length)];
}

function showResult() {
    resultTimer = null;

    const winningType = pickWinningType();
    const res = (typeof resolveTestResult === "function"
        ? resolveTestResult(currentTest, userAnswers, winningType)
        : null) || currentTest.results[winningType] || currentTest.results.A;

    document.getElementById("shareCardElement").style.backgroundColor = res.cardColor || "#F2C94C";
    document.getElementById("resultTestTitle").textContent = currentTest.title;
    document.getElementById("resultEmoji").textContent = res.emoji;
    document.getElementById("resultRarity").textContent = `Nadirlik: ${res.rarity}`;
    document.getElementById("resultTitle").textContent = res.title;
    document.getElementById("resultDesc").textContent = res.desc;
    document.getElementById("resultBestMatch").textContent = res.bestMatch;
    document.getElementById("resultToxicLevel").textContent = res.toxicLevel;

    showView("result");
}

function copyResultText() {
    const title = document.getElementById("resultTitle").textContent;
    const text = `"${currentTest.title}" testinde ${title} çıktım. Sen ne çıkacaksın? nesinsen.com.tr`;

    if (!navigator.clipboard) {
        showToast("Kopyalama bu tarayıcıda çalışmıyor.");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => showToast("Kopyalandı"))
        .catch(() => showToast("Kopyalanamadı, elle seçip kopyala."));
}

function downloadStoryCard() {
    if (typeof html2canvas === "undefined") {
        showToast("Görsel aracı henüz yüklenmedi, birazdan tekrar dene.");
        return;
    }

    const card = document.getElementById("shareCardElement");

    html2canvas(card, { scale: 2, backgroundColor: "#F3EFE6" })
        .then(canvas => {
            const link = document.createElement("a");
            link.download = `nesinsen-${currentTest.id}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
            showToast("Kart indirildi");
        })
        .catch(() => showToast("Kart oluşturulamadı, tekrar dene."));
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
}
let lastTouchEndTime = 0;
document.addEventListener("touchend", function (event) {
    const now = Date.now();
    if (now - lastTouchEndTime <= 320) {
        event.preventDefault();
    }
    lastTouchEndTime = now;
}, { passive: false });

/**
 * Merkezi oyun içi analitik yardımcısı (GA4 gtag).
 * Sayfada gtag yüklü değilse sessizce atlar; URL'yi değiştirmeden sanal page_view gönderir.
 */
function trackGameEvent(eventName, gameName, extraParams = {}) {
    if (typeof window.gtag !== "function") return;
    try {
        const params = Object.assign({ game_name: gameName }, extraParams);
        if (eventName === "game_open" && !params.source) {
            params.source = "modal";
        }
        window.gtag("event", eventName, params);

        if (eventName === "game_open" && gameName) {
            const safeSlug = String(gameName).toLowerCase().replace(/[^a-z0-9_-]/g, "-");
            window.gtag("event", "page_view", {
                page_title: `NesinSen - ${gameName}`,
                page_path: `/oyun/${safeSlug}`,
                page_location: `${window.location.origin}/#oyun-${safeSlug}`
            });
        }
    } catch (_) {
        // Analitik hataları oyun akışını bozmamalı
    }
}
window.trackGameEvent = trackGameEvent;
