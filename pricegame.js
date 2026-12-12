/* ==========================================================
   BU NE KADARDI? — nesinsen.com.tr
   Günlük (herkese aynı 5 soru) + Rastgele 5 modu.
   app.js içindeki getIstanbulDateKey / hashSeedString /
   createSeededRandom fonksiyonlarını kullanır.
   ========================================================== */
(function () {
    "use strict";

    const STORE_KEY = "ns_price_game_v1";
    const QUESTIONS_PER_GAME = 5;
    const MAX_PER_GROUP = 2;        // aynı gruptan bir oyunda en fazla kaç soru
    const ZERO_POINT_RATIO = 4;     // gerçek değerin 4 katı (ya da 1/4'ü) = 0 puan
    const MAX_SCORE = QUESTIONS_PER_GAME * 100;

    /* ----------------------------------------------------------
       SORU HAVUZU
       Yeni soru eklemek için bir satır kopyalayıp değiştir:
       id    : benzersiz isim
       group : konu grubu (aynı gruptan oyunda en fazla 2 soru gelir)
       emoji : kartta görünen emoji
       text  : soru metni
       price : gerçek değer (TL)
       min / max : kaydırıcının uçları (gerçek değer tam ortada olmasın)
       fact  : (opsiyonel) cevaptan sonra çıkan kısa bilgi
       NOT: Değerler yaklaşıktır. Yayına almadan önce kontrol et.
       ---------------------------------------------------------- */
    const ITEMS = [
        { id: "maas-2010", group: "maas", emoji: "💼", text: "Ocak 2010'da net asgari ücret kaç TL'ydi?", price: 499, min: 100, max: 4000 },
        { id: "maas-2015", group: "maas", emoji: "💼", text: "Ocak 2015'te net asgari ücret kaç TL'ydi?", price: 949, min: 200, max: 8000 },
        { id: "maas-2018", group: "maas", emoji: "💼", text: "Ocak 2018'de net asgari ücret kaç TL'ydi?", price: 1603, min: 300, max: 12000 },
        { id: "maas-2020", group: "maas", emoji: "💼", text: "Ocak 2020'de net asgari ücret kaç TL'ydi?", price: 2325, min: 500, max: 20000 },
        { id: "maas-2022", group: "maas", emoji: "💼", text: "Ocak 2022'de net asgari ücret kaç TL'ydi?", price: 4253, min: 800, max: 30000, fact: "Temmuz 2022'de ara zamla 5.500 TL'ye çıktı." },
        { id: "maas-2023", group: "maas", emoji: "💼", text: "Ocak 2023'te net asgari ücret kaç TL'ydi?", price: 8507, min: 1500, max: 60000, fact: "Temmuz 2023'te ara zamla 11.402 TL'ye çıktı." },
        { id: "maas-2024", group: "maas", emoji: "💼", text: "Ocak 2024'te net asgari ücret kaç TL'ydi?", price: 17002, min: 3000, max: 90000 },
        { id: "maas-2025", group: "maas", emoji: "💼", text: "Ocak 2025'te net asgari ücret kaç TL'ydi?", price: 22105, min: 4000, max: 120000 },

        { id: "usd-2008", group: "dolar", emoji: "💵", text: "Ocak 2008'de 1 dolar kaç TL'ydi?", price: 1.17, min: 0.3, max: 12, fact: "2005'te 6 sıfır atıldı: 1.000.000 eski lira = 1 Yeni Türk Lirası oldu." },
        { id: "usd-2013", group: "dolar", emoji: "💵", text: "Ocak 2013'te 1 dolar kaç TL'ydi?", price: 1.78, min: 0.5, max: 20 },
        { id: "usd-2018", group: "dolar", emoji: "💵", text: "Ocak 2018'de 1 dolar kaç TL'ydi?", price: 3.77, min: 1, max: 30 },
        { id: "usd-2022", group: "dolar", emoji: "💵", text: "Ocak 2022'de 1 dolar kaç TL'ydi?", price: 13.3, min: 3, max: 100 },
        { id: "usd-2024", group: "dolar", emoji: "💵", text: "Ocak 2024'te 1 dolar kaç TL'ydi?", price: 29.5, min: 8, max: 150 },

        { id: "altin-2010", group: "altin", emoji: "🪙", text: "Ocak 2010'da 1 gram altın kaç TL'ydi?", price: 52, min: 10, max: 600 },
        { id: "altin-2018", group: "altin", emoji: "🪙", text: "Ocak 2018'de 1 gram altın kaç TL'ydi?", price: 160, min: 40, max: 1500 },
        { id: "altin-2022", group: "altin", emoji: "🪙", text: "Ocak 2022'de 1 gram altın kaç TL'ydi?", price: 780, min: 150, max: 6000 },
        { id: "altin-2024", group: "altin", emoji: "🪙", text: "Ocak 2024'te 1 gram altın kaç TL'ydi?", price: 1950, min: 400, max: 15000 }
    ];

    /* ---------- Yardımcılar ---------- */

    function loadStore() {
        try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
        catch (e) { return {}; }
    }
    function saveStore() {
        try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
        catch (e) { /* depolama kapalıysa sessizce geç */ }
    }
    function toast(msg) {
        if (typeof showToast === "function") showToast(msg);
    }

    function todayKey() {
        return typeof getIstanbulDateKey === "function"
            ? getIstanbulDateKey(0)
            : new Date().toISOString().slice(0, 10);
    }
    function dailyRng(key) {
        if (typeof createSeededRandom === "function" && typeof hashSeedString === "function") {
            return createSeededRandom(hashSeedString("nesinsen-price:" + key));
        }
        return Math.random;
    }

    function pickQuestions(rng) {
        const pool = ITEMS.slice();
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const picked = [];
        const counts = {};
        for (const item of pool) {
            if (picked.length >= QUESTIONS_PER_GAME) break;
            if ((counts[item.group] || 0) >= MAX_PER_GROUP) continue;
            counts[item.group] = (counts[item.group] || 0) + 1;
            picked.push(item);
        }
        for (const item of pool) {
            if (picked.length >= QUESTIONS_PER_GAME) break;
            if (!picked.includes(item)) picked.push(item);
        }
        return picked;
    }

    function formatMoney(v) {
        return new Intl.NumberFormat("tr-TR", {
            maximumFractionDigits: v < 100 ? 2 : 0
        }).format(v);
    }

    // Kaydırıcıda kolay seçilsin diye büyük sayıları yuvarla
    function roundGuess(v) {
        if (v < 10) return Math.round(v * 100) / 100;
        if (v < 100) return Math.round(v * 10) / 10;
        if (v < 1000) return Math.round(v);
        if (v < 10000) return Math.round(v / 10) * 10;
        return Math.round(v / 100) * 100;
    }

    function sliderToValue(item, sliderValue) {
        const t = Number(sliderValue) / 1000;
        return roundGuess(item.min * Math.pow(item.max / item.min, t));
    }

    function scoreGuess(guess, actual) {
        const err = Math.abs(Math.log(guess / actual));
        return Math.max(0, Math.round(100 * (1 - err / Math.log(ZERO_POINT_RATIO))));
    }

    function squareFor(points) {
        if (points >= 85) return "🟩";
        if (points >= 50) return "🟨";
        if (points > 0) return "🟧";
        return "🟥";
    }

    function titleFor(total) {
        if (total >= 450) return "Çarşı pazar senden sorulur";
        if (total >= 350) return "Market alışverişini sen yapıyorsun";
        if (total >= 200) return "Biraz uzaktasın, normal";
        if (total >= 100) return "Fiyatlar seni de şaşırttı";
        return "Sen hangi ekonomide yaşıyorsun?";
    }

    function sameIds(a, b) {
        return Array.isArray(a) && a.length === b.length && a.every((v, i) => v === b[i]);
    }

    /* ---------- Durum ---------- */

    let store = loadStore();
    let mode = "daily";
    let questions = [];
    let results = [];

    const $ = id => document.getElementById(id);
    const els = {
        modal: $("priceModal"),
        openBtn: $("openPriceBtn"),
        closeBtn: $("closePriceBtn"),
        modeDaily: $("prModeDaily"),
        modeRandom: $("prModeRandom"),
        score: $("prScore"),
        best: $("prBest"),
        game: $("prGame"),
        progress: $("prProgress"),
        emoji: $("prEmoji"),
        question: $("prQuestion"),
        guessValue: $("prGuessValue"),
        slider: $("prSlider"),
        minLabel: $("prMinLabel"),
        maxLabel: $("prMaxLabel"),
        guessBtn: $("prGuessBtn"),
        reveal: $("prReveal"),
        actual: $("prActual"),
        yourGuess: $("prYourGuess"),
        points: $("prPoints"),
        fact: $("prFact"),
        nextBtn: $("prNextBtn"),
        summary: $("prSummary"),
        finalScore: $("prFinalScore"),
        finalTitle: $("prFinalTitle"),
        squares: $("prSquares"),
        summaryList: $("prSummaryList"),
        shareBtn: $("prShareBtn"),
        restartBtn: $("prRestartBtn")
    };

    // HTML eksikse siteyi bozma
    if (!els.modal || !els.openBtn) return;

    function totalPoints() {
        return results.reduce((sum, r) => sum + r.points, 0);
    }

    function updateChips() {
        els.score.textContent = String(totalPoints());
        els.best.textContent = String(store.best || 0);
    }

    function currentItem() {
        return questions[results.length];
    }

    /* ---------- Akış ---------- */

    function startMode(newMode) {
        mode = newMode;
        els.modeDaily.classList.toggle("active", mode === "daily");
        els.modeRandom.classList.toggle("active", mode === "random");

        if (mode === "daily") {
            const key = todayKey();
            questions = pickQuestions(dailyRng(key));
            const ids = questions.map(q => q.id);
            const saved = store.daily;
            if (saved && saved.date === key && sameIds(saved.ids, ids)) {
                results = saved.results.slice();
            } else {
                results = [];
                store.daily = { date: key, ids: ids, results: [] };
                saveStore();
            }
        } else {
            questions = pickQuestions(Math.random);
            results = [];
        }
        render();
    }

    function render() {
        if (results.length >= questions.length) {
            showSummary();
        } else {
            showQuestion();
        }
    }

    function updateGuessDisplay() {
        const item = currentItem();
        if (!item) return;
        els.guessValue.textContent = formatMoney(sliderToValue(item, els.slider.value));
    }

    function showQuestion() {
        const item = currentItem();
        els.game.classList.remove("hidden");
        els.summary.classList.add("hidden");
        els.reveal.classList.add("hidden");

        els.progress.textContent = "Soru " + (results.length + 1) + " / " + questions.length;
        els.emoji.textContent = item.emoji;
        els.question.textContent = item.text;
        els.minLabel.textContent = formatMoney(item.min) + " TL";
        els.maxLabel.textContent = formatMoney(item.max) + " TL";

        els.slider.disabled = false;
        els.slider.value = 500;
        els.guessBtn.classList.remove("hidden");
        updateGuessDisplay();
        updateChips();
    }

    function onGuess() {
        const item = currentItem();
        if (!item) return;

        const guess = sliderToValue(item, els.slider.value);
        const points = scoreGuess(guess, item.price);
        results.push({ guess: guess, points: points });

        if (mode === "daily" && store.daily) {
            store.daily.results = results.slice();
            saveStore();
        }

        els.slider.disabled = true;
        els.guessBtn.classList.add("hidden");

        els.actual.textContent = "~" + formatMoney(item.price) + " TL";
        els.yourGuess.textContent = formatMoney(guess) + " TL";
        els.points.textContent = "+" + points;
        els.points.className = "pr-points pr-lvl-" + (points >= 85 ? "green" : points >= 50 ? "yellow" : points > 0 ? "orange" : "red");

        if (item.fact) {
            els.fact.textContent = item.fact;
            els.fact.classList.remove("hidden");
        } else {
            els.fact.classList.add("hidden");
        }

        els.nextBtn.textContent = results.length >= questions.length ? "Sonucu Gör 🏁" : "Sonraki →";
        els.reveal.classList.remove("hidden");
        updateChips();
    }

    function showSummary() {
        const total = totalPoints();
        if (total > (store.best || 0)) {
            store.best = total;
            saveStore();
        }

        els.game.classList.add("hidden");
        els.summary.classList.remove("hidden");

        els.finalScore.textContent = String(total);
        els.finalTitle.textContent = titleFor(total);
        els.squares.textContent = results.map(r => squareFor(r.points)).join("");

        els.summaryList.innerHTML = "";
        results.forEach((r, i) => {
            const item = questions[i];
            const row = document.createElement("div");
            row.className = "pr-summary-row";

            const label = document.createElement("span");
            label.textContent = item.emoji + " " + item.text;

            const detail = document.createElement("strong");
            detail.textContent = "Gerçek ~" + formatMoney(item.price) + " · Sen " + formatMoney(r.guess) + " · +" + r.points;

            row.appendChild(label);
            row.appendChild(detail);
            els.summaryList.appendChild(row);
        });

        els.restartBtn.textContent = mode === "daily" ? "Rastgele Oyna ↻" : "Yeni Rastgele ↻";
        updateChips();
    }

    function shareScore() {
        const total = totalPoints();
        const dateLabel = mode === "daily"
            ? new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" }).format(new Date())
            : "Rastgele";
        const text = "💸 Bu ne kadardı? · " + dateLabel + "\n" +
            results.map(r => squareFor(r.points)).join("") + "\n" +
            total + "/" + MAX_SCORE + " puan\n" +
            "nesinsen.com.tr";

        if (!navigator.clipboard) {
            toast("Kopyalama bu tarayıcıda çalışmıyor.");
            return;
        }
        navigator.clipboard.writeText(text)
            .then(() => toast("Skor kopyalandı"))
            .catch(() => toast("Kopyalanamadı, elle seçip kopyala."));
    }

    /* ---------- Modal ---------- */

    function openModal() {
        els.modal.classList.remove("hidden");
        startMode("daily");
    }
    function closeModal() {
        els.modal.classList.add("hidden");
    }

    els.openBtn.addEventListener("click", openModal);
    els.closeBtn.addEventListener("click", closeModal);
    els.modal.addEventListener("click", e => {
        if (e.target === els.modal) closeModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !els.modal.classList.contains("hidden")) closeModal();
    });

    els.modeDaily.addEventListener("click", () => startMode("daily"));
    els.modeRandom.addEventListener("click", () => startMode("random"));
    els.slider.addEventListener("input", updateGuessDisplay);
    els.guessBtn.addEventListener("click", onGuess);
    els.nextBtn.addEventListener("click", render);
    els.shareBtn.addEventListener("click", shareScore);
    els.restartBtn.addEventListener("click", () => startMode("random"));
})();
