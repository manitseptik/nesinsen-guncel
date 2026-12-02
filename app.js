let currentTest = null;
let currentQuestionIndex = 0;
let userScores = {};
let userAnswers = [];
let activeCategory = "all";
let searchQuery = "";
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
    renderTrending();
    renderTests();
    setupEventListeners();
});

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
        <article class="test-card" data-test-id="${test.id}" tabindex="0" role="button">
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
            gridTitle.textContent = activeCategory === "all" ? "Bütün testler" : btn.textContent.trim();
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
        if (el) startTest(el.dataset.testId);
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
        startTest(pick.id);
    });

    document.getElementById("backToHomeBtn").addEventListener("click", () => showView("home"));
    document.getElementById("moreTestsBtn").addEventListener("click", () => showView("home"));
    document.getElementById("retakeBtn").addEventListener("click", () => {
        if (currentTest) startTest(currentTest.id);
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

    Object.entries(views).forEach(([key, el]) => {
        el.classList.toggle("hidden", key !== name);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startTest(testId) {
    if (typeof TESTS_DATA === "undefined") return;
    const test = TESTS_DATA.find(t => t.id === testId);
    if (!test) return;

    currentTest = test;
    currentQuestionIndex = 0;
    userScores = { A: 0, B: 0, C: 0, D: 0 };
    userAnswers = [];

    document.getElementById("quizCategoryBadge").textContent = test.categoryLabel;
    showView("quiz");
    renderQuestion();
}

function renderQuestion() {
    const q = currentTest.questions[currentQuestionIndex];
    const total = currentTest.questions.length;
    const percent = Math.round(((currentQuestionIndex + 1) / total) * 100);
    const letters = ["A", "B", "C", "D"];

    document.getElementById("questionCounter").textContent = `Soru ${currentQuestionIndex + 1} / ${total}`;
    document.getElementById("progressPercent").textContent = `%${percent}`;
    document.getElementById("progressFill").style.width = `${percent}%`;
    document.getElementById("questionText").textContent = q.text;

    const list = document.getElementById("optionsList");
    list.innerHTML = "";

    shuffle(q.options).forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span></span>`;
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