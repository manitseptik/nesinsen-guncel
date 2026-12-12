// q: soru, r: sonuç. Şıklar A-D sırasıyla yazılır; sıra ekranda karıştırılır.
const q = (text, a, b, c, d) => ({
    text,
    options: [
        { text: a, type: "A" },
        { text: b, type: "B" },
        { text: c, type: "C" },
        { text: d, type: "D" }
    ]
});

const r = (title, emoji, cardColor, rarity, bestMatch, toxicLevel, desc) =>
    ({ title, emoji, cardColor, rarity, bestMatch, toxicLevel, desc });

// Cevap kombinasyonuna göre geniş sonuç havuzundan kişiye özel sonuç seçer
function resolveTestResult(test, answers = [], fallbackType = "A") {
    // Sadece extendedResults tanımlı testlerde karma havuz hesabı yap
    if (Array.isArray(test.extendedResults) && test.extendedResults.length) {
        const pool = test.extendedResults;
        if (!Array.isArray(answers) || !answers.length) {
            return (test.results && test.results[fallbackType]) || pool[0];
        }

        const typeWeights = { A: 1, B: 3, C: 5, D: 7 };
        const score = answers.reduce((sum, ans, idx) => {
            const key = typeof ans === "string" ? ans : (ans && ans.type) || fallbackType;
            const w = typeWeights[key] || 2;
            return sum + w * ((idx % 5) + 1) + idx * 3;
        }, 0);

        return pool[score % pool.length];
    }

    // Standart testlerde (Haceroğlu testi dahil) gerçekten en çok seçilen sonucu döndür
    return (test.results && test.results[fallbackType]) || null;
}

const TESTS_DATA = [
    {
        id: "iliski-red-flag",
        title: "İlişkide hangi red flag'sin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🚩",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: true,
        desc: "Dışarıdan gayet düzgün görünüyorsun. İçeride işlerin nasıl yürüdüğüne bakalım.",
        questions: [
            q("Mesajına iki saattir cevap yok ama Instagram'a hikâye atmış. Ne yaparsın?",
                "Sanki hiçbir şey olmamış gibi davranırım. Altı saat sonra \"aa pardon görmemişim\" yazarım.",
                "Hikâyeye zoom yapıp yanında kim var diye bakarım.",
                "\"İyi eğlenceler :)\" yazıp telefonu ters çeviririm.",
                "Benden sıkıldı diye kafamda bir ayrılık konuşması yazmaya başlarım."),
            q("Tartışırken haksız olduğunu fark ettin. O saniyede ne yaparsın?",
                "Şakaya vurup geçerim.",
                "Eski mesajların ekran görüntülerini bulup masaya koyarım.",
                "Konuyu dört ay önceki bir hatasına bağlarım. Artık ikimiz de haksızız.",
                "Sesimi düşürüp \"tamam haklısın, ben hep kötüyüm zaten\" derim."),
            q("Biri sana beklediğinden fazla ilgi gösterdi. İçinden ne geçer?",
                "Birden heves kaçar. Kendimi geri çekmeye başlarım.",
                "Herkese mi böyle yapıyor diye takip ettiği insanlara bakarım.",
                "Kuralları ben koymak isterim. İlişkinin hızını ben ayarlarım.",
                "İki gün içinde beş yıllık tatil planı yapmışımdır."),
            q("Arkadaş ortamında sevgilinin yanında eski bir konu açıldı. Ne yaparsın?",
                "Kendimi alakasız gösterip telefona bakarım.",
                "Masada bir şey demem. Eve gidince üç saatlik sorgu başlar.",
                "Herkesin içinde bir laf sokarım, sonra \"şaka yaptım aşkım\" derim.",
                "Modum düşer. Eve dönene kadar surat asarım."),
            q("Sevgilin \"bir konuşalım\" yazdı. İlk aklına gelen ne?",
                "Telefonu sessize alıp biraz ortadan kaybolurum.",
                "Son bir haftayı kafamda tarayıp ne yaptığımı bulmaya çalışırım.",
                "Önce ne konuşacağını sorarım. Savunmamı ona göre hazırlarım.",
                "Ayrılık olacağından eminim. Çoktan ağlamaya başlamışımdır."),
            q("Sevgilinin eski sevgilisi seni takip etmeye başladı.",
                "Görmemiş gibi davranırım.",
                "Hesabına girip bütün fotoğraflara bakarım.",
                "Sevgilime \"bunu fark ettin mi\" diye bir not bırakırım.",
                "Kendimi onunla kıyaslayıp eksik hissederim."),
            q("Sevgilin sana sürpriz yaptı ama sen o gün yalnız kalmak istiyordun.",
                "Gülümserim, bir bahaneyle erken ayrılırım.",
                "Bunu kim organize etti, neden bugün diye araştırırım.",
                "Teşekkür ederim ama bir dahaki sefere haber ver derim. Tonuna dikkat ederek.",
                "Çok mutlu olurum, sonra bunu hak ediyor muyum diye düşünürüm."),
            q("İlişkiyi sosyal medyada paylaşma konusunda sen kimsin?",
                "Kimse bilmesin. Ortalık karışmasın.",
                "Paylaşmam ama onun paylaşımlarını tek tek takip ederim.",
                "Ben paylaşırım. O paylaşmazsa konu açılır.",
                "Paylaşsak mı diye iki hafta düşünürüm."),
            q("Sevgilin arkadaşlarıyla dışarıda, saat gece ikiyi geçti.",
                "Uyurum. Sabaha kadar cevap vermem.",
                "Konumuna bakarım. Sadece bakarım.",
                "\"Eğlenceli geçiyor sanırım\" diye bir mesaj atarım.",
                "Bir şey olmuştur diye telefonu elimden bırakamam."),
            q("Ayrıldınız. İlk haftan nasıl geçiyor?",
                "Hiçbir şey olmamış gibi sosyal hayatıma dönerim.",
                "Onun hikâyelerini izleyip kimin beğendiğine bakarım.",
                "Aklıma gelince iğneleyici bir paylaşım atarım.",
                "Üzgün şarkılardan liste yapıp kendime film çekerim.")
        ],
        results: {
            A: r("Ghosting ustası", "👻", "#B388FF", "%14", "Çok sabırlı biri", "%78 · Kaçak",
                "İşler ciddileşince ortadan kayboluyorsun. İlgi gelince soğuyorsun, karşı taraf uzaklaşınca geri dönüyorsun."),
            B: r("Arşivci dedektif", "🕵️", "#3A86FF", "%14", "Saklayacak bir şeyi olmayan biri", "%85 · Dedektif",
                "Hangi fotoğrafı kaçta beğenmiş, kimi ne zaman takip etmiş, hepsi kafanda duruyor."),
            C: r("Pasif agresif stratejist", "🎭", "#FF5D8F", "%13", "Sakin ve sabırlı biri", "%82 · Keskin",
                "Bağırmazsın ama tek bir cümleyle karşı tarafı üç gün düşündürürsün."),
            D: r("Aşırı senarist", "🎬", "#FF9F1C", "%15", "Net konuşan biri", "%64 · Duygusal",
                "Tek bir \"ok\" cevabından ayrılık sahnesi çıkarıp kendi kendine üzülebiliyorsun.")
        },
        extendedResults: [
            r("Ghosting ustası", "👻", "#B388FF", "%11", "Çok sabırlı biri", "%78 · Kaçak",
                "İşler ciddileşince ortadan kayboluyorsun. İlgi gelince soğuyorsun, karşı taraf uzaklaşınca geri dönüyorsun."),
            r("Arşivci dedektif", "🕵️", "#3A86FF", "%11", "Saklayacak bir şeyi olmayan biri", "%85 · Dedektif",
                "Hangi fotoğrafı kaçta beğenmiş, kimi ne zaman takip etmiş, hepsi kafanda duruyor."),
            r("Pasif agresif stratejist", "🎭", "#FF5D8F", "%10", "Sakin ve sabırlı biri", "%82 · Keskin",
                "Bağırmazsın ama tek bir cümleyle karşı tarafı üç gün düşündürürsün."),
            r("Aşırı senarist", "🎬", "#FF9F1C", "%12", "Net konuşan biri", "%64 · Duygusal",
                "Tek bir \"ok\" cevabından ayrılık sahnesi çıkarıp kendi kendine üzülebiliyorsun."),
            r("İmalı story şairi", "📲", "#B388FF", "%9", "İmaları çözen biri", "%69 · Dolaylı",
                "Doğrudan konuşmak yerine şarkı sözleri ve yarım cümlelerle içindekini dışarı vuruyorsun."),
            r("Eski defter savcısı", "📁", "#3A86FF", "%10", "Şeffaf ve tutarlı biri", "%75 · Hatırlatıcı",
                "Dört ay önceki konuyu bile taze tutuyor, tartışma anında kanıt gibi masaya koyuyorsun."),
            r("Kontrol kulesi", "📡", "#FF5D8F", "%9", "Güven veren biri", "%72 · Tetikte",
                "Planlar, saatler ve detaylar senin kontrolünde olunca rahat ediyorsun; belirsizlik seni geriyor."),
            r("Kıyaslama tuzağı", "⚖️", "#FF9F1C", "%9", "Değer hissettiren biri", "%57 · Hassas",
                "Kendini geçmiştekilerle ya da çevrendekilerle ölçüp gereksiz yere geri çekilebiliyorsun."),
            r("Soğuk duş modu", "🧊", "#7BE0AD", "%10", "Sabırlı ve yapıcı biri", "%60 · Mesafeli",
                "Kırıldığında veya sıkıldığında ısıyı anında düşürüp buz gibi bir sessizliğe çekiliyorsun."),
            r("Dengeyi tutan nadir tip", "🌿", "#C6FF3D", "%9", "Samimi ve net biri", "%24 · Kontrollü",
                "Kırmızı bayrakların farkındasın ve çoğu zaman abartmadan toparlamayı biliyorsun.")
        ]
    },
    {
        id: "mesajlasma-tipi",
        title: "Mesajlaşma tipin hangisi?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "💬",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Mavi tik, son görülme, sesli mesaj. Telefonun senin hakkında ne biliyor?",
        questions: [
            q("Bir mesaj geldi, telefon elinde değil.",
                "Dönüp hemen bakarım. Beklemek bana göre değil.",
                "\"Sonra bakarım\" derim. Altı saat sonra aklıma gelir.",
                "Okumak yerine sesli mesaj atarım. Daha rahat.",
                "\"Tm\" yazar geçerim."),
            q("Gece yarısı bir arkadaş sana derdini anlatmak istedi.",
                "Telefona sarılırım, sabaha kadar dinlerim.",
                "Uyuyakalmışım gibi görünür, sabah dönerim.",
                "Sesli mesajla uzun uzun anlatırım.",
                "\"Yarın konuşalım\" derim."),
            q("Birinin mesajına nasıl başlarsın?",
                "\"Naber, ne yapıyorsun, nasılsın?\"",
                "\"Selam, müsait olunca yaz.\"",
                "Bir ses kaydı atarım.",
                "\"Slm.\""),
            q("Emoji kullanımın nasıl?",
                "Her cümlede en az iki tane.",
                "Çok azıyla yetinirim, 🙂 yeterli.",
                "Ses tonum emoji yerine geçiyor.",
                "Hiç kullanmam, nokta bile koymam."),
            q("Mavi tik konusunda ne düşünüyorsun?",
                "Açık dursun, saklayacak bir şeyim yok.",
                "Kapalı. Rahat olmak istiyorum.",
                "Önemsemiyorum, zaten çoğunu sesli cevaplarım.",
                "Açık ama cevap vermeyeceğim."),
            q("Grup sohbetinde ne yaparsın?",
                "Her mesaja bir cevap yazarım.",
                "Sessiz üyeyim, yalnızca önemli yerlere dahil olurum.",
                "Sesli mesajlarla ortamı doldururum.",
                "Sadece tepki atarım."),
            q("Biri sana uzun bir paragraf yazdı.",
                "Karşılık olarak uzun bir cevap yazarım.",
                "Okurum, cevabı sonra düşünürüm.",
                "Aramam daha kolay.",
                "\"Evet\" derim."),
            q("Sevdiğin birine sabah ne yazarsın?",
                "\"Günaydın!\" fotoğraflı, ışıltılı.",
                "Öğlen \"günaydın\" yazarım.",
                "Kısa bir ses kaydı atarım.",
                "\"Sbh.\""),
            q("Bildirim yığıldı, ne yaparsın?",
                "Hepsini sırayla cevaplarım.",
                "Hiçbirine bakmam, sonra tek tek bakarım.",
                "Önemlilere sesli cevap veririm.",
                "Seçip bir kelimeyle geçerim."),
            q("Mesajla ilgili en büyük kusurun?",
                "Çok hızlı yazmam.",
                "Geç yazmam.",
                "Çok uzun ses kaydı atmam.",
                "Çok kısa yazmam.")
        ],
        results: {
            A: r("Anında cevapçı", "⚡", "#FF9F1C", "%27", "Rahat bir insan", "%35 · Heyecanlı",
                "Mesaj geldiğinde telefon neredeyse elinden kayıyor. Karşı tarafı bekletmeyi sevmezsin."),
            B: r("Altı saat sonra dönen", "🐢", "#FF5D8F", "%26", "Sabırlı biri", "%58 · Gecikmeli",
                "Mesajı görürsün, \"şimdi cevap veririm\" dersin ve unutursun."),
            C: r("Sesli mesaj ordusu", "🎙️", "#B388FF", "%21", "Sesi sevenler", "%47 · Gürültülü",
                "Yazmak yerine konuşuyorsun. Üç dakikalık ses kaydı seni anlatmaya yetiyor."),
            D: r("Tek kelimelik \"tm\"ci", "🪨", "#7BE0AD", "%26", "Net konuşan biri", "%62 · Kuru",
                "Her şeyi iki harfle halledebiliyorsun. Karşı taraf bazen kızgın mısın diye düşünüyor.")
        },
        extendedResults: [
            r("Anında cevapçı", "⚡", "#FF9F1C", "%11", "Rahat bir insan", "%35 · Heyecanlı", "Mesaj geldiğinde telefon neredeyse elinden kayıyor."),
            r("Altı saat sonra dönen", "🐢", "#FF5D8F", "%11", "Sabırlı biri", "%58 · Gecikmeli", "Mesajı görürsün, \"şimdi cevap veririm\" dersin ve unutursun."),
            r("Sesli mesaj ordusu", "🎙️", "#B388FF", "%10", "Sesi sevenler", "%47 · Gürültülü", "Yazmak yerine konuşuyorsun; uzun ses kayıtları sende klasik."),
            r("Tek kelimelik \"tm\"ci", "🪨", "#7BE0AD", "%11", "Net konuşan biri", "%62 · Kuru", "Kısa ve öz yazıyorsun; duygularını satırlara yaymıyorsun."),
            r("Gece muhabbetçisi", "🦉", "#3A86FF", "%10", "Gece kuşu biri", "%31 · Akşamcı", "Gündüz kısa, gece yarısı uzun sohbetlerin insanısın."),
            r("Tepki emojicisi", "😂", "#C6FF3D", "%10", "Esprili biri", "%22 · Pratik", "Uzun yazmak yerine tek bir emojiyle olayı bağlıyorsun."),
            r("Mavi tik kaçkını", "🙈", "#B388FF", "%9", "Alan tanıyan biri", "%44 · Gizli", "Okumadan anlamak, cevap vermeden düşünmek istiyorsun."),
            r("Aramacı klasik", "📞", "#7BE0AD", "%10", "Samimi biri", "%19 · Doğrudan", "Yazışmak yerine iki dakikada arayıp konuşmayı seçiyorsun."),
            r("Bildirim biriktiren", "📥", "#FF5D8F", "%9", "Anlayışlı biri", "%49 · Dalgalı", "Bildirimler birikir, müsait olunca tek seferde hepsine dönersin."),
            r("Ritme uyan ayna", "🪞", "#3A86FF", "%9", "Uyumlu biri", "%27 · Dengeli", "Karşı tarafın hızına ve üslubuna göre kendi tonunu ayarlıyorsun.")
        ]
    },
    {
        id: "ilk-bulusma-tipi",
        title: "İlk buluşmada hangi tipsin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "☕",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Heyecandan susmayan mısın, soru yağdıran mı, yoksa planı baştan yapan mı?",
        questions: [
            q("Buluşma yerine geldin. Karşındaki henüz yok.",
                "Telefonu bırakıp etrafı izlemeye başlarım, heyecanla konuşmaya hazırım.",
                "Ne soracağımı düşünürüm. Kafamda liste hazır.",
                "Masayı seçerim. En iyi yer kimin için, ona göre.",
                "Çıkıp bir yürüyüş yapmak için bahane ararım."),
            q("Sohbet ilk dakikalarda nasıl başlıyor?",
                "Sorulmadan kendi hikâyelerimi anlatırım.",
                "\"Peki sen ne yaparsın, neyi seversin, nerede büyüdün?\"",
                "\"Ne içelim, ne yiyelim, yer beğendin mi?\"",
                "\"Merhaba\" derim, sonra uzun bir sessizlik olur."),
            q("Hesap konusunda tavrın?",
                "Ortam gerginse bile espriyle hallederim.",
                "Hesap gelince bile bir soru sorarım.",
                "Daha önceden plan yaparım, kim ne öder belli.",
                "Önce susarım, sonra yarım ağızla \"ben ödeyeyim\" derim."),
            q("Karşındaki bir şaka yaptı, komik değil.",
                "Yine de güler, devam ederim.",
                "Dikkatle dinleyip ne demek istediğini analiz ederim.",
                "Konuyu hemen değiştiririm.",
                "Hafifçe gülümserim, karşılık vermem."),
            q("Telefonunu ne yapıyorsun?",
                "Masada, ekranı aşağıda.",
                "Cebimde, sormazsa çıkarmam.",
                "Saati kontrol edeyim, sonra yerine koyarım.",
                "Elimde, gergin anlarda bakarım."),
            q("Karşındaki sessiz kaldı.",
                "Hemen bir hikâye anlatırım.",
                "Yeni bir soru sorarım.",
                "Plana dönüp bir sonraki adımı konuşurum.",
                "Ben de susarım, çay içmeye devam ederim."),
            q("Buluşma güzel gidiyor, saat ilerledi.",
                "Daha anlatacak çok şeyim var.",
                "Daha sorulacak çok şey var.",
                "Bir sonraki plan için fikir veririm.",
                "Bu kadar konuşmak yeterliydi, eve gitmeliyim."),
            q("İlk buluşmada kıyafetini nasıl seçtin?",
                "Heyecandan üç kez değiştirdim.",
                "Rahat ama düzgün. Soru sorarken rahat olmalıyım.",
                "Önceden hazırladığım kombin.",
                "Elime ilk geleni giydim."),
            q("Ayrılırken ne diyorsun?",
                "\"Çok eğlendim, tekrar görüşelim!\"",
                "\"Seninle konuşmak çok ilginçti.\"",
                "\"Bir dahaki sefere şuraya gidelim.\"",
                "\"Eh, iyiydi.\""),
            q("Eve dönerken aklında ne var?",
                "Çok fazla konuştum mu acaba?",
                "Neleri öğrenemedim?",
                "Bir sonraki buluşma planı.",
                "Keşke biraz daha rahat olsaydım.")
        ],
        results: {
            A: r("Durmadan konuşan", "🗣️", "#FF9F1C", "%28", "İyi bir dinleyici", "%30 · Neşeli", "Heyecanını sohbete döküyorsun; hikâyeler art arda geliyor."),
            B: r("Röportajcı", "🎤", "#3A86FF", "%24", "Kendini anlatmayı sevmeyen biri", "%38 · Meraklı", "Karşındakini tanımak için bolca soru soruyorsun."),
            C: r("Organizatör", "📋", "#7BE0AD", "%26", "Planı sevmeyen biri", "%32 · Düzenli", "Mekan, saat, akış hepsi senden."),
            D: r("Sessiz gözlemci", "🫥", "#B388FF", "%22", "Konuşkan biri", "%25 · Çekingen", "İlk dakikalarda ağır görünsem de güvenince açılıyorsun.")
        },
        extendedResults: [
            r("Durmadan konuşan", "🗣️", "#FF9F1C", "%11", "İyi bir dinleyici", "%30 · Neşeli", "Heyecanını sohbete döküyorsun; hikâyeler art arda geliyor."),
            r("Röportajcı", "🎤", "#3A86FF", "%10", "Kendini anlatmayı sevmeyen biri", "%38 · Meraklı", "Karşındakini tanımak için bolca soru soruyorsun."),
            r("Organizatör", "📋", "#7BE0AD", "%11", "Planı sevmeyen biri", "%32 · Düzenli", "Mekan, saat, akış hepsi senden."),
            r("Sessiz gözlemci", "🫥", "#B388FF", "%10", "Konuşkan biri", "%25 · Çekingen", "İlk dakikalarda ağır görünsem de güvenince açılıyorsun."),
            r("Espriyle buz kıran", "✨", "#C6FF3D", "%10", "Neşeli biri", "%19 · Esprili", "Gergin anları küçük şakalarla yumuşatıyorsun."),
            r("Yürüyüş & kahve insanı", "🚶", "#7BE0AD", "%10", "Doğal biri", "%16 · Rahat", "Masada kasılmak yerine yürürken daha rahat sohbet ediyorsun."),
            r("Kombin stresi yaşayan", "🧥", "#FF5D8F", "%9", "Anlayışlı biri", "%34 · Özenli", "Ne giyeceğine saatlerce kafa yorup sonra en rahatine dönüyorsun."),
            r("İkinci randevu planlayıcısı", "🗓️", "#3A86FF", "%9", "Net biri", "%23 · İleri bakan", "Elektrik tuttuysa bir sonraki planı şimdiden kuruyorsun."),
            r("Kendi halinde sade", "🍃", "#C6FF3D", "%9", "Samimi biri", "%15 · Sade", "Rol yapmadan, kasıntısız kendi halinle duruyorsun."),
            r("Buluşma sonrası analizci", "🧠", "#B388FF", "%9", "Açık sözlü biri", "%36 · Düşünceli", "Eve dönünce konuşulanları kafanda tekrar tartıyorsun.")
        ]
    },
    {
        id: "komsu-tipi",
        title: "Nasıl bir komşusun?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🏠",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Kapıyı çalan mı, çalmayan mı, yoksa merdiven boşluğunda herkesi tanıyan mı?",
        questions: [
            q("Yeni biri taşındı. Ne yaparsın?",
                "Hemen kapısını çalıp hoş geldin derim, bir şeyler ikram ederim.",
                "Uzaktan izlerim, tanıyana kadar mesafeli dururum.",
                "Asansörde karşılaşınca selam veririm, o kadar.",
                "Önce kim olduğunu, nereden geldiğini öğrenirim."),
            q("Komşunun müziği gece yüksek.",
                "Kapısını çalıp kibarca söylerim.",
                "Duymamış gibi yaparım, sabaha kadar dayanırım.",
                "Duvara vururum, anlasın.",
                "Polisi aramakla aramamak arasında gider gelirim."),
            q("Apartmanda bir sorun var, toplantı yapılacak.",
                "Toplantıyı ben organize ederim.",
                "Katılırım ama konuşmam.",
                "Katılmam, karar neyse uyarım.",
                "Katılırım ve herkesin derdini dinlerim."),
            q("Komşunun çocuğu hasta, acil bir şeye ihtiyaç var.",
                "Elimde ne varsa veririm, hatta gider alırım.",
                "Kapımı çalarlarsa yardım ederim.",
                "Haberim olmaz, kimse söylemez.",
                "Yardım ederim ama sonra karşılık beklerim."),
            q("Merdiven boşluğunda karşılaştınız.",
                "Uzun uzun sohbet ederim, halini hatırını sorarım.",
                "Kısa bir \"merhaba\" deyip geçerim.",
                "Başımla selam veririm, hızlıca geçerim.",
                "Göz teması kurmam, telefonuma bakarım."),
            q("Komşunun kargosu sana geldi.",
                "Hemen kapısına götürürüm.",
                "Kapısının önüne bırakırım.",
                "Ben almam, kargocuya geri veririm.",
                "Açarım, ne olduğuna bakarım, sonra götürürüm."),
            q("Komşunun evinden garip sesler geliyor.",
                "Kapısını çalıp bir şey var mı diye sorarım.",
                "Duymamış gibi yaparım.",
                "Kapıdan dinlerim, sonra karar veririm.",
                "Hemen yönetime haber veririm."),
            q("Sana bir şey ikram edildi.",
                "Teşekkür ederim, karşılığında bir şey yaparım.",
                "Alırım, teşekkür ederim.",
                "Almak istemem ama geri çeviremem.",
                "Alırım ama ne zaman karşılık vereceğimi düşünürüm."),
            q("Komşun sana bir sır verdi.",
                "Kimseye söylemem, sır bende kalır.",
                "Bir kişiye söylerim, o da sır tutar.",
                "Söylerim ama kimseye söylemez.",
                "Söylerim, çünkü bana da söylenmişti."),
            q("Tatilden döndün.",
                "Herkese bir şey getirmişimdir.",
                "Bir iki kişiye getirmişimdir.",
                "Kimseye getirmem, ne gerek var.",
                "Getirmişimdir ama kimseye vermemişimdir.")
        ],
        results: {
            A: r("Apartmanın annesi", "🏡", "#FF9F1C", "%28", "Herkesle iyi geçinen biri", "%5 · Sıcakkanlı", "Kapıyı ilk çalan, ilk yardım eden sensin."),
            B: r("Kibar mesafeli", "🚪", "#3A86FF", "%27", "Sınırlarını bilen biri", "%22 · Mesafeli", "Selam verirsin ama kimsenin hayatına fazla karışmazsın."),
            C: r("Duvara vuran", "🔨", "#FF5D8F", "%22", "Sabırlı bir komşu", "%65 · Sinirli", "Gürültüye tahammülün yok, sinyali hemen verirsin."),
            D: r("Dedektif komşu", "🔍", "#B388FF", "%23", "Gizemli bir komşu", "%58 · Meraklı", "Binadaki her hareketten haberin var.")
        },
        extendedResults: [
            r("Apartmanın annesi", "🏡", "#FF9F1C", "%11", "Herkesle iyi geçinen biri", "%5 · Sıcakkanlı", "Kapıyı ilk çalan, ilk yardım eden sensin."),
            r("Kibar mesafeli", "🚪", "#3A86FF", "%11", "Sınırlarını bilen biri", "%22 · Mesafeli", "Selam verirsin ama kimsenin hayatına fazla karışmazsın."),
            r("Duvara vuran", "🔨", "#FF5D8F", "%10", "Sabırlı bir komşu", "%65 · Sinirli", "Gürültüye tahammülün yok, sinyali hemen verirsin."),
            r("Dedektif komşu", "🔍", "#B388FF", "%10", "Gizemli bir komşu", "%58 · Meraklı", "Binadaki her hareketten haberin var."),
            r("Kargo teslimatçısı", "📦", "#7BE0AD", "%10", "Güvenilir biri", "%12 · Yardımsever", "Komşunun kargosunu eksiksiz kapısına bırakan vefalı el."),
            r("Asansör selamcısı", "🛗", "#3A86FF", "%10", "Rahat biri", "%14 · Kibar", "Kısa, net ve saygılı bir selamla günü kurtarırsın."),
            r("Toplantı organizatörü", "📋", "#C6FF3D", "%9", "Düzenli biri", "%34 · Yönetici", "Aidat, bakım, ortak karar hepsini toparlayan kişi."),
            r("Sır kasası", "🤐", "#B388FF", "%9", "Dürüst biri", "%11 · Güvenilir", "Duyduğun hiçbir şeyi dışarı sızdırmazsın."),
            r("Tatilden hediye getiren", "🎁", "#FF9F1C", "%9", "İçten biri", "%13 · Cömert", "Dönüşte mutlaka ufak bir hediye ya da ikram düşünürsün."),
            r("Sessiz kat sakini", "🔇", "#7BE0AD", "%12", "Huzur arayan biri", "%16 · Sakin", "Kendi halinde, sessiz ve kimseye yük olmayan komşu.")
        ]
    },
    {
        id: "arkadas-tipi",
        title: "Arkadaş grubunda hangi tipsin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "👥",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Grup lideri mi, sessiz üye mi, yoksa ortamı kurtaran mı?",
        questions: [
            q("Grup planı yapılıyor. Kim karar veriyor?",
                "Ben, çünkü en iyi planı ben yaparım.",
                "Herkes fikrini söyler, ben toparlarım.",
                "Karar verilir, ben uyarım.",
                "Ben zaten her yere varım, fark etmez."),
            q("Grupta bir tartışma çıktı.",
                "Ben yönetirim, herkesi dinlerim.",
                "Taraf tutmam, sakin kalırım.",
                "Gülerim, ortamı yumuşatırım.",
                "Karışmam, kendi haline bırakırım."),
            q("Bir arkadaşın zor durumda.",
                "Hemen yanında olurum.",
                "Dinlerim, tavsiye veririm.",
                "Espriyle moral veririm.",
                "Zamanı gelince konuşurum."),
            q("Grup sohbetinde en çok kim yazar?",
                "Ben, her şeye bir cevabım var.",
                "Aktif üyeler, ben arada bakarım.",
                "Sessiz üyeyim, önemli şeylerde yazarım.",
                "Ben, çünkü ortamı canlı tutarım."),
            q("Birisi gruptan ayrıldı.",
                "Sebebini öğrenmeye çalışırım.",
                "Üzülürüm ama saygı duyarım.",
                "Fark etmem, sonra fark ederim.",
                "Geri dönmesi için mesaj atarım."),
            q("Grup buluşmasına kim gelmeyecek?",
                "Ben, çünkü başka planım var.",
                "Kim gelmezse gelsin, ben gelirim.",
                "Herkes gelir, ben de gelirim.",
                "Ben gelmeyeceğim ama kimseye söylemem."),
            q("Grup içinde bir kriz çıktı.",
                "Ben çözerim.",
                "Birlikte çözeriz.",
                "Krizi büyütmem, konuyu değiştiririm.",
                "Krizi izleyip sonra konuşurum."),
            q("Bir arkadaşın seni aradı, acil bir şey var.",
                "Hemen koşarım.",
                "Telefonda ne olduğunu sorarım.",
                "Müsait olunca dönerim.",
                "Mesaj atarım, sonra ararım."),
            q("Grubun en sevilen üyesi kim?",
                "Ben, çünkü herkesi ben tanıyorum.",
                "Herkes, çünkü grupta sevilmeyen yok.",
                "Sessiz olan, çünkü en derin o.",
                "En komik olan, çünkü herkesi güldürüyor."),
            q("Grup dağıldı, ne olur?",
                "Yeni bir grup kurarım.",
                "Arada bir görüşürüz.",
                "Bağlantı kopar, kimse aramaz.",
                "Ben ararım, kopmasın diye.")
        ],
        results: {
            A: r("Grup lideri", "👑", "#FF9F1C", "%27", "Takipçi bir arkadaş", "%45 · Otoriter", "Grubun motoru sensin; planı yapan ve toparlayan hep sen."),
            B: r("Dengeci", "⚖️", "#3A86FF", "%25", "Her türlü arkadaş", "%15 · Adil", "Grupta herkesi dinleyen, dengeyi kuran sensin."),
            C: r("Neşe kaynağı", "😂", "#7BE0AD", "%26", "Ciddi bir arkadaş", "%20 · Eğlenceli", "Grup seninle gülüyor; zor anlarda ortamı yumuşatıyorsun."),
            D: r("Sessiz üye", "🫥", "#B388FF", "%22", "Konuşkan bir arkadaş", "%30 · Mesafeli", "Az konuşsan da varlığın hissediliyor.")
        },
        extendedResults: [
            r("Grup lideri", "👑", "#FF9F1C", "%11", "Takipçi bir arkadaş", "%45 · Otoriter", "Grubun motoru sensin; planı yapan ve toparlayan hep sen."),
            r("Dengeci", "⚖️", "#3A86FF", "%11", "Her türlü arkadaş", "%15 · Adil", "Grupta herkesi dinleyen, dengeyi kuran sensin."),
            r("Neşe kaynağı", "😂", "#7BE0AD", "%11", "Ciddi bir arkadaş", "%20 · Eğlenceli", "Grup seninle gülüyor; zor anlarda ortamı yumuşatıyorsun."),
            r("Sessiz üye", "🫥", "#B388FF", "%10", "Konuşkan bir arkadaş", "%30 · Mesafeli", "Az konuşsan da varlığın hissediliyor."),
            r("Acil durum dostu", "🚑", "#FF5D8F", "%10", "Vefalı biri", "%12 · Sadık", "Zor anda ilk aranan, lafı uzatmadan yetişen kişi."),
            r("Grup birleştirici", "🧲", "#C6FF3D", "%10", "Samimi biri", "%14 · Sosyal", "Dağılan bağları toparlayan, herkesi bir araya getiren dost."),
            r("Gizli iptalci", "👻", "#B388FF", "%9", "Anlayışlı biri", "%38 · Kaçamak", "Son dakikada plan değiştiren ama telafi etmeyi bilen tip."),
            r("Akışa uyan joker", "🃏", "#7BE0AD", "%9", "Rahat biri", "%16 · Esnek", "\"Nereye gidiyorsak ben varım\" diyen uyumlu üye."),
            r("Derin sohbetçi", "🌙", "#3A86FF", "%9", "Açık biri", "%18 · Anlayışlı", "Kalabalık şamatadan çok birebir derin muhabbetlerde açılıyorsun."),
            r("Grup arabulucusu", "🕊️", "#C6FF3D", "%10", "Sakin biri", "%15 · Yapıcı", "Küskünlükleri uzatmadan tatlıya bağlayan ara bulucu.")
        ]
    },
    {
        id: "davet-tipi",
        title: "Davetlerde hangi tipsin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🥂",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Erken gelen mi, geç gelen mi, yoksa hiç gitmeyen mi?",
        questions: [
            q("Bir davet aldın.", "Hemen kabul ederim.", "Duruma göre, keyfim varsa.", "Reddederim, kalabalığı sevmem.", "Giderim ama kısa kalırım."),
            q("Davete ne zaman gidersin?", "Tam zamanında, belki biraz erken.", "10-15 dakika geç.", "Yarım saat geç.", "Hiç gitmem."),
            q("Davette ne yaparsın?", "Herkesle sohbet ederim.", "Birkaç kişiyle derin sohbet.", "Köşede durur, izlerim.", "Yemeklere odaklanırım."),
            q("Tanımadığın biriyle karşılaştın.", "Hemen tanışır, sohbet başlatırım.", "Selam verir, geçerim.", "Göz teması kurmam.", "Tanıdık biri gelene kadar beklerim."),
            q("Davette sıkıldın.", "Yeni biriyle tanışmaya çalışırım.", "Telefonuma bakarım.", "Bir bahane bulup çıkarım.", "Ev sahibine teşekkür edip giderim."),
            q("Davette yiyecekler.", "Her şeyden tadarım.", "Sevdiğim şeyleri alırım.", "Az yerim, kalabalıkta yemem.", "Tabak doldururum, aç gitmişim."),
            q("Davet ne zaman biter?", "Son kişi gidene kadar kalırım.", "Makul bir saatte çıkarım.", "Erken çıkarım.", "Zaten gitmemiştim."),
            q("Davet sonrası ne yaparsın?", "Herkesle vedalaşır, teşekkür ederim.", "Sessizce çıkarım.", "Eve gider, dinlenirim.", "Birine mesaj atar, sohbeti sürdürürüm."),
            q("Yeni bir davet aldın.", "Hemen plan yaparım.", "Gidebilirim, bakarız.", "Gitmem, evde rahatım.", "Giderim, ama kısa kalırım."),
            q("Davetlerde en çok neyi seversin?", "İnsanlarla tanışmayı.", "Yemekleri.", "Ortamı, müziği.", "Giyinmeyi, hazırlanmayı.")
        ],
        results: {
            A: r("Davet yıldızı", "⭐", "#FF5D8F", "%28", "Sakin bir arkadaş", "%10 · Dışa dönük", "Davetlerde parlıyor, herkesle iletişim kuruyorsun."),
            B: r("Dengeli davetli", "⚖️", "#3A86FF", "%26", "Her türlü insan", "%15 · Dengeli", "Davetlere gidiyor, kendi sınırlarını da koruyorsun."),
            C: r("Ev kuşu", "🏠", "#7BE0AD", "%23", "Dışa dönük bir arkadaş", "%20 · İçe dönük", "Davetler yerine kendi alanını tercih ediyorsun."),
            D: r("Kısa ziyaretçi", "⏱️", "#FF9F1C", "%23", "Uzun kalan biri", "%30 · Mesafeli", "Görünüp, sohbet edip, tadında ayrılıyorsun.")
        },
        extendedResults: [
            r("Davet yıldızı", "⭐", "#FF5D8F", "%11", "Sakin bir arkadaş", "%10 · Dışa dönük", "Davetlerde parlıyor, herkesle iletişim kuruyorsun."),
            r("Dengeli davetli", "⚖️", "#3A86FF", "%11", "Her türlü insan", "%15 · Dengeli", "Davetlere gidiyor, kendi sınırlarını da koruyorsun."),
            r("Ev kuşu", "🏠", "#7BE0AD", "%10", "Dışa dönük bir arkadaş", "%20 · İçe dönük", "Davetler yerine kendi alanını tercih ediyorsun."),
            r("Kısa ziyaretçi", "⏱️", "#FF9F1C", "%10", "Uzun kalan biri", "%30 · Mesafeli", "Görünüp, sohbet edip, tadında ayrılıyorsun."),
            r("İkram & sofra gurmesi", "🍽️", "#C6FF3D", "%10", "Keyifli biri", "%14 · Gurme", "Davetin menüsünü ve ikramlarını en iyi değerlendiren konuk."),
            r("Köşe gözlemcisi", "👀", "#B388FF", "%10", "Sıcak biri", "%19 · Gözlemci", "Kalabalığın ortasında kendi sakin gözlem köşeni buluyorsun."),
            r("Sonuna kadar kalan", "🎉", "#FF5D8F", "%9", "Esnek biri", "%24 · Enerjik", "Ortam sardıysa ışıkları kapatana kadar kalabiliyorsun."),
            r("Kibar teşekkür eden", "💐", "#7BE0AD", "%10", "Samimi biri", "%9 · Nazik", "Ev sahibine incelik göstermeyi hiç atlamıyorsun."),
            r("Moduna göre gelen", "🌤️", "#3A86FF", "%10", "Anlayışlı biri", "%22 · Dalgalı", "O günkü enerjine göre karar veriyorsun."),
            r("Yeni yüz avcısı", "🤝", "#FF9F1C", "%10", "Açık biri", "%16 · Sosyal", "Yeni insanlarla tanışıp sohbet açmayı seviyorsun.")
        ]
    },

    // ==========================================
    // YENİ İLİŞKİ TESTLERİ (TOPLAM 15 İLİŞKİ TESTİ İÇİN)
    // ==========================================
    {
        id: "iliski-gece-3-tribi",
        title: "Gece 3'te hangi ilişki krizisin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🌙",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: true,
        desc: "Saat 02.47, tek tik var ama çevrimiçi değil. Sen bu senaryoda nasıl bir ruh haline giriyorsun?",
        questions: [
            q("Mesaja 25 dakika cevap gelmeyince ilk refleksin nedir?", "Başka işle oyalanırım.", "Son görülme açık mı bakarım.", "Ufak bir \"sağ sağ\" yazarım.", "İlişkiyi zihnimde bitiririm."),
            q("Karşı taraf \"çok yorgunum erken uyuyacağım\" dediğinde?", "İyi geceler dilerim.", "Acaba kimle konuşuyor diye kurarım.", "Sabah hesap sorarım.", "Ben de hemen kapanırım."),
            q("Eski bir fotoğraf veya beğeni gördüğünde?", "Umursamam.", "İçten içe not alırım.", "Konuyu dolaylı yoldan açarım.", "Direkt sorarım."),
            q("Tartışma sırasında en sık kullandığın cümle?", "Sakin konuşalım.", "Hep aynı şeyi yapıyorsun.", "Sen bilirsin.", "Ben ne yaptım ki?"),
            q("Küs kaldığınızda ilk adımı kim atar?", "Haklıysam beklerim.", "Uzamasın diye ben yazarım.", "İma dolu paylaşım atarım.", "İnatlaşırım."),
            q("Güven kırıldığında ne kadar sürede toparlarsın?", "Konuşup çözersek geçer.", "Çok zor, uzun sürer.", "Tam geçmez, hep aklımda kalır.", "Tek kalemde silerim."),
            q("Kıskançlık seviyen sence nerede?", "Neredeyse hiç yok.", "Tatlı dozda var.", "Belli etmemeye çalışırım.", "Radarlarım hep açık."),
            q("İlişkide en tahammül edemediğin şey?", "Yalan ve gizlilik.", "İlgisizlik.", "Saygısızlık.", "Kararsızlık."),
            q("Gelecek planı konuşulunca modun?", "Heyecanlanırım.", "Gerçekçi bakarım.", "Konuyu değiştiririm.", "Baskı hissederim."),
            q("İlişkideki en büyük zayıf noktan?", "Fazla fedakarlık.", "Aşırı şüphe.", "İletişimi kapatmak.", "Gurur.")
        ],
        results: {
            A: r("Gece vardiyası dedektifi", "🕵️‍♂️", "#3A86FF", "%12", "Şeffaf ve net biri", "%76 · Dedektif", "Gece yarısı tek bir detaydan koca bir senaryo kurabiliyorsun."),
            B: r("Soğuk duvar modu", "🧊", "#B388FF", "%13", "Sabırlı ve anlayışlı biri", "%61 · Mesafeli", "Sesini yükseltmiyorsun ama ortamı buz gibi yapıyorsun."),
            C: r("Gurur kalesi", "🏰", "#FF5D8F", "%12", "Alttan alabilen ama net biri", "%56 · İnatçı", "İlk adımı atmak senin için kale surlarını indirmek gibi."),
            D: r("Dengeli partner", "⚖️", "#7BE0AD", "%15", "Olgun ve uyumlu biri", "%21 · Dengeli", "Gece krizlerine kapılmadan konuyu mantıkta tutabiliyorsun.")
        },
        extendedResults: [
            r("Gece vardiyası dedektifi", "🕵️‍♂️", "#3A86FF", "%10", "Şeffaf ve net biri", "%76 · Dedektif", "Gece yarısı tek bir detaydan koca bir senaryo kurabiliyorsun."),
            r("Soğuk duvar modu", "🧊", "#B388FF", "%10", "Sabırlı ve anlayışlı biri", "%61 · Mesafeli", "Sesini yükseltmiyorsun ama ortamı buz gibi yapıyorsun."),
            r("Gurur kalesi", "🏰", "#FF5D8F", "%10", "Alttan alabilen ama net biri", "%56 · İnatçı", "İlk adımı atmak senin için kale surlarını indirmek gibi."),
            r("Dengeli partner", "⚖️", "#7BE0AD", "%12", "Olgun ve uyumlu biri", "%21 · Dengeli", "Gece krizlerine kapılmadan konuyu mantıkta tutabiliyorsun."),
            r("Aşırı fedakar kurtarıcı", "🩹", "#FF9F1C", "%10", "Vefalı biri", "%32 · Verici", "Kendini unutup karşı tarafın yükünü sırtlıyorsun."),
            r("Erken kaçış pilotu", "🛫", "#B388FF", "%9", "Güven veren biri", "%59 · Kaçak", "Baskı hissedince radar dışına çıkma eğilimin yüksek."),
            r("Sorgu yargıcı", "⚖️", "#FF5D8F", "%9", "Açık ve tutarlı biri", "%71 · Keskin", "Detayları tek tek masaya yatırıp çelişki arıyorsun."),
            r("Huzur bekçisi", "🕊️", "#7BE0AD", "%10", "Samimi ve yapıcı biri", "%16 · Sakin", "Kaosun içinde bile sakin kalmaya çalışıyorsun."),
            r("İma ustası", "🎭", "#C6FF3D", "%10", "İmaları çözen biri", "%65 · İmalı", "Doğrudan sormak yerine dolaylı mesajlar bırakıyorsun."),
            r("Geceye yenilen romantik", "🌌", "#3A86FF", "%10", "Sıcak biri", "%45 · Duygusal", "Gece yarısı duyguların derinleşiyor, ufak şeyleri büyütüyorsun.")
        ]
    },
    {
        id: "iliski-eski-defterler",
        title: "Eski defterleri ne kadar kapalı tutuyorsun?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🗂️",
        bannerColor: "#C6FF3D",
        duration: "2 dk",
        trending: false,
        desc: "Geçmiş gerçekten geçmişte mi kaldı, yoksa bir bildirimle her şey yeniden mi başlıyor?",
        questions: [
            q("Eski sevgilin özel bir günde yazarsa?", "Kibar ve mesafeli cevap veririm.", "Cevap vermem.", "Eski anılar aklıma düşer.", "Merakla sohbeti uzatırım."),
            q("Eski fotoğraflar ve mesajlar?", "Çoğunu kaldırırım/silerim.", "Öylece durur, bakmam.", "Arada nostalji yaparım.", "Anında temizlerim."),
            q("Yeni birine başlarken geçmiş nasıl durur?", "Tamamen kapanmış olur.", "Kalıntıları biraz kalır.", "Kıyaslama yapmamaya çalışırım.", "Hemen unuturum."),
            q("Eski sevgilinin yeni bir şeyini duyunca?", "Umurumda olmaz.", "Bir anlık merak eder.", "İçten içe analiz yaparım.", "İyi olsun der geçerim."),
            q("Ayrılık sonrası en çok ne zorlar?", "Alışkanlıklar.", "Hayal kırıklığı.", "Yalnızlık hissi.", "Gurur."),
            q("Eski bir şarkı veya mekan?", "Sadece şarkı/mekan.", "Kısa bir anı çağrıştırır.", "Modumu düşürebilir.", "Umursamam."),
            q("Geri dönme ihtimali sence?", "Biten bitmiştir.", "Şartlara göre değişir.", "Çok nadir mümkün.", "Kesinlikle hayır."),
            q("Yeni tanıştığın kişiye geçmişten bahsetme?", "Gerekirse dürüstçe anlatırım.", "Hiç açmam.", "Sadece ders çıkardıklarımı söylerim.", "Çok çabuk anlatırım."),
            q("Engellemek mi sessize almak mı?", "Duruma göre seçerim.", "Direkt siler geçerim.", "Sessize alırım.", "Hiçbirini yapmam."),
            q("Geçmişle yüzleşme tarzın?", "Çabuk kabullenirim.", "Zamanla sindiririm.", "Kafamda çok kurarım.", "Yeni sayfa açarak.")
        ],
        results: {
            A: r("Temiz sayfa uzmanı", "🧹", "#7BE0AD", "%14", "Şimdiye odaklanan biri", "%17 · Net", "Defteri kapattığında arkana bakmıyorsun."),
            B: r("Dijital arşivci", "🗂️", "#3A86FF", "%12", "Anlayışlı biri", "%42 · Hafızalı", "Her şeyi silmesen de göz önünde tutmuyorsun."),
            C: r("Kapanmamış parantez", "📎", "#FF5D8F", "%10", "Net ve güven veren biri", "%66 · Sorgulayan", "Zihninin bir köşesinde hâlâ soru işaretleri kalabiliyor."),
            D: r("Nostalji playlist'çisi", "🎧", "#B388FF", "%11", "Duygusal olarak derin biri", "%38 · Nostaljik", "Belirli şarkılar sende eski sahneleri oynatıyor.")
        },
        extendedResults: [
            r("Temiz sayfa uzmanı", "🧹", "#7BE0AD", "%11", "Şimdiye odaklanan biri", "%17 · Net", "Defteri kapattığında arkana bakmıyorsun."),
            r("Dijital arşivci", "🗂️", "#3A86FF", "%10", "Anlayışlı biri", "%42 · Hafızalı", "Her şeyi silmesen de göz önünde tutmuyorsun."),
            r("Kapanmamış parantez", "📎", "#FF5D8F", "%9", "Net ve güven veren biri", "%66 · Sorgulayan", "Zihninin bir köşesinde hâlâ soru işaretleri kalabiliyor."),
            r("Nostalji playlist'çisi", "🎧", "#B388FF", "%10", "Duygusal olarak derin biri", "%38 · Nostaljik", "Belirli şarkılar sende eski sahneleri oynatıyor."),
            r("Soğuk nevale filtresi", "❄️", "#3A86FF", "%10", "Sağlam duruşlu biri", "%25 · Mesafeli", "Bitmiş bir şeyin üstüne duygusal drama eklemiyorsun."),
            r("Ders çıkaran pragmatist", "📘", "#7BE0AD", "%11", "Olgun ve net biri", "%19 · Analitik", "Geçmişi bir tecrübe defteri gibi okuyorsun."),
            r("Sessize alan diplomat", "🔇", "#FF9F1C", "%10", "Huzur arayan biri", "%29 · Sakin", "Kavga gürültü sevmeden sessizce uzaklaşıyorsun."),
            r("Geleceğe kilitlenen", "🔒", "#C6FF3D", "%10", "İleriye bakan biri", "%16 · Kararlı", "Dünün muhasebesini uzatmadan bugüne odaklanıyorsun."),
            r("Meraklı gözlemci", "🔭", "#B388FF", "%9", "Açık ve rahat biri", "%45 · Meraklı", "Hikâyenin nasıl devam ettiği bazen merakını çekebiliyor."),
            r("Alışkanlık kırıcı", "🔄", "#FF9F1C", "%9", "Uyumlu biri", "%23 · Yenilikçi", "Eski rutinleri bırakıp yeni bir ritim kurmayı biliyorsun.")
        ]
    },
    {
        id: "iliski-kiskanclik-dozu",
        title: "Kıskançlık dozun hangi seviyede?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "📡",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Sevginin göstergesi mi, yoksa ufak bir kıvılcımla yangın mı çıkarıyorsun?",
        questions: [
            q("Partnerin yakın bir karşı cins arkadaşıyla kahve içse?", "Güvenirim, sorun etmem.", "Kim olduğunu merak ederim.", "İçim biraz sıkılır.", "Açıkça rahatsızlığımı söylerim."),
            q("Sosyal medyada beğeniler ve yorumlar?", "Hiç takılmam.", "Garip bir şey varsa dikkatimi çeker.", "Bazen gözüme takılır.", "Hassas noktalarımdan biri."),
            q("Kıskandığını nasıl belli edersin?", "Açık ve sakin konuşurum.", "Ses tonum ve tavrım değişir.", "Kıskanmamış gibi yaparım.", "Direkt söylerim."),
            q("Partnerinin kıskanılması hoşuna gider mi?", "Abartısızsa evet.", "Fark etmez.", "Bunalırım.", "Sevildiğimi hissettirir."),
            q("Kıskançlık yüzünden tartışma yaşasan?", "Sebebini net anlatırım.", "Abarttığımı fark edersem özür dilerim.", "Haklı olduğumu savunurum.", "Konuyu kapatırım."),
            q("Sınırlar ilişkide nasıl çizilmeli?", "Karşılıklı konuşarak.", "Doğal saygıyla.", "Net kurallarla.", "Esnek şekilde."),
            q("Şifre ve telefon mahremiyeti?", "Kişisel alan saygı görür.", "İhtiyaç duyulursa açık olabilir.", "Tam mahremiyet.", "Güven varsa sorun olmaz."),
            q("Kalabalık ortamlarda ilgi dağılınca?", "Rahatım.", "Biraz dikkat ederim.", "Yanında olmak isterim.", "Hemen fark ederim."),
            q("Kıskançlığın kaynağı sence ne?", "Değer kaybı korkusu.", "Güvensizlik.", "Sahiplenme.", "Dış etkenler."),
            q("Kıskanç bir partnerle anlaşabilir misin?", "Makul ölçüyse evet.", "Bunalırsam zorlanır.", "Güven vererek çözerim.", "Çok zor.")
        ],
        results: {
            A: r("Rahat ve güven veren", "🕊️", "#7BE0AD", "%14", "Özgür ama bağlı biri", "%16 · Rahat", "Kıskançlıkla alan daraltmıyorsun, güvene inanıyorsun."),
            B: r("Radarlı sahiplenici", "📡", "#FF9F1C", "%12", "Şeffaf ve tutarlı biri", "%52 · Radarlı", "Yanlış bir sinyali kaçırmıyor, sınırları önemsiyorsun."),
            C: r("Yüksek voltaj", "🔥", "#FF5D8F", "%10", "Sabırlı ve net biri", "%74 · Yoğun", "Duyguların yoğun ve sahiplenmen güçlü."),
            D: r("Sessiz şüpheci", "🌒", "#B388FF", "%11", "Güven veren biri", "%58 · İçe dönük", "Kıskandığını dışarı vurmak yerine içinde büyütüyorsun.")
        },
        extendedResults: [
            r("Rahat ve güven veren", "🕊️", "#7BE0AD", "%11", "Özgür ama bağlı biri", "%16 · Rahat", "Kıskançlıkla alan daraltmıyorsun, güvene inanıyorsun."),
            r("Radarlı sahiplenici", "📡", "#FF9F1C", "%10", "Şeffaf ve tutarlı biri", "%52 · Radarlı", "Yanlış bir sinyali kaçırmıyor, sınırları önemsiyorsun."),
            r("Yüksek voltaj", "🔥", "#FF5D8F", "%9", "Sabırlı ve net biri", "%74 · Yoğun", "Duyguların yoğun ve sahiplenmen güçlü."),
            r("Sessiz şüpheci", "🌒", "#B388FF", "%10", "Güven veren biri", "%58 · İçe dönük", "Kıskandığını dışarı vurmak yerine içinde büyütüyorsun."),
            r("Sınır çizici", "🚧", "#C6FF3D", "%10", "Saygılı ve net biri", "%44 · Net", "Neye tamam deyip neye hayır diyeceğini baştan belirliyorsun."),
            r("Soğukkanlı gözlemci", "🧊", "#3A86FF", "%10", "Olgun ve samimi biri", "%23 · Sakin", "Anlık tepki yerine durumu bir süre izliyorsun."),
            r("Tatlı kıskançlık dozu", "🍯", "#FF9F1C", "%10", "İlgili ve sıcak biri", "%31 · Tatlı", "İlişkiye biraz heyecan katan ama boğmayan kıskançlık ayarı."),
            r("Mahremiyet savunucusu", "🛡️", "#7BE0AD", "%10", "Dengeli ve güvenilir biri", "%20 · Saygılı", "Bireysel alan ve karşılıklı saygı senin için temel taş."),
            r("Hızlı parlayan", "⚡", "#FF5D8F", "%9", "Açık sözlü biri", "%49 · Hızlı", "Tepkin çabuk çıkıyor ama konuşup netleşince çabuk soğuyorsun."),
            r("İletişimle çözen", "💬", "#3A86FF", "%9", "Anlayışlı biri", "%18 · Yapıcı", "İçinde tutmak yerine zamanında ve net konuşmayı seçiyorsun.")
        ]
    },
    {
        id: "iliski-tartisma-stili",
        title: "Tartışma anında hangi karaktere dönüşüyorsun?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "⚖️",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Ses yükseliyor, konu dağılıyor... Haklı çıkmaya mı çalışıyorsun yoksa ilişkiyi kurtarmaya mı?",
        questions: [
            q("Tartışma büyüdüğünde ilk tepkin?", "Konuyu dağıtmadan çözmeye çalışırım.", "Sesim veya tonum sertleşir.", "İçime kapanırım.", "Ara verip sakinleşmek isterim."),
            q("Haksız olduğunu anladığında?", "Açıkça özür dilerim.", "Kabullenmesi biraz zaman alır.", "Konuyu yumuşatırım.", "Savunmaya geçerim."),
            q("Eski konuları açma eğilimin?", "Hiç açmam, anlık konuya bakarım.", "Bazen benzerlik kurarım.", "Birikmişse taşar.", "Nadiren."),
            q("Tartışma bittikten sonra nasıl hissedersin?", "Toparlanıp barışmak isterim.", "Yorgun ama rahatlamış.", "Biraz mesafe isterim.", "Kafamda tekrar kurarım."),
            q("Sence tartışmada en kırıcı şey?", "Küçümsemek.", "Konuyu saptırmak.", "Duymazdan gelmek.", "Tehditkar ifadeler."),
            q("Yazışarak mı yüz yüze mi çözmek iyi?", "Yüz yüze veya sesli.", "Duruma göre.", "Yazarak daha net ifade ederim.", "Sakinleştikten sonra."),
            q("Haklılık mı huzur mu?", "Huzur.", "İkisi de dengeli olmalı.", "Haklıysam net dururum.", "Çözüm odaklılık."),
            q("Karşı taraf duygusallaşırsa?", "Yumuşar, dinler/yanında dururum.", "Ne yapacağımı şaşırırım.", "Konuyu erteleyip sakinleştiririm.", "Anlamaya çalışırım."),
            q("Tartışma sırasında mizah işe yarar mı?", "Zamanındaysa evet.", "Ciddiyeti bozarsa ters teper.", "Gerginliği kırar.", "Pek değil."),
            q("İyi bir tartışmanın sonu nasıl olmalı?", "Ortak bir noktada buluşarak.", "Barışıp konuyu kapatarak.", "Net bir kararla.", "Saygıyı koruyarak.")
        ],
        results: {
            A: r("Çözüm odaklı diplomat", "🤝", "#7BE0AD", "%13", "Empatik ve açık biri", "%18 · Yapıcı", "Egodan çok ilişkiyi düşünüyor, düğümü çözmeye çalışıyorsun."),
            B: r("Fırtına sonrası sessizlik", "🌧️", "#3A86FF", "%11", "Sabırlı ve yapıcı biri", "%48 · Dalgalı", "Tansiyon yükselince sertleşiyor veya kapanıyorsun."),
            C: r("Mantık ve netlik savunucusu", "🎯", "#FF9F1C", "%11", "Sıcak ve anlayışlı biri", "%38 · Net", "Duygu selinden çok neyin ne olduğunu netleştirmek istiyorsun."),
            D: r("Mola isteyen soğutucu", "⏸️", "#B388FF", "%12", "Acele etmeyen biri", "%22 · Kontrollü", "Yanlış kelime etmemek için kısa bir ara alıyorsun.")
        },
        extendedResults: [
            r("Çözüm odaklı diplomat", "🤝", "#7BE0AD", "%10", "Empatik ve açık biri", "%18 · Yapıcı", "Egodan çok ilişkiyi düşünüyor, düğümü çözmeye çalışıyorsun."),
            r("Fırtına sonrası sessizlik", "🌧️", "#3A86FF", "%10", "Sabırlı ve yapıcı biri", "%48 · Dalgalı", "Tansiyon yükselince sertleşiyor veya kapanıyorsun."),
            r("Mantık ve netlik savunucusu", "🎯", "#FF9F1C", "%10", "Sıcak ve anlayışlı biri", "%38 · Net", "Duygu selinden çok neyin ne olduğunu netleştirmek istiyorsun."),
            r("Mola isteyen soğutucu", "⏸️", "#B388FF", "%10", "Acele etmeyen biri", "%22 · Kontrollü", "Yanlış kelime etmemek için kısa bir ara alıyorsun."),
            r("Barış elçisi", "🕊️", "#C6FF3D", "%10", "Samimi ve kırmayan biri", "%16 · Yumuşak", "Uzayan gerginliklere tahammülün az, huzura dönmek istiyorsun."),
            r("Savunma kalkanı", "🛡️", "#FF5D8F", "%10", "Nazik ama net biri", "%51 · Savunmacı", "Eleştirildiğini hissettiğin an savunmaya geçip cümle tartıyorsun."),
            r("Yazarak netleşen", "⌨️", "#3A86FF", "%10", "Sabırlı biri", "%27 · Yazılı", "Ses yükseldiğinde yazarak daha sakin ifade edebiliyorsun."),
            r("Birikmiş dosya patlayıcısı", "🌋", "#FF5D8F", "%9", "Erken konuşan biri", "%62 · Birikimli", "Küçük şeyleri içinde biriktirip en ufak kıvılcımda taşırabiliyorsun."),
            r("Saygı çizgisi muhafızı", "📏", "#7BE0AD", "%11", "Olgun ve saygılı biri", "%17 · Saygılı", "Kızgınken bile kırıcı ve küçümseyici sınıra inmiyorsun."),
            r("Ortak zemin arayan", "🧩", "#FF9F1C", "%10", "Uyumlu biri", "%20 · Dengeli", "İki tarafın da kendini duyulmuş hissedeceği noktayı arıyorsun.")
        ]
    },
    {
        id: "iliski-sevgi-dili",
        title: "İlişkide sevgi dilin hangisi?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "💌",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Seni gerçekten mutlu eden ve 'bu kişi beni gerçekten önemsiyor' dedirten şey ne?",
        questions: [
            q("En çok ne mutlu eder?", "Güzel ve samimi sözler.", "Yan yana olmak / temas.", "Küçük sürprizler ve hediyeler.", "Zor anda yardım / destek."),
            q("Sevildiğini en net ne zaman anlarsın?", "Bana vakit ayırdığında.", "İltifat ve takdir duyduğumda.", "Beni düşündüğünü hissettirdiğimde.", "Dokunuş ve yakınlıkla."),
            q("Sen sevgini nasıl gösterirsin?", "İlgilenerek ve destek olarak.", "Sözlerimle.", "Sarılarak ve yanında durarak.", "Küçük jestlerle."),
            q("Yoğun bir günde en iyi moral?", "Halimi hatırımı sorması.", "Birlikte kahve/yemek.", "Beni güldürmesi.", "Kendi halime saygı duyması."),
            q("Hediyelerde senin çizgin?", "Anlamlı ve düşünülmüş olsun.", "Fiyatı değil, düşünülmesi önemli.", "Pratik işe yarayan şeyler.", "Hediye şart değil."),
            q("Kaliteli zaman sence ne demek?", "Telefonsuz, tam odak sohbet.", "Beraber bir aktivite yapmak.", "Aynı evde sessizce takılmak.", "Yeni bir yer keşfetmek."),
            q("Takdir edilmek senin için?", "Çok motive edici.", "Güzel bir his.", "Abartısız olmalı.", "Kendi içimde zaten bilirim."),
            q("Fiziksel yakınlık / temas?", "İlişkinin doğal parçası.", "Çok önemli.", "Ortam ve ruh haline bağlı.", "Ölçülü."),
            q("İhmal edildiğini hissettiğinde?", "Mesafelenirim.", "Söylerim.", "İçime atarım.", "Dikkat çekmeye çalışırım."),
            q("İdeal akşam tablon?", "Sohbet, film ve huzur.", "Dışarıda keyifli bir plan.", "Uzun ve derin muhabbet.", "Yorgunluk atma saati.")
        ],
        results: {
            A: r("Kaliteli zaman ve bağ", "⏳", "#3A86FF", "%13", "Odaklanabilen biri", "%16 · Bağlı", "En değerli şey bölünmemiş dikkat ve birlikte yaşanan anlar."),
            B: r("Söz ve jest insanı", "💌", "#FF5D8F", "%12", "Duygularını ifade eden biri", "%20 · İncelikli", "Küçük bir cümle veya ince bir düşünce gününü aydınlatıyor."),
            C: r("Yanında duran destek", "🛡️", "#7BE0AD", "%12", "Samimi ve güvenilir biri", "%19 · Vefalı", "Sözden çok icraata ve omuz omuza durmaya güveniyorsun."),
            D: r("Sıcak temas ve yakınlık", "🫂", "#FF9F1C", "%11", "Sıcak ve samimi biri", "%18 · Yakın", "Sarılma, yan yana durma ve yakınlık bağını güçlendiriyor.")
        },
        extendedResults: [
            r("Kaliteli zaman ve bağ", "⏳", "#3A86FF", "%10", "Odaklanabilen biri", "%16 · Bağlı", "En değerli şey bölünmemiş dikkat ve birlikte yaşanan anlar."),
            r("Söz ve jest insanı", "💌", "#FF5D8F", "%10", "Duygularını ifade eden biri", "%20 · İncelikli", "Küçük bir cümle veya ince bir düşünce gününü aydınlatıyor."),
            r("Yanında duran destek", "🛡️", "#7BE0AD", "%10", "Samimi ve güvenilir biri", "%19 · Vefalı", "Sözden çok icraata ve omuz omuza durmaya güveniyorsun."),
            r("Sıcak temas ve yakınlık", "🫂", "#FF9F1C", "%10", "Sıcak ve samimi biri", "%18 · Yakın", "Sarılma, yan yana durma ve yakınlık bağını güçlendiriyor."),
            r("Pratik yardım kahramanı", "🔧", "#3A86FF", "%10", "Değer bilen biri", "%15 · Pratik", "Sevgini bir işi kolaylaştırarak ve yük hafifleterek gösteriyorsun."),
            r("İnce sürpriz kurucusu", "🎁", "#C6FF3D", "%10", "Düşünceli biri", "%21 · Sürprizci", "\"Bunu görünce aklıma geldin\" anları seni en çok heyecanlandırıyor."),
            r("Derin sohbet yolcusu", "🌙", "#B388FF", "%10", "Açık ve meraklı biri", "%17 · Derin", "Yüzeysel muhabbetten çok içten ve uzun sohbetlerle bağ kuruyorsun."),
            r("Gülümseten mizahçı", "😄", "#FF9F1C", "%10", "Neşeli ve uyumlu biri", "%19 · Neşeli", "Karşındakini güldürmek ve neşeyi ayakta tutmak en güçlü sevgi dilin."),
            r("Sessiz uyumlu", "🍃", "#7BE0AD", "%10", "Sakin ve anlayışlı biri", "%14 · Huzurlu", "Aynı ortamda konuşmadan bile huzurlu hissedebilmek senin yakınlığın."),
            r("Takdir ve vefa insanı", "🌟", "#C6FF3D", "%10", "Vefalı biri", "%13 · Vefalı", "Emeği görmeyi, teşekkür etmeyi ve takdir etmeyi asla ihmal etmiyorsun.")
        ]
    },
    {
        id: "iliski-ozgur-alan",
        title: "İlişkide kişisel alanın nasıl olmalı?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🌿",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "7/24 dip dibe mi, yoksa 'herkesin kendi dünyası da olsun' diyenlerden misin?",
        questions: [
            q("Hafta sonu arkadaşlarınla ayrı plan yapmak?", "Gayet normal ve sağlıklı.", "Bazen olur.", "Birlikte olmayı daha çok severim.", "Haberleşerek rahatça yaparım."),
            q("Kendi başına kalmak istediğinde?", "Hemen söylerim.", "Sessizce kendi köşeme geçerim.", "Pek ihtiyaç duymam.", "Günün yorgunluğuna göre değişir."),
            q("Yapışık ilişki sence nasıl?", "Bir süre sonra boğar.", "İlk zamanlar tatlı ama dengelenmeli.", "Bana göre değil.", "Bazen keyifli."),
            q("Her gün mutlaka görüşülmeli mi?", "Şart değil.", "Mümkünse iyi olur.", "İlişkinin temposuna bağlı.", "Haftada birkaç gün yeterli."),
            q("Hobiler ve kendi arkadaş çevresi?", "Kesinlikle korunmalı.", "Ortak alanlar da olmalı.", "Zamanla iç içe geçer.", "Dengeli olmalı."),
            q("Partnerin kendi işine/hobisine dalınca?", "Ben de kendi işime bakarım.", "Biraz yalnız hissedebilirim.", "Anlayışla karşılarım.", "Vakit ayırmasını beklerim."),
            q("Tatil planı nasıl olmalı?", "Beraber.", "Kendi grubumla da olabilir.", "Önce birlikte, sonra ayrı.", "Ortak kararla."),
            q("Sürekli konum/hesap verme?", "Bana ters.", "Güvenlik/rahatlık için makul.", "Gerek yok.", "İçten gelirse doğal."),
            q("İlişkide 'biz' ve 'ben' dengesi?", "İkisi de güçlü olmalı.", "'Biz' ağır basar.", "'Ben' alanım çok önemli.", "Zamanla oturur."),
            q("İlişkide en çok ne bunaltır?", "Sürekli sorgulanmak.", "Boşluksuzluk.", "Belirsizlik.", "Aşırı beklenti.")
        ],
        results: {
            A: r("Sağlıklı mesafe ustası", "🌿", "#7BE0AD", "%14", "Kendi ayakları üzerinde duran biri", "%16 · Dengeli", "Hem yakın olabiliyor hem kendi nefes alanını koruyorsun."),
            B: r("Bağlı ve yakın", "🫂", "#FF5D8F", "%12", "İlgili ve sıcak biri", "%27 · Yakın", "Paylaşmayı ve birlikte vakit geçirmeyi seviyorsun."),
            C: r("Özgür ruh", "🦅", "#3A86FF", "%11", "Anlayışlı ve bağımsız biri", "%35 · Özgür", "Kısıtlanma hissini sevmiyor, serbestlik arıyorsun."),
            D: r("Kendi dünyasında şarj olan", "🔋", "#FF9F1C", "%11", "Anlayışlı biri", "%21 · Yenilenen", "Arada tek başına kalıp pilini doldurmak sana iyi geliyor.")
        },
        extendedResults: [
            r("Sağlıklı mesafe ustası", "🌿", "#7BE0AD", "%11", "Kendi ayakları üzerinde duran biri", "%16 · Dengeli", "Hem yakın olabiliyor hem kendi nefes alanını koruyorsun."),
            r("Bağlı ve yakın", "🫂", "#FF5D8F", "%10", "İlgili ve sıcak biri", "%27 · Yakın", "Paylaşmayı ve birlikte vakit geçirmeyi seviyorsun."),
            r("Özgür ruh", "🦅", "#3A86FF", "%10", "Anlayışlı ve bağımsız biri", "%35 · Özgür", "Kısıtlanma hissini sevmiyor, serbestlik arıyorsun."),
            r("Kendi dünyasında şarj olan", "🔋", "#FF9F1C", "%10", "Anlayışlı biri", "%21 · Yenilenen", "Arada tek başına kalıp pilini doldurmak sana iyi geliyor."),
            r("Ortak rota kurucusu", "🧭", "#C6FF3D", "%10", "Uyumlu ve paylaşımcı biri", "%18 · Dengeli", "Hem kendi hobilerini koruyor hem ortak plan kuruyorsun."),
            r("Sorgulanmaya alerjik", "🚫", "#FF5D8F", "%9", "Güven veren ve rahat biri", "%41 · Rahat", "Sürekli hesap verme baskısı seni daraltıyor."),
            r("Esnek planlayıcı", "🌤️", "#3A86FF", "%10", "Akışa uyumlu biri", "%19 · Esnek", "Günün temposuna ve iki tarafın ruh haline göre ayar çekiyorsun."),
            r("Sıcak yuva kurucusu", "🏡", "#FF9F1C", "%10", "Sıcak ve bağlı biri", "%24 · Bağlı", "Birlikte vakit geçirmek ve aynı ritimde buluşmak önceliğin."),
            r("Net sınır dostu", "📐", "#C6FF3D", "%9", "Açık ve saygılı biri", "%22 · Net", "Kimin neye vakit ayıracağı belli olunca rahat ediyorsun."),
            r("Hibrit tatilci", "🧳", "#B388FF", "%9", "Anlayışlı biri", "%20 · Dengeli", "Hem birlikte planları seviyorsun hem ayrı nefes anlarını.")
        ]
    },
    {
        id: "iliski-flort-sinyalleri",
        title: "Flört sinyallerini ne kadar iyi okuyorsun?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🎯",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "'Acaba hoşlanıyor mu?' sorusunda kaybolanlardan mısın, yoksa radarın hep açık mı?",
        questions: [
            q("Biri sana sürekli espri yapıp güldürmeye çalışıyorsa?", "İlgi sinyali olabilir.", "Sadece neşeli biri.", "Bakarım, emin olmam.", "Hemen anlarım."),
            q("Sinyal verme tarzın nasıl?", "Belli ederim ama abartmam.", "İnce ima bırakırım.", "Çok belli etmem.", "Açık ve net olurum."),
            q("Belirsiz flörtler sence?", "Vakit kaybı.", "İlk başta heyecanlı.", "Yorucu.", "Netleşmeli."),
            q("Hoşlandığını nasıl anlarsın?", "Aklım onda kalır.", "Görüşmek isterim.", "Sohbetten keyif alırım.", "Hemen belli olur."),
            q("Karşı taraf \"ne haber\" yazsa?", "Sohbeti açarım.", "Sadece ne haber der geçerim.", "Niyetini tartarım.", "Keyfim yerindeyse uzatırım."),
            q("Flörtte ilk adımı atmak?", "İçimden gelirse atarım.", "Karşıdan beklerim.", "Ortam uygunsa atarım.", "Çekingen kalabilirim."),
            q("Yanlış anlama yaşadığın olur mu?", "Bazen olur.", "Nadiren.", "Sık değil.", "Dikkatli okurum."),
            q("Flört süresi ne kadar olmalı?", "Uzamadan netleşmeli.", "Birkaç hafta.", "Aceleye gerek yok.", "Akışına göre."),
            q("Sence en net ilgi işareti?", "Vakit ayırmak.", "Sürekli iletişimde kalmak.", "Özel hissettirmek.", "Göz teması ve ilgi."),
            q("Flört bittiğinde tepkin?", "Sağlık olsun.", "Kısa bir hayal kırıklığı.", "Hemen unuturum.", "Sebebini düşünürüm.")
        ],
        results: {
            A: r("Netlik arayan flörtör", "🎯", "#FF9F1C", "%13", "Dürüst ve açık biri", "%19 · Net", "Belirsiz oyunları sevmiyorsun, var ya da yok netliği iyi geliyor."),
            B: r("İnce sinyal okuyucu", "✨", "#B388FF", "%12", "Uyumlu ve dikkatli biri", "%23 · Sezgisel", "Bakıştan, tondan ve kelimelerin arasından yakalayabiliyorsun."),
            C: r("Temkinli bekleyen", "⏳", "#3A86FF", "%11", "Sabırlı ve net biri", "%20 · Temkinli", "Hemen kapılmıyor, davranışların tutarlılığına bakıyorsun."),
            D: r("Doğrudan adım atan", "🏹", "#FF5D8F", "%11", "Cesur ve samimi biri", "%24 · Açık", "Ortam uygunsa niyetini açıkça ortaya koyuyorsun.")
        },
        extendedResults: [
            r("Netlik arayan flörtör", "🎯", "#FF9F1C", "%10", "Dürüst ve açık biri", "%19 · Net", "Belirsiz oyunları sevmiyorsun, var ya da yok netliği iyi geliyor."),
            r("İnce sinyal okuyucu", "✨", "#B388FF", "%10", "Uyumlu ve dikkatli biri", "%23 · Sezgisel", "Bakıştan, tondan ve kelimelerin arasından yakalayabiliyorsun."),
            r("Temkinli bekleyen", "⏳", "#3A86FF", "%10", "Sabırlı ve net biri", "%20 · Temkinli", "Hemen kapılmıyor, davranışların tutarlılığına bakıyorsun."),
            r("Doğrudan adım atan", "🏹", "#FF5D8F", "%10", "Cesur ve samimi biri", "%24 · Açık", "Ortam uygunsa niyetini açıkça ortaya koyuyorsun."),
            r("Aşırı düşünen kurgu ustası", "🌀", "#B388FF", "%9", "Açık ve net konuşan biri", "%54 · Kurgu", "Tek bir emojiden üç sayfalık anlam çıkarabiliyorsun."),
            r("Akışta bırakan", "🌊", "#7BE0AD", "%10", "Rahat ve doğal biri", "%16 · Akışta", "Sinyalleri kasmadan, sohbet keyifliyse devam ettiriyorsun."),
            r("Çekingen sinyalci", "🙈", "#C6FF3D", "%10", "Sıcak ve anlayışlı biri", "%22 · Çekingen", "Hoşlanınca belli etmek istiyorsun ama kalp hızlanınca çekiniyorsun."),
            r("Vakit ve öncelik okuyucu", "🕰️", "#3A86FF", "%10", "Değer veren biri", "%21 · Gözlemci", "Sözden çok kişiye ayrılan zamana ve önceliğe bakıyorsun."),
            r("Hızlı geçen gezgin", "🍃", "#7BE0AD", "%10", "Net ve samimi biri", "%18 · Hafif", "Elektrik tutmazsa uzatmadan kendi yoluna devam ediyorsun."),
            r("Mizahla yoklayan", "😄", "#FF9F1C", "%9", "Neşeli biri", "%20 · Esprili", "Espri ve şakalaşma üzerinden nabız yokluyorsun.")
        ]
    },
    {
        id: "iliski-baglanma-stili",
        title: "İlişkide bağlanma tarzın neye yakın?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "⚓",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Yakınlaştıkça daha mı çok bağlanıyorsun, yoksa bir noktada frene mi basıyorsun?",
        questions: [
            q("Birine çok alışmaya başladığında?", "Rahatlar ve bağlanırım.", "Biraz tedirgin olabilirim.", "Güven arttıkça açılırım.", "Kendi alanımı kollamaya başlarım."),
            q("İlişkide ciddiyet konuşulunca?", "Doğal karşılarım.", "Düşünürüm.", "Biraz çekinirim.", "Uyum varsa isterim."),
            q("Güvenin tam oturduğunda?", "Çok sıcak ve cömert olurum.", "Huzurlu hissederim.", "Rahatlarım.", "Sahiplenirim."),
            q("Sence ideal ilişki nasıl olmalı?", "Güven, saygı ve neşe.", "Derin bağ ve sadakat.", "Özgürlük ve uyum.", "Sakinlik ve destek."),
            q("Hayal kırıklığı yaşayınca güvenin?", "Sarsılır.", "Zedelenir ama konuşulur.", "İkinci şans zorlaşır.", "Temkinli olurum."),
            q("Biri sana fazla yaklaşınca?", "Hoşuma gider.", "Doğru kişiyse evet.", "Biraz geri çekilebilirim.", "Zamana yayarım."),
            q("İlişkide en büyük korkun?", "Aldatılmak / yarı yolda kalmak.", "Anlaşılmamak.", "Özgürlüğümü kaybetmek.", "Değersiz hissetmek."),
            q("Sadakat senin için?", "Tartışmasız temel.", "En önemli değer.", "Doğal bir duruş.", "Saygının parçası."),
            q("Uzun ilişkide en önemli şey?", "İletişim.", "Emek.", "Mizah.", "Güven."),
            q("İlişkide genel duruşun?", "Emek veren.", "Dengeli.", "Temkinli.", "Samimi.")
        ],
        results: {
            A: r("Güvenli bağlanan", "⚓", "#7BE0AD", "%14", "Samimi ve tutarlı biri", "%14 · Güvenli", "Güven bulduğunda kök salabiliyor, ne boğuyor ne kaçıyorsun."),
            B: r("Temkinli açılan", "🔐", "#3A86FF", "%11", "Sabırlı ve dürüst biri", "%24 · Temkinli", "Kapıyı hemen ardına kadar açmıyorsun ama içeride sağlam bir kalbin var."),
            C: r("Hassas bağlanan", "🌊", "#B388FF", "%10", "Şefkatli ve güvenilir biri", "%28 · Hassas", "Değer gördüğünde çok güzel bağlanıyor, kırıldığında derinden etkileniyorsun."),
            D: r("Emek ve vefa insanı", "🌱", "#FF9F1C", "%12", "Sadık ve değer bilen biri", "%17 · Vefalı", "İlişkiyi ayakta tutan şeyin emek ve vefa olduğuna inanıyorsun.")
        },
        extendedResults: [
            r("Güvenli bağlanan", "⚓", "#7BE0AD", "%11", "Samimi ve tutarlı biri", "%14 · Güvenli", "Güven bulduğunda kök salabiliyor, ne boğuyor ne kaçıyorsun."),
            r("Temkinli açılan", "🔐", "#3A86FF", "%10", "Sabırlı ve dürüst biri", "%24 · Temkinli", "Kapıyı hemen ardına kadar açmıyorsun ama içeride sağlam bir kalbin var."),
            r("Hassas bağlanan", "🌊", "#B388FF", "%9", "Şefkatli ve güvenilir biri", "%28 · Hassas", "Değer gördüğünde çok güzel bağlanıyor, kırıldığında derinden etkileniyorsun."),
            r("Emek ve vefa insanı", "🌱", "#FF9F1C", "%10", "Sadık ve değer bilen biri", "%17 · Vefalı", "İlişkiyi ayakta tutan şeyin emek ve vefa olduğuna inanıyorsun."),
            r("Yakınlıkta frene basan", "🛑", "#FF5D8F", "%9", "Güven veren biri", "%46 · Mesafeli", "İşler fazla yakınlaşınca bir adım geri çekilip kendini yokluyorsun."),
            r("Huzur ve sadakat odaklı", "🕊️", "#C6FF3D", "%10", "Dürüst ve sakin biri", "%15 · Huzurlu", "Fırtınalar yerine sağlam güven ve sakin bir liman arıyorsun."),
            r("Mizahla bağ kuran", "😄", "#FF9F1C", "%10", "Neşeli ve samimi biri", "%18 · Neşeli", "Gülmek ve hayatı birlikte hafifletmek en güçlü bağlanma yolun."),
            r("Kademeli güvenen", "🪜", "#3A86FF", "%10", "Tutarlı ve sabırlı biri", "%21 · Sabırlı", "Güveni basamak basamak inşa edip sağlamlaştıkça açılıyorsun."),
            r("Derin bağ arayan", "🔥", "#FF5D8F", "%10", "Derin ve içten biri", "%26 · Derin", "Yüzeysel ilişkiler yerine gerçekten anlaşıldığın güçlü bir bağ istiyorsun."),
            r("Sade ve gerçekçi", "🌿", "#7BE0AD", "%11", "Doğal ve açık biri", "%16 · Gerçekçi", "Büyük iddialar yerine samimiyet, saygı ve uyum arıyorsun.")
        ]
    },
    {
        id: "iliski-kirmizi-cizgi",
        title: "İlişkide kırmızı çizgin hangisi?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🛑",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Esneyebilen konularla asla taviz vermeyeceğin çizgiyi ayırt edebiliyor musun?",
        questions: [
            q("İlişkide affedilmesi en zor şey?", "Güven sarsılması / yalan.", "Saygısızlık.", "İhanet.", "Sürekli vefasızlık."),
            q("Küçük hatalar vs büyük çizgiler?", "Net ayırırım.", "Konuşarak çözerim.", "Bazen çizgiyi kaydırırım.", "Çizgim nettir."),
            q("Saygı bittiğinde?", "İlişki de zorlanır.", "Mesafe koyarım.", "Net konuşurum.", "Düşünürüm."),
            q("Sözünde durmamak?", "İki üç kere olursa can sıkar.", "Sebebine bakarım.", "Güven zedeler.", "Önemli bir konu."),
            q("Aile/arkadaş çevresine saygısızlık?", "Kabul etmem.", "Hassas noktamdır.", "Uyarı yaparım.", "Çok rahatsız eder."),
            q("Çift standart görmek?", "Sinir bozucu.", "Hemen fark ederim.", "Adil olmalı.", "Tahammülüm azdır."),
            q("İlişkide değişim beklemek?", "Zorla kimse değişmez.", "İsterse olur.", "Uyum önemli.", "Gerçekçi bakarım."),
            q("Kırmızı çizgini baştan belli eder misin?", "Tavır ve konuşmalarımla.", "Zamanla belli olur.", "Gerekirse söylerim.", "Evet."),
            q("İlişkide en değerli temel?", "Güven.", "Saygı.", "Sadakat.", "Anlayış."),
            q("Huzur mu heyecan mı?", "Sağlam huzur.", "Dengeli heyecan.", "Güvenli liman.", "İkisi de.")
        ],
        results: {
            A: r("Net ve sağlam duruşlu", "🛑", "#FF5D8F", "%13", "Saygılı ve dürüst biri", "%18 · Net", "Neyi kabul edip neyi etmeyeceğini biliyor, kendine saygını koruyorsun."),
            B: r("Adil ve dengeli", "⚖️", "#3A86FF", "%12", "Olgun ve samimi biri", "%17 · Adil", "Haksızlığa karşı net duruyor, makul hatalarda anlayışlı olabiliyorsun."),
            C: r("Güven odaklı", "🔒", "#7BE0AD", "%12", "Şeffaf ve güvenilir biri", "%21 · Güven", "Güven senin için her şeyin başı."),
            D: r("Saygı sınırı çizen", "📏", "#FF9F1C", "%11", "Nazik ve tutarlı biri", "%19 · Saygılı", "Tartışmada bile saygı sınırının aşılmasını kabul etmiyorsun.")
        },
        extendedResults: [
            r("Net ve sağlam duruşlu", "🛑", "#FF5D8F", "%10", "Saygılı ve dürüst biri", "%18 · Net", "Neyi kabul edip neyi etmeyeceğini biliyor, kendine saygını koruyorsun."),
            r("Adil ve dengeli", "⚖️", "#3A86FF", "%10", "Olgun ve samimi biri", "%17 · Adil", "Haksızlığa karşı net duruyor, makul hatalarda anlayışlı olabiliyorsun."),
            r("Güven odaklı", "🔒", "#7BE0AD", "%10", "Şeffaf ve güvenilir biri", "%21 · Güven", "Güven senin için her şeyin başı."),
            r("Saygı sınırı çizen", "📏", "#FF9F1C", "%10", "Nazik ve tutarlı biri", "%19 · Saygılı", "Tartışmada bile saygı sınırının aşılmasını kabul etmiyorsun."),
            r("Vefa koruyucusu", "🛡️", "#C6FF3D", "%10", "Sadık ve içten biri", "%20 · Vefalı", "Vefasızlık ve sözünde durmama senin kırmızı çizgin."),
            r("Gerçekçi kabul eden", "🧩", "#3A86FF", "%10", "Açık ve olgun biri", "%16 · Gerçekçi", "İnsanları zorla değiştirmek yerine uyum arıyorsun."),
            r("Huzur öncelikli", "🌿", "#7BE0AD", "%10", "Sakin ve samimi biri", "%15 · Huzurlu", "Yıpratan ve huzur kaçıran dinamiklerde fazla kalmak istemiyorsun."),
            r("Çifte standart karşıtı", "⚡", "#FF5D8F", "%10", "Dürüst ve net biri", "%25 · Adil", "Adalet ve tutarlılık senin için çok önemli."),
            r("İkinci şans tartıcı", "🔍", "#B388FF", "%10", "Anlayışlı ve açık biri", "%22 · Tartıcı", "Her hatayı aynı kefeye koymuyor, niyete bakarak karar veriyorsun."),
            r("Sınırları doğal koyan", "🧭", "#FF9F1C", "%10", "Samimi biri", "%17 · Sakin", "Kırmadan, sertleşmeden sınırlarını baştan belli ediyorsun.")
        ]
    },

    // ==========================================
    // SPOR KATEGORİSİ — SÜPER LİG KULÜBÜ TESTİ
    // ==========================================
    {
        id: "spor-hangi-super-lig-kulubusun",
        title: "Hangi Süper Lig kulübüsün?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "⚽",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: true,
        desc: "Büyük maç atmosferi, tribün kültürü, transfer heyecanı ve sezon içi iniş çıkışlara göre karakterine en yakın Süper Lig kulübü hangisi?",
        questions: [
            q("Maç izlerken atmosfer tercihin hangisi?", "Baskı kuran, hücum futbolu oynayan takım.", "Disiplinli, dirençli ve sert savunma.", "Sürpriz yapan, taraftarı coşturan ekip.", "Sakin, akıllı ve sabırlı oyun."),
            q("Sezon ortasında puan kaybı gelince tepkin?", "Hemen toparlanıp seri yakalamak isterim.", "Sebebini analiz edip taktik değiştiririm.", "Tribün gazıyla maça yeniden sarılırım.", "Panik yapmadan uzun maratona bakarım."),
            q("Transfer döneminde en çok ne hoşuna gider?", "Büyük yıldız ve iddialı hamleler.", "Genç, potansiyelli ve doğru profiller.", "Takıma ruh katacak savaşçı isimler.", "Sistemle uyumlu nokta atışları."),
            q("Derbi haftası senin modun nasıl olur?", "Adrenalin ve kazanma hırsı zirvede.", "Soğukkanlı ve planlı.", "Tutku ve heyecan dolu.", "Rahat ama iddialı."),
            q("Takımının en güçlü özelliği sence ne olmalı?", "Skor üretme ve baskı.", "Savunma disiplini ve geçiş oyunu.", "İç saha coşkusu ve mücadele.", "Takım oyunu ve denge."),
            q("Deplasman maçlarında beklentin?", "Zor şartta bile kazanmak.", "Yenilmemek ve puan almak.", "Sürprizle rakibi bozmak.", "Oyun disiplinini korumak."),
            q("Taraftar kültüründe seni en çok etkileyen?", "Büyük camia ağırlığı ve beklenti.", "Sadakat ve zor günde kenetlenme.", "Şehirle bütünleşen tutku.", "Samimi ve vefalı duruş."),
            q("Teknik direktör kararlarında bakışın?", "Sonuç ve şampiyonluk hedefi.", "Sistem ve istikrar.", "Oyuncuyu ateşleyen liderlik.", "Uzun vadeli proje."),
            q("Sezon sonunda seni en çok mutlu edecek tablo?", "Zirve ve kupa yarışı.", "Hedefin üstüne çıkmak.", "Unutulmaz galibiyetler ve keyifli futbol.", "İstikrarlı ve saygın bir sezon."),
            q("Futbolda en sevdiğin an?", "Son dakika golü.", "Kusursuz organize atak.", "Tribünlerin ayağa kalktığı an.", "Büyük takıma karşı alınan galibiyet.")
        ],
        results: {
            A: r("Galatasaray", "🦁", "#FF5D8F", "%10", "Hırslı ve sonuç odaklı ruhlar", "%34 · İddialı", "Büyük maç iştahı, kazanma alışkanlığı ve yüksek tempo sende."),
            B: r("Fenerbahçe", "💛💙", "#FF9F1C", "%10", "Tutkulu ve iddialı karakterler", "%38 · Tutkulu", "Tutku, yüksek beklenti ve hücum coşkusu ön planda."),
            C: r("Beşiktaş", "🦅", "#C6FF3D", "%10", "Sadık ve ruhu güçlü tipler", "%31 · Karakterli", "Siyah-beyaz duruş, tribün coşkusu ve zor anlarda kenetlenme."),
            D: r("Trabzonspor", "🌊", "#3A86FF", "%10", "Sıcakkanlı ve tutkulu insanlar", "%35 · Coşkulu", "Ani çıkışlar, yüksek tempo ve memleket tutkusu sende.")
        },
        extendedResults: [
            r("Galatasaray", "🦁", "#FF5D8F", "%10", "Hırslı ve sonuç odaklı ruhlar", "%34 · İddialı", "Büyük maç iştahı, kazanma alışkanlığı ve yüksek tempo sende."),
            r("Fenerbahçe", "💛💙", "#FF9F1C", "%10", "Tutkulu ve iddialı karakterler", "%38 · Tutkulu", "Tutku, yüksek beklenti ve hücum coşkusu ön planda."),
            r("Beşiktaş", "🦅", "#C6FF3D", "%10", "Sadık ve ruhu güçlü tipler", "%31 · Karakterli", "Siyah-beyaz duruş, tribün coşkusu ve zor anlarda kenetlenme."),
            r("Trabzonspor", "🌊", "#3A86FF", "%10", "Sıcakkanlı ve tutkulu insanlar", "%35 · Coşkulu", "Ani çıkışlar, yüksek tempo ve memleket tutkusu sende."),
            r("Başakşehir", "🧡💙", "#FF9F1C", "%10", "Soğukkanlı ve düzenli tipler", "%16 · Sistemli", "Planlı, sakin ve sistem odaklı oyun kurgusuna güveniyorsun."),
            r("Samsunspor", "🔴⚪", "#FF5D8F", "%10", "Azimli ve vefalı ruhlar", "%22 · Dirençli", "Mücadele gücü, dirayet ve şehir coşkusu ön planda."),
            r("Göztepe", "🟡🔴", "#C6FF3D", "%10", "Neşeli ve bağlılık duyanlar", "%24 · Canlı", "Köklü geçmiş, tribün enerjisi ve renkli karakter."),
            r("Konyaspor", "🟢⚪", "#7BE0AD", "%10", "Sabırlı ve sağlam karakterler", "%19 · Disiplinli", "Disiplin, sabır ve kolay bükülmeyen bir omurga."),
            r("Alanyaspor & Çaykur Rizespor", "⚽", "#3A86FF", "%10", "Cesur ve keyifli tipler", "%20 · Cesur", "Cesur oyun, hızlı geçişler ve kalıpları kıran enerji."),
            r("Gaziantep FK & Kayserispor", "🛡️", "#B388FF", "%10", "Vefalı ve savaşçı karakterler", "%21 · Savaşçı", "Şehir aidiyeti ve son düdüğe kadar bırakmayan mücadele ruhu.")
        ]
    },
{
        id: "spor-derbi-gunu-hangi-tip-taraftarsin",
        title: "Derbi günü hangi tip taraftarsın?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🔥",
        bannerColor: "#F6D5D0",
        duration: "2 dk",
        trending: true,
        desc: "Maç saatinden üç saat önce nabzın mı yükseliyor, yoksa 'ne olacaksa olsun' modunda mı izliyorsun?",
        questions: [
            q("Derbiye iki saat kala neredesin?", "Kafamda ilk 11 ve senaryolar dönüyor.", "Arkadaşlarla toplanma/mekân ayarındayım.", "Sakinim, maç saatini bekliyorum.", "Sosyal medyadaki yorumları tarıyorum."),
            q("İlk dakikalarda gol yerseniz?", "Hemen toparlanırız, maç bitmedi.", "Tansiyonum fırlar, ayakta izlerim.", "Sakin kalıp oyunun devamına bakarım.", "Eski maçları ve şanssızlıkları anarım."),
            q("Kritik bir penaltı/karar anında?", "Ekrana bakamayan veya gözünü kaçıranlardanım.", "Ayakta, sesli tepki vererek izlerim.", "Soğukkanlılıkla sonucu beklerim.", "Yorumcuların ve tekrarların peşine düşerim."),
            q("Son dakikada galibiyet golü gelirse?", "Sesim kısılana kadar sevinirim.", "Sarılmadık kimse bırakmam.", "Derin bir oh çekip keyfini çıkarırım.", "Hemen golün videosunu ve istatistiklerini açarım."),
            q("Maç sırasında telefonla aranırsan?", "Açmam, maç bitince dönerim.", "Kısa cevap verip maça dönerim.", "Duruma göre açarım.", "Mesajla geçiştiririm."),
            q("Hakem kararlarına yaklaşımın?", "Pozisyonu kendi gözümle değerlendiririm.", "Tepkimi anında koyarım.", "Tartışmadan oyuna odaklanırım.", "Maç sonu analizlere bakarım."),
            q("Derbiyi kiminle izlemek en iyisi?", "Aynı heyecanı paylaşan dostlarla.", "Kalabalık ve coşkulu bir ortamda.", "Rahat ve kasıntısız bir yerde.", "Tek başıma odaklanarak."),
            q("Maç bittikten sonraki ilk 30 dakika?", "Sevinç veya değerlendirme muhabbeti.", "Sohbet ve gırgır.", "Sakinleşme ve yorgunluk atma.", "Özet ve yorum videoları."),
            q("Derbi haftası günlük rutinin?", "Biraz daha gergin ve odaklanmış.", "Daha sosyal ve hareketli.", "Normal akışında.", "Maç gündemiyle dolu."),
            q("Derbiyi özetleyen tek kelime?", "Tutku.", "Coşku.", "Gerilim.", "Heyecan.")
        ],
        results: {
            A: r("Yüksek nabız ateşli taraftar", "🔥", "#F6D5D0", "%26", "Soğukkanlı izleyici", "%54 · Tutkulu", "Derbi senin için sadece doksan dakika değil, tam bir adrenalin."),
            B: r("Tribün / ortam ruhu", "📣", "#F2E2A9", "%25", "Keyifli dostlar", "%32 · Coşkulu", "Maçı birlikte yaşamak, bağırmak ve coşkuyu paylaşmak senin işin."),
            C: r("Soğukkanlı maç okuyucu", "🧠", "#D5E6EE", "%24", "Ateşli taraftar", "%18 · Soğukkanlı", "Herkes bağırırken sen oyunu ve gidişatı soğukkanlı okuyorsun."),
            D: r("Maç sonu analizcisi", "📺", "#E8DDF2", "%25", "Rahat izleyici", "%29 · Analitik", "Maç bittikten sonra pozisyonları ve yorumları en iyi takip eden kişi.")
        },
        extendedResults: [
            r("Yüksek nabız ateşli taraftar", "🔥", "#F6D5D0", "%10", "Soğukkanlı izleyici", "%54 · Tutkulu", "Derbi senin için sadece doksan dakika değil, tam bir adrenalin."),
            r("Tribün / ortam ruhu", "📣", "#F2E2A9", "%10", "Keyifli dostlar", "%32 · Coşkulu", "Maçı birlikte yaşamak, bağırmak ve coşkuyu paylaşmak senin işin."),
            r("Soğukkanlı maç okuyucu", "🧠", "#D5E6EE", "%10", "Ateşli taraftar", "%18 · Soğukkanlı", "Herkes bağırırken sen oyunu ve gidişatı soğukkanlı okuyorsun."),
            r("Maç sonu analizcisi", "📺", "#E8DDF2", "%10", "Rahat izleyici", "%29 · Analitik", "Maç bittikten sonra pozisyonları ve yorumları en iyi takip eden kişi."),
            r("İçinden yaşayan sessiz", "🤐", "#D9E8D4", "%10", "Neşeli dostlar", "%35 · İçten", "Dışarıdan sakin görünsen de kalbin kırk atıyor."),
            r("İlk 11 kurgucusu", "📋", "#D5E6EE", "%10", "Esnek taraftar", "%24 · Taktiksel", "Kadro, değişiklikler ve diziliş senin en çok konuştuğun konu."),
            r("Uğur ritüelcisi", "🍀", "#F6DDD3", "%10", "Rahat izleyici", "%27 · Ritüelli", "Aynı yere oturmak veya aynı şeyi giymek gibi tatlı alışkanlıkların var."),
            r("Son dakika kahramanı bekleyen", "⏱️", "#F2E2A9", "%10", "Sabırlı izleyici", "%31 · Umutlu", "Dakika seksen beşi geçse bile 'bir pozisyon daha gelir' diyorsun."),
            r("Rakibe saygılı sportmen", "🤝", "#D9E8D4", "%10", "Tutkulu dostlar", "%14 · Sportmen", "Hırsın olsa da futbolun rekabet ve keyif tarafını koruyorsun."),
            r("Maç günü organizatörü", "🎟️", "#F6D5D0", "%10", "Akışa uyanlar", "%21 · Sosyal", "Mekân, saat ve buluşma planını toparlayan kişi sensin.")
        ]
    },
    {
        id: "spor-halisaha-pozisyonun-ne",
        title: "Halısahada pozisyonun ne?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "👟",
        bannerColor: "#D9E8D4",
        duration: "2 dk",
        trending: false,
        desc: "Hücumda bitirici mi, savunmada süpürücü mü, orta sahada dinamo mu yoksa kalede duvar mı?",
        questions: [
            q("Halısahaya girerken ilk hedefin?", "Topu ayağıma alıp yön vermek.", "Savunmada boşluk bırakmamak.", "İleri çıkıp skor üretmek.", "Kaleyi ve açıyı kapatmak."),
            q("Kondisyonun nasıl?", "Maç boyu tempoyu taşırım.", "Doğru yerde durup enerjimi korurum.", "Patlayıcı koşular atarım.", "Kısa patlamalarla idare ederim."),
            q("Top ayağına gelince ilk düşündüğün?", "En doğru pas açısını bulmak.", "Risk almadan oyun kurmak.", "Çalım veya şutla tehlike yaratmak.", "Arkadaşıma temiz top çıkarmak."),
            q("Rakip hızlı hücuma kalktığında?", "Kademeye girip hızını keserim.", "Pozisyonumu bozmadan kapatırım.", "Geri koşup yardıma gelirim.", "Çıkış ve açı ayarlarım."),
            q("Takım arkadaşın boştayken?", "Hemen pası veririm.", "Duruma göre görürüm.", "Şut açım varsa denerim.", "Oyun kurulumunu başlatırım."),
            q("Halısahada seni en çok yoran şey?", "Herkesin ileri yığılması.", "Pas vermeden tek başına oynanması.", "Topun bizde kalmaması.", "Savunmada yalnız kalmak."),
            q("Maçın en keyifli anı?", "Asist veya kilit pas.", "Kritik müdahale / top kapma.", "Köşeye giden şut.", "Kurtarış veya hızlı başlangıç."),
            q("Takım kurarken ilk kimi seçersin?", "İşi bilen ve pas verenleri.", "Sert ve güvenilir savunmacıları.", "Bitirici ve hareketli isimleri.", "Soğukkanlı oyuncuları."),
            q("Dakika 45'e doğru modun?", "Hâlâ oyunun içindeyim.", "Akıllı oynayarak nefes alırım.", "Son bir güç patlaması ararım.", "Dikkatimi hiç bırakmam."),
            q("Maç sonu en çok duyduğun söz?", "\"İyi pas çıkardın.\"", "\"Arkayı iyi topladın.\"", "\"Güzel vurdun.\"", "\"İyi kurtardın.\"")
        ],
        results: {
            A: r("Orta saha dinamosu", "⚙️", "#D9E8D4", "%26", "Bitirici hücumcular", "%18 · Oyun kurucu", "Oyunu bağlayan, pas temposunu ayarlayan ve takımı koşturan isim."),
            B: r("Savunma sigortası", "🛡️", "#D5E6EE", "%25", "Hızlı kanatlar", "%26 · Sağlam", "Arkayı toparlayan, kademeye giren ve rakibe alan bırakmayan."),
            C: r("Hücum bitiricisi", "⚡", "#F6D5D0", "%25", "Pasör orta sahalar", "%34 · Bitirici", "Ceza sahası çevresinde tehlikeli, şut ve bitiricilik odaklı."),
            D: r("Kale & oyun başlatıcı", "🧤", "#F2E2A9", "%24", "Dikkatli savunma", "%17 · Soğukkanlı", "Refleks, açı kapatma ve oyuna temiz başlama sende.")
        },
        extendedResults: [
            r("Orta saha dinamosu", "⚙️", "#D9E8D4", "%10", "Bitirici hücumcular", "%18 · Oyun kurucu", "Oyunu bağlayan, pas temposunu ayarlayan ve takımı koşturan isim."),
            r("Savunma sigortası", "🛡️", "#D5E6EE", "%10", "Hızlı kanatlar", "%26 · Sağlam", "Arkayı toparlayan, kademeye giren ve rakibe alan bırakmayan."),
            r("Hücum bitiricisi", "⚡", "#F6D5D0", "%10", "Pasör orta sahalar", "%34 · Bitirici", "Ceza sahası çevresinde tehlikeli, şut ve bitiricilik odaklı."),
            r("Kale & oyun başlatıcı", "🧤", "#F2E2A9", "%10", "Dikkatli savunma", "%17 · Soğukkanlı", "Refleks, açı kapatma ve oyuna temiz başlama sende."),
            r("Çizgi kanat oyuncusu", "🏃", "#F6DDD3", "%10", "Sabırlı merkez", "%23 · Tempolu", "Çizgide hızlanan, bindirme yapan ve genişlik kazandıran."),
            r("Sahte dokuz / gezgin", "🎭", "#E8DDF2", "%10", "Pasör dostlar", "%25 · Hareketli", "Boş alanlara sızan, savunmanın dengesini bozan."),
            r("Süpürücü libero", "🧱", "#D5E6EE", "%10", "Hareketli ön alan", "%24 · Dikkatli", "Gerideki son emniyet, soğukkanlı müdahaleler."),
            r("Asist makinesi", "🎯", "#D9E8D4", "%10", "Bitirici forvetler", "%15 · Vizyonlu", "Skordan çok doğru pası verip arkadaşına attırmayı seven."),
            r("Presçi savaşçı", "🔋", "#F6D5D0", "%10", "Sakin pasörler", "%31 · Mücadeleci", "Top rakipteyken ilk basan, enerjiyi hiç düşürmeyen."),
            r("Maç sonu kaptanı", "👑", "#F2E2A9", "%10", "Uyumlu kadro", "%19 · Lider", "Takımın temposunu ve moralini dengede tutan isim.")
        ]
    },
    {
        id: "spor-hangi-spor-dali-senin-ruhuna-uygun",
        title: "Hangi spor dalı senin ruhuna uygun?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🏅",
        bannerColor: "#D5E6EE",
        duration: "2 dk",
        trending: false,
        desc: "Takım ruhu mu, bireysel odak mı, hız ve refleks mi yoksa dayanıklılık mı?",
        questions: [
            q("Spor yaparken seni en çok çeken şey?", "Ortak hedef ve takım enerjisi.", "Kendi sınırımı ve odaklanmamı test etmek.", "Hız, refleks ve anlık karar.", "Uzun soluklu dayanıklılık ve ritim."),
            q("Rekabet senin için nasıl anlamlı?", "Sahada kıyasıya ama saygılı.", "Kendimi geçmekle ilgili.", "Hızlı ve heyecanlı anlarda.", "Sabır ve istikrarla kazanıldığında."),
            q("Antrenman sonrası nasıl hissetmek istersin?", "Sosyal ve enerjik.", "Odaklanmış ve dinlenmiş.", "Adrenalin atmış ve uyanık.", "Dengeli ve yorgunluğu tatlı."),
            q("Hangi ortamda daha rahat edersin?", "Kalabalık ve tezahüratlı.", "Sessiz ve bireysel.", "Hızlı ve dinamik.", "Açık hava ve uzun rota."),
            q("Hata yaptığında nasıl toparlarsın?", "Takımla birlikte hemen bir sonraki an.", "Kendi içimde odaklanıp düzeltirim.", "Refleksle yeni pozisyona geçerim.", "Ritmi bozmadan devam ederim."),
            q("İzleyici olarak en çok neyi seversin?", "Büyük maç atmosferi ve taktik.", "Bireysel ustalık ve çekişme.", "Yüksek tempo ve sürpriz.", "Strateji ve sabır."),
            q("Haftalık spor düzeni sence nasıl olmalı?", "Arkadaşlarla sabit günler.", "Kendi programıma göre.", "Canım çektikçe tempolu.", "Düzenli ve kademeli."),
            q("Kazanmanın en tatlı şekli?", "Birlikte sevinmek.", "Kendi emeğinle başarmak.", "Son anda üstün gelmek.", "Uzun emeğin karşılığını almak."),
            q("Spora ayıracağın vakitte önceliğin?", "Keyif ve sosyallik.", "Odak ve gelişim.", "Hareket ve heyecan.", "Sağlık ve dayanıklılık."),
            q("Seni anlatan spor mottosu?", "Birlikte daha güçlü.", "Odaklan ve aş.", "Hızlı düşün, hızlı hareket et.", "Adım adım, vazgeçmeden.")
        ],
        results: {
            A: r("Takım oyunları (Futbol / Basketbol)", "⚽", "#D9E8D4", "%27", "Sosyal ve uyumlu tipler", "%20 · Takım ruhu", "Omuz omuza mücadele, ortak coşku ve takım kimyası sana göre."),
            B: r("Bireysel odak & raket/dövüş sporları", "🎾", "#D5E6EE", "%24", "Odaklı ve kararlı tipler", "%24 · Bireysel", "Kendi kararların, kendi odaklanman ve birebir rekabet."),
            C: r("Hız & refleks sporları", "⚡", "#F2E2A9", "%25", "Dinamik ve çevik tipler", "%28 · Hızlı", "Anlık refleks, hız ve yüksek tempo seni canlı tutuyor."),
            D: r("Dayanıklılık & açık hava (Koşu / Bisiklet)", "🚴", "#E8DDF2", "%24", "Sabırlı ve istikrarlı tipler", "%14 · Dayanıklı", "Kendi ritmini bulmak, sabırla ilerlemek ve zihnini açmak.")
        },
        extendedResults: [
            r("Takım oyunları (Futbol / Basketbol)", "⚽", "#D9E8D4", "%10", "Sosyal ve uyumlu tipler", "%20 · Takım ruhu", "Omuz omuza mücadele, ortak coşku ve takım kimyası sana göre."),
            r("Bireysel odak & raket/dövüş sporları", "🎾", "#D5E6EE", "%10", "Odaklı ve kararlı tipler", "%24 · Bireysel", "Kendi kararların, kendi odaklanman ve birebir rekabet."),
            r("Hız & refleks sporları", "⚡", "#F2E2A9", "%10", "Dinamik ve çevik tipler", "%28 · Hızlı", "Anlık refleks, hız ve yüksek tempo seni canlı tutuyor."),
            r("Dayanıklılık & açık hava (Koşu / Bisiklet)", "🚴", "#E8DDF2", "%10", "Sabırlı ve istikrarlı tipler", "%14 · Dayanıklı", "Kendi ritmini bulmak, sabırla ilerlemek ve zihnini açmak."),
            r("Voleybol & koordinasyon", "🏐", "#F6DDD3", "%10", "Uyumlu ve dikkatli tipler", "%16 · Koordineli", "İletişim, zamanlama ve birlikte hareket etme uyumu."),
            r("Yüzme & denge", "🏊", "#D5E6EE", "%10", "Huzur arayan tipler", "%11 · Dengeli", "Suyun sakinliği içinde kendi ritmini ve nefesini bulmak."),
            r("Güç & kondisyon antrenmanı", "🏋️", "#F6D5D0", "%10", "İstikrarlı tipler", "%19 · Disiplinli", "Kademeli gelişim, sabır ve düzenli emek."),
            r("Doğa & tırmanış / trekking", "🏔️", "#D9E8D4", "%10", "Keşifçi ruhlar", "%15 · Kaşif", "Açık havada zorlu rotaları adım adım aşmak."),
            r("Masa tenisi & hızlı refleks", "🏓", "#F2E2A9", "%10", "Dikkatli tipler", "%21 · Çevik", "Kısa sürede hızlı tepki ve odaklanma."),
            r("Esneklik & denge (Pilates / Mobilite)", "🧘", "#E8DDF2", "%10", "Sakin ruhlar", "%10 · Esnek", "Beden ve zihin dengesini korumak, sakinleşmek.")
        ]
    },
    {
        id: "spor-transfer-doneminde-hangi-rolsun",
        title: "Transfer döneminde hangi rolsün?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "📰",
        bannerColor: "#F2E2A9",
        duration: "2 dk",
        trending: false,
        desc: "Her haberi kovalayan muhabir mi, bütçe ve denge düşünen yönetici mi, yoksa resmi açıklamayı bekleyen mi?",
        questions: [
            q("Transfer penceresi açılınca ilk ne yaparsın?", "Gelişmeleri ve söylentileri takip ederim.", "Eksik bölgelere göre mantıklı aday bakarım.", "Resmi açıklama gelene kadar sakin kalırım.", "Büyük isim ve sürpriz beklentisine girerim."),
            q("İddialı bir yıldız ismi gündeme geldiğinde?", "Heyecanlanır, takıma katacağı gücü düşünürüm.", "Maliyet, yaş ve takım dengesini sorgularım.", "İmza atılmadan kesin gözüyle bakmam.", "Kadroda nasıl duracağını kurgularım."),
            q("Kulüpten genç ve az bilinen bir isim alınınca?", "Potansiyeli ve gelişim ihtimali ilgimi çeker.", "Doğru planla verim alınabileceğini düşünürüm.", "Sahadaki performansını beklerim.", "Sürpriz katkı verebilir mi diye bakarım."),
            q("Transferin son gününde hareketlilik artarsa?", "Saatlerce gelişme takip ederim.", "Panik transferlerden çekinirim.", "Sakin kalıp sonucu görürüm.", "Son dakika sürprizini severim."),
            q("Kadro şişkinliği ve gidenler konusunda?", "Dengeli ve net bir kadro daha sağlıklı.", "Her mevkinin yedeği olmalı.", "Teknik ekibin kararı belirleyici.", "Vefa ve uyum da önemli."),
            q("Kaynak güvenilirliği senin için?", "Detay ve tutarlılığa bakarım.", "Resmi kaynak en sağlamıdır.", "Söylentiyi eğlencesine okurum.", "İçeriğine göre değerlendiririm."),
            q("Sezon başı kampına transferlerin yetişmesi?", "Çok önemli, uyum süresini kısaltır.", "İdeal olan budur.", "Zamanla oturur diye bakarım.", "Doğru isimse beklemeye değer."),
            q("Transfer döneminin en keyifli yanı?", "Hayaller, kadro kurmaları ve heyecan.", "Strateji ve kadro mühendisliği.", "Sürpriz hamleler.", "Sezon öncesi merak."),
            q("Bir transfer beklediğin gibi çıkmazsa?", "Sebebini anlayıp yeni isme bakarım.", "Alternatif planın doğruluğunu tartarım.", "Fazla takılmam, sahaya odaklanırım.", "Biraz hayal kırıklığı yaşarım."),
            q("İdeal transfer politikası sence hangisi?", "Doğru yaş, doğru rol, doğru uyum.", "Hem yıldız hem gelecek yatırımı.", "Sistemle birebir örtüşen isimler.", "Takım ruhunu yükselten hamleler.")
        ],
        results: {
            A: r("Kadro kurgucusu", "📋", "#D5E6EE", "%26", "Sabırlı takipçiler", "%22 · Taktiksel", "Diziliş, rol dağılımı ve kadro dengesi üzerinden düşünüyor."),
            B: r("Resmi açıklama bekleyen", "⏳", "#D9E8D4", "%25", "Heyecanlı takipçiler", "%13 · Soğukkanlı", "Söylentilere kapılmadan net bilgiyi bekliyorsun."),
            C: r("Sürpriz & heyecan avcısı", "✨", "#F2E2A9", "%25", "Temkinli yöneticiler", "%31 · Heyecanlı", "Transfer döneminin coşkusunu ve sürprizlerini seviyorsun."),
            D: r("Denge & plan savunucusu", "⚖️", "#F6DDD3", "%24", "Aceleci tipler", "%17 · Dengeli", "Bütçe, uyum ve uzun vadeli fayda senin önceliğin.")
        },
        extendedResults: [
            r("Kadro kurgucusu", "📋", "#D5E6EE", "%10", "Sabırlı takipçiler", "%22 · Taktiksel", "Diziliş, rol dağılımı ve kadro dengesi üzerinden düşünüyor."),
            r("Resmi açıklama bekleyen", "⏳", "#D9E8D4", "%10", "Heyecanlı takipçiler", "%13 · Soğukkanlı", "Söylentilere kapılmadan net bilgiyi bekliyorsun."),
            r("Sürpriz & heyecan avcısı", "✨", "#F2E2A9", "%10", "Temkinli yöneticiler", "%31 · Heyecanlı", "Transfer döneminin coşkusunu ve sürprizlerini seviyorsun."),
            r("Denge & plan savunucusu", "⚖️", "#F6DDD3", "%10", "Aceleci tipler", "%17 · Dengeli", "Bütçe, uyum ve uzun vadeli fayda senin önceliğin."),
            r("Genç yetenek kaşifi", "🌱", "#D9E8D4", "%10", "Sabırlı dostlar", "%16 · Vizyoner", "Hazır yıldız kadar gelişime açık isimleri de önemsiyorsun."),
            r("Son gün nöbetçisi", "🕛", "#F6D5D0", "%10", "Rahat takipçiler", "%34 · Tempolu", "Transfer kapanırken gelen son dakika gelişmelerini kaçırmıyorsun."),
            r("Bütçe & akıl gözlemcisi", "📊", "#D5E6EE", "%10", "Hayalperest tipler", "%19 · Gerçekçi", "Her hamlenin karşılığını ve sürdürülebilirliğini soruyorsun."),
            r("Uyum & kimya arayan", "🤝", "#E8DDF2", "%10", "Bireysel odaklılar", "%15 · Uyumlu", "İsimden çok soyunma odası ve saha uyumuna bakıyorsun."),
            r("Söylenti filtresi", "🔍", "#F2E2A9", "%10", "Aceleci tipler", "%20 · Seçici", "Hangi haberin ciddiye alınacağını hızlıca ayırt ediyorsun."),
            r("Kamp & hazırlık takipçisi", "🏃", "#D9E8D4", "%10", "Transfer odaklılar", "%14 · Disiplinli", "İsimlerden çok takımın hazırlık maçlarındaki görüntüsüne bakıyorsun.")
        ]
    },
    {
        id: "spor-teknik-direktor-tarzin-ne",
        title: "Teknik direktör tarzın ne?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "📋",
        bannerColor: "#E8DDF2",
        duration: "2 dk",
        trending: false,
        desc: "Kenarda sürekli komut veren mi, sistemine sadık kalan mı, yoksa oyuncu psikolojisini yöneten mi?",
        questions: [
            q("Takımın ilk yarıda tutuk oynarsa devre arası ne yaparsın?", "Net taktik ve yerleşim düzeltmesi yaparım.", "Oyunculara güven ve moral veririm.", "Gerekirse erken oyuncu değişikliği yaparım.", "Hatalı kararları videodan/pozisyondan gösteririm."),
            q("Kenardaki duruşun nasıl olur?", "Oyunu okuyup kritik anlarda yön veririm.", "Sakin kalıp planıma güvenirim.", "Ateşleyici ve enerjik bir duruş sergilerim.", "Analitik ve soğukkanlı."),
            q("Genç bir oyuncuya şans verme yaklaşımın?", "Hazırsa ve hak ediyorsa çekerim.", "Doğru zamanda ve doğru rolde kullanırım.", "Cesaret verip arkasında dururum.", "Önce idman ve disiplinine bakarım."),
            q("Rakip kapanıp kontraya çıkıyorsa?", "Sabırlı pas ve savunma dengesi kurarım.", "Kanat ve beklerle alanı genişletirim.", "Ön alan baskısıyla boğmaya çalışırım.", "Rakibin geçiş hızını kesen önlem alırım."),
            q("Basın önünde veya dışarıda nasıl konuşursun?", "Açık, net ve takımı koruyan bir dille.", "Sakin, ölçülü ve odaklı.", "İddialı ve motive edici.", "Kısa ve öz."),
            q("Fikstür sıkıştığında önceliğin?", "Rotasyon ve fiziksel tazelik.", "Ana omurgayı korumak.", "Maç maç bakmak.", "Antrenman yükünü ayarlamak."),
            q("Yıldız oyuncu ile takım dengesi?", "Takım düzeni her zaman önde.", "Yıldızı doğru rolde parlatırım.", "İletişimle ortak nokta bulurum.", "Disiplinden taviz vermem."),
            q("Beklenmedik bir mağlubiyette ilk adımın?", "Soğukkanlı analiz ve özeleştiri.", "Takımı toparlayıp bir sonraki maça odaklanmak.", "Neden aksadığını net tespit etmek.", "Oyuncularla birebir konuşmak."),
            q("En sevdiğin oyun anlayışı?", "Topa sahip olan, akıllı ve dengeli oyun.", "Hızlı, dikine ve coşkulu hücum.", "Kompakt, sert ve geçişe dayalı oyun.", "Rakibe göre esneyen pragmatik oyun."),
            q("Seni tanımlayan hoca profili?", "Sistem ve akıl hocası.", "İletişim ve güven hocası.", "Tempo ve cesaret hocası.", "Disiplin ve denge hocası.")
        ],
        results: {
            A: r("Sistem & taktik hocası", "📐", "#D5E6EE", "%26", "Uyumlu kadrolar", "%18 · Taktiksel", "Diziliş, alan paylaşımı ve oyun planı senin temel gücün."),
            B: r("İletişim & güven hocası", "🤝", "#D9E8D4", "%25", "Samimi oyuncular", "%14 · Empatik", "Oyuncunun kafasını rahatlatıp sahada en iyisini vermesini sağlıyorsun."),
            C: r("Cesur & tempolu hoca", "🔥", "#F6D5D0", "%25", "Mücadeleci ruhlar", "%32 · Cesur", "Risk almaktan çekinmeyen, hücum ve enerji odaklı bir yaklaşım."),
            D: r("Disiplin & denge hocası", "🛡️", "#F2E2A9", "%24", "Sorumluluk alanlar", "%21 · Disiplinli", "Savunma disiplini, düzen ve istikrar önceliğin.")
        },
        extendedResults: [
            r("Sistem & taktik hocası", "📐", "#D5E6EE", "%10", "Uyumlu kadrolar", "%18 · Taktiksel", "Diziliş, alan paylaşımı ve oyun planı senin temel gücün."),
            r("İletişim & güven hocası", "🤝", "#D9E8D4", "%10", "Samimi oyuncular", "%14 · Empatik", "Oyuncunun kafasını rahatlatıp sahada en iyisini vermesini sağlıyorsun."),
            r("Cesur & tempolu hoca", "🔥", "#F6D5D0", "%10", "Mücadeleci ruhlar", "%32 · Cesur", "Risk almaktan çekinmeyen, hücum ve enerji odaklı bir yaklaşım."),
            r("Disiplin & denge hocası", "🛡️", "#F2E2A9", "%10", "Sorumluluk alanlar", "%21 · Disiplinli", "Savunma disiplini, düzen ve istikrar önceliğin."),
            r("Pragmatik sonuç hocası", "🎯", "#F6DDD3", "%10", "Gerçekçi kadrolar", "%23 · Pragmatik", "Güzellikten önce skoru ve doğru sonucu almayı önemsiyorsun."),
            r("Gelişim & gençlik hocası", "🌱", "#D9E8D4", "%10", "Öğrenmeye açıklar", "%12 · Geliştirici", "Oyuncuların eksiklerini işleyip seviye atlatmayı seviyorsun."),
            r("Esnek adaptasyon hocası", "🔄", "#E8DDF2", "%10", "Çok yönlü isimler", "%17 · Esnek", "Rakibin ve maçın akışına göre plan değiştirmekte ustasın."),
            r("Yüksek pres hocası", "⚡", "#F6D5D0", "%10", "Kondisyonu yüksekler", "%29 · Baskılı", "Rakibe nefes aldırmayan tempo ve baskı kurgusu."),
            r("Sakin kriz yöneticisi", "🧊", "#D5E6EE", "%10", "Soğukkanlı ekipler", "%15 · Soğukkanlı", "Fırtınalı haftalarda takımı dağıtmadan ayakta tutuyorsun."),
            r("Detay analiz hocası", "🔎", "#F2E2A9", "%10", "Dikkatli oyuncular", "%19 · Analitik", "Küçük ayrıntılar ve doğru zamanlamayla fark yaratıyorsun.")
        ]
    },
    {
        id: "spor-sampiyonluk-yarisi-psikolojin-ne",
        title: "Şampiyonluk yarışında psikolojin ne?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🏆",
        bannerColor: "#F2E2A9",
        duration: "2 dk",
        trending: false,
        desc: "Son haftalara girilirken soğukkanlı mı kalıyorsun, yoksa her puan kaybında kalbin mi sıkışıyor?",
        questions: [
            q("Ligin son altı haftasına girildi, puan farkı az.", "Soğukkanlı kalır, kendi maçıma odaklanırım.", "Heyecan ve stres yükselir ama bırakmam.", "Rakiplerin maçlarını da yakından takip ederim.", "Her maçı final gibi görürüm."),
            q("Rakibin puan kaybettiği haftada kendi maçınız zor.", "Fırsatı değerlendirip baskı kurarım.", "Sakin kalıp hatasız oynamaya bakarım.", "Elinizdeki avantajı korumaya odaklanırım.", "Gerginlik olsa da kazanmak isterim."),
            q("Zirve yarışında en kritik faktör sence?", "Mental dayanıklılık ve istikrar.", "Kadro derinliği ve kalite.", "Büyük maç performansı.", "Moral ve birliktelik."),
            q("Beklenmedik bir takılma yaşandığında?", "Hemen toparlanıp bir sonraki maça bakarım.", "Moralim bozulur ama çabuk silkelenirim.", "Sebebini analiz edip ders çıkarırım.", "Rakiplerin de takılabileceğini düşünürüm."),
            q("Yarış sırasında dış yorumlar ve gürültü?", "Dışarıyı kapatıp işe odaklanırım.", "Kısmen etkiler ama ana hedefim belli.", "Takip ederim ama kararımı etkilemez.", "Bazen ortamı gerebiliyor."),
            q("Deplasmanda zor bir viraj var.", "Kontrollü ve sabırlı bir oyun beklerim.", "İlk golü bulup rakibi bozmak isterim.", "Mücadele ve sertlik ön planda olmalı.", "Puan veya üç puan, ne koparsak kardır."),
            q("Yarışın en güzel anı sence hangisi?", "Hafta sonu gelen kritik galibiyetler.", "Kaderi belirleyen kırılma maçları.", "Sezon boyu süren çekişme.", "Son düdükle gelen rahatlama."),
            q("Stresli anlarda en iyi ilacın?", "Sakin nefes ve gerçekçi bakış.", "Paylaşmak ve sohbet etmek.", "Kendi işime/rutinime dönmek.", "Olumlu senaryolara odaklanmak."),
            q("Yarışta seni en çok yoran şey?", "Bekleyiş ve puan hesapları.", "Aşırı gerilim.", "Hata payının azalması.", "Dış baskı."),
            q("Son düdük çaldığında ilk cümlen?", "İşte bu, emeğin karşılığı.", "Ne maçtı ama!", "Çok şükür bitti.", "Büyük bir rahatlama.")
        ],
        results: {
            A: r("Soğukkanlı maratoncu", "🧭", "#D9E8D4", "%27", "Sabırlı ve tutarlı tipler", "%14 · Soğukkanlı", "Son haftalarda bile panik yapmadan kendi ritmini koruyorsun."),
            B: r("Final modu savaşçısı", "🏆", "#F2E2A9", "%26", "Hırslı ve kararlı tipler", "%28 · Odaklı", "Her maçı final gibi yaşıyor, sonuna kadar bırakmıyorsun."),
            C: r("Hesap ve takip uzmanı", "📊", "#D5E6EE", "%23", "Sakin maç izleyicileri", "%26 · Dikkatli", "Puan durumunu, ikili averajı ve fikstürü en iyi takip eden sensin."),
            D: r("Yüksek gerilim yaşatan", "💓", "#F6D5D0", "%24", "Rahatlatıcı dostlar", "%42 · Heyecanlı", "Zirve yarışının heyecanını en derin yaşayan, kalbi en hızlı atan tip.")
        },
        extendedResults: [
            r("Soğukkanlı maratoncu", "🧭", "#D9E8D4", "%10", "Sabırlı ve tutarlı tipler", "%14 · Soğukkanlı", "Son haftalarda bile panik yapmadan kendi ritmini koruyorsun."),
            r("Final modu savaşçısı", "🏆", "#F2E2A9", "%10", "Hırslı ve kararlı tipler", "%28 · Odaklı", "Her maçı final gibi yaşıyor, sonuna kadar bırakmıyorsun."),
            r("Hesap ve takip uzmanı", "📊", "#D5E6EE", "%10", "Sakin maç izleyicileri", "%26 · Dikkatli", "Puan durumunu, ikili averajı ve fikstürü en iyi takip eden sensin."),
            r("Yüksek gerilim yaşatan", "💓", "#F6D5D0", "%10", "Rahatlatıcı dostlar", "%42 · Heyecanlı", "Zirve yarışının heyecanını en derin yaşayan, kalbi en hızlı atan tip."),
            r("Kendi maçına bakan odaklı", "🎯", "#D9E8D4", "%10", "Analiz meraklıları", "%15 · Odaklı", "Başkasının skorundan çok kendi oyununa ve işine bakıyorsun."),
            r("Kırılma anı bekleyen", "⚡", "#F6DDD3", "%10", "Aceleci tipler", "%24 · Stratejik", "Yarışın düğümünü çözecek kritik haftaları ve maçları kolluyorsun."),
            r("Moral & inanç taşıyıcısı", "☀️", "#F2E2A9", "%10", "Karamsar tipler", "%16 · Umutlu", "Zor anlarda bile inancı yüksek tutup çevrene moral veriyorsun."),
            r("Temkinli gerçekçi", "⚖️", "#D5E6EE", "%10", "Aşırı iddialı tipler", "%18 · Gerçekçi", "Erken konuşmayan, son düdüğe kadar temkinini koruyan."),
            r("Adrenalin tutkunu", "🔥", "#F6D5D0", "%10", "Sakin ruhlar", "%35 · Coşkulu", "Rekabetin en sert ve en heyecanlı anlarından keyif alıyorsun."),
            r("Dengeli şampiyonluk ruhu", "🌿", "#E8DDF2", "%10", "Dalgalı tipler", "%17 · Dengeli", "Coşku ile soğukkanlılığı bir arada tutabilen olgun bir duruş.")
        ]
    },
    {
        id: "spor-basketbol-sahada-hangi-oyuncusun",
        title: "Basketbol sahasında hangi oyuncusun?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🏀",
        bannerColor: "#F6DDD3",
        duration: "2 dk",
        trending: false,
        desc: "Topu yönlendiren oyun kurucu mu, dış şutör mü, pota altı savaşçısı mı yoksa savunma kilidi mi?",
        questions: [
            q("Parkeye çıkınca ilk ne yaparsın?", "Temponun ve hücum setinin yönünü okurum.", "Boş köşeleri ve şut ritmini kontrol ederim.", "Pota altında yer kapar, ribaund kovalarım.", "Rakibin en tehlikeli ismini savunmaya odaklanırım."),
            q("Hücum süresi azalırken top elindeyse?", "Doğru şutu bulacak pası veya penetreyi ararım.", "Güvenli ve dengeli bir şut denerim.", "İçeri yüklenip faul veya bitiriş ararım.", "Sakin kalıp en net seçeneğe oynarım."),
            q("Ribaund ve ikili mücadelelerde?", "Zamanlama ve pozisyonla alırım.", "Dışarıdan toparlamaya destek olurum.", "Sert ve kararlı girerim.", "Hızlı hücum başlatmak için ilk adımı atarım."),
            q("Üst üste iki şut kaçırırsan?", "Doğru şutu bulmaya devam eder, kopmam.", "Pas ve asist üzerinden oyuna girerim.", "Savunma ve ribaundla katkı veririm.", "Sakinleşip ritmimi toparlarım."),
            q("Pick-and-roll / ikili oyunda rolün?", "Karar verip yönlendiren kişi.", "Dışarıda boşluk açan/bekleyen.", "Perde kurup devrilen.", "Yardım savunmasını kuran."),
            q("Maçın son dakikası başa baş gidiyor.", "Soğukkanlı ve net karar almak isterim.", "Güvenilir elin topu kullanmasını isterim.", "Savunmada tek bir hata bile istemem.", "Her pozisyonda %100 mücadele."),
            q("Parkede seni en çok heyecanlandıran an?", "Birebirde kritik basket veya kilit savunma.", "Tempolu geçiş hücumu.", "Sert blok veya kritik ribaund.", "Takımca dönen kusursuz pas trafiği."),
            q("Takım arkadaşının en sevdiğin özelliği?", "Doğru yerde boş kalması ve paylaşımı.", "Sertliği ve mücadele gücü.", "Şut tehditi.", "Soğukkanlılığı."),
            q("Kenardan gelen enerjin nasıl?", "Oyunu okuyup tempoyu yükseltirim.", "Isınıp girdiğim an şut/savunma katkısı veririm.", "Fiziksel enerji ve mücadele getiririm.", "Sakinlik ve denge katarım."),
            q("Basketbol kişiliğin tek cümlede?", "Oyunu okuyan akıl.", "Ritim ve şut tehdidi.", "Pota altı savaşçısı.", "Savunma ve enerji kilidi.")
        ],
        results: {
            A: r("Oyun kurucu (Point Guard)", "🧠", "#D5E6EE", "%26", "Şutör ve bitiriciler", "%18 · Oyun kurucu", "Sahadaki koç gibi; pas açısını, süreyi ve hücum düzenini yönetiyorsun."),
            B: r("Dış şutör & kanat (Shooting Guard / SF)", "🎯", "#F6DDD3", "%25", "Pasör oyun kurucular", "%24 · Ritimli", "Alan açan, şut tehdidi yaratan ve kritik anlarda sorumluluk alan isim."),
            C: r("Pota altı savaşçısı (PF / Center)", "🧱", "#F2E2A9", "%25", "Dış şutörler", "%29 · Sert", "Ribaund, ikili mücadele ve boyalı alan hakimiyeti sende."),
            D: r("Savunma ve enerji kilidi", "🛡️", "#D9E8D4", "%24", "Hücum liderleri", "%16 · Dirençli", "Rakibin ritmini bozan, top çalan ve enerjiyi yükselten parça.")
        },
        extendedResults: [
            r("Oyun kurucu (Point Guard)", "🧠", "#D5E6EE", "%10", "Şutör ve bitiriciler", "%18 · Oyun kurucu", "Sahadaki koç gibi; pas açısını, süreyi ve hücum düzenini yönetiyorsun."),
            r("Dış şutör & kanat (Shooting Guard / SF)", "🎯", "#F6DDD3", "%10", "Pasör oyun kurucular", "%24 · Ritimli", "Alan açan, şut tehdidi yaratan ve kritik anlarda sorumluluk alan isim."),
            r("Pota altı savaşçısı (PF / Center)", "🧱", "#F2E2A9", "%10", "Dış şutörler", "%29 · Sert", "Ribaund, ikili mücadele ve boyalı alan hakimiyeti sende."),
            r("Savunma ve enerji kilidi", "🛡️", "#D9E8D4", "%10", "Hücum liderleri", "%16 · Dirençli", "Rakibin ritmini bozan, top çalan ve enerjiyi yükselten parça."),
            r("Çok yönlü forvet (Point Forward)", "🔄", "#E8DDF2", "%10", "Uyumlu kadrolar", "%20 · Çok yönlü", "Hem pas veriyor hem savunma hem de skor katkısı sunuyorsun."),
            r("Altıncı adam (Sixth Man)", "⚡", "#F6D5D0", "%10", "İlk beş oyuncuları", "%27 · Enerjik", "Kenardan gelip oyunun temposunu ve skorunu anında değiştiriyorsun."),
            r("Keskin üçlükçü", "🏹", "#F2E2A9", "%10", "Perde kuranlar", "%21 · Keskin", "Doğru boşluğu bulduğunda yay gerisinden cezayı kesiyorsun."),
            r("Hızlı hücum başlatıcı", "🏃", "#D5E6EE", "%10", "Koşucular", "%22 · Hızlı", "Savunmadan hücuma geçişte tempoyu zirveye taşıyorsun."),
            r("Kritik an bitiricisi", "🧊", "#D9E8D4", "%10", "Soğukkanlı takımlar", "%19 · Soğukkanlı", "Maç sıkıştığında soğukkanlılığını ve el titrememesini koruyorsun."),
            r("Takım ruhu emektarı", "🤝", "#F6DDD3", "%10", "Skorer dostlar", "%13 · Vefalı", "İstatistikten çok takımın kazanması ve doğru pasın peşindesin.")
        ]
    },
    {
        id: "spor-voleybol-sahada-hangi-rolsun",
        title: "Voleybol sahasında hangi rolün var?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🏐",
        bannerColor: "#D5E6EE",
        duration: "2 dk",
        trending: false,
        desc: "Hücumda smaçör mü, pasları dağıtan pasör mü, file önünde duvar blokçu mu yoksa savunmada libero mu?",
        questions: [
            q("Sert bir hücum gelirken sahadaki refleksin?", "Savunmada topu yere düşürmeden kaldırmak.", "Topu en uygun hücumcuya temiz kaldırmak.", "File önünde zamanlama ile blok koymak.", "Yüksek sıçrayış ve güçle sayı aramak."),
            q("Voleybolda seni en çok etkileyen şey?", "İletişim, uyum ve birbirini tamamlamak.", "Hızlı ve akıllı kararlar.", "File üstü sert mücadele ve blok.", "Uzun rallilerde topu çıkarmak."),
            q("Ralli uzadığında takım nasıl ayakta kalır?", "Sabır, savunma ve hiç vazgeçmemekle.", "Doğru pas dağılımı ve soğukkanlılıkla.", "Kritik bir blok veya sert hücumla.", "Birbirine seslenip motive ederek."),
            q("Hata sonrası sence en önemli şey?", "Bir sonraki servise/topa temiz odaklanmak.", "Hızlıca oyunun akışına dönmek.", "File önünde konsantrasyonu toplamak.", "Moral verip birlikte devam etmek."),
            q("Hücumda hangi tarz daha keyifli?", "Kıvrak, yön değiştiren ve akıllı vuruşlar.", "Tempo ve yükseklikle bitiren smaçlar.", "Hızlı ve şaşırtıcı orta hücumlar.", "Savunmadan dönen sürpriz sayılar."),
            q("Sahada en çok ne konuşursun?", "Pozisyon, kademe ve uyarılar.", "Hücum yönü ve pas temposu.", "Blok zamanlaması ve rakip hücumu.", "Moral, destek ve alkış."),
            q("Servis atarken yaklaşımın?", "Hedefe odaklı, kontrollü ve güvenli.", "Rakibi zorlayan, tempolu ve net.", "Riskli ama etkili.", "Sakin ve istikrarlı."),
            q("Takım içi uyum bozulduğunda?", "Sohbet ve iletişimle toparlamaya çalışırım.", "Oyunu basit ve net tutarım.", "Mücadeleyle enerji veririm.", "Pozitif kalarak denge sağlarım."),
            q("Voleybolun en güzel yanı sence?", "Topun yere düşene kadar bitmeyen heyecan.", "Takım oyununun kusursuz akışı.", "Refleks ve koordinasyon.", "Coşku ve takım ruhu."),
            q("Sana uyan voleybol rolü?", "Savunma ve refleks uzmanı.", "Oyun kurucu pasör.", "File önünde blok ve güç.", "Sayı ve hücum bitiricisi.")
        ],
        results: {
            A: r("Libero & savunma ustası", "🛡️", "#D5E6EE", "%26", "Smaçör ve pasörler", "%15 · Refleksli", "Zor topları çıkaran, savunmayı ayakta tutan ve soğukkanlı duran isim."),
            B: r("Pasör & oyun kurucu", "🎯", "#F2E2A9", "%25", "Hücum bitiricileri", "%17 · Akıllı", "Hücumun ritmini ve yönünü belirleyen, sakin karar veren beyin."),
            C: r("Smaçör & hücum gücü", "⚡", "#F6D5D0", "%25", "Pasör ve liberolar", "%27 · Patlayıcı", "Yüksek tempo, sıçrama ve kritik anlarda sayı üretme odaklı."),
            D: r("Orta oyuncu & blok duvarı", "🧱", "#D9E8D4", "%24", "Dengeli takımlar", "%20 · Sağlam", "File önünde zamanlama, blok ve hızlı hücum katkısı.")
        },
        extendedResults: [
            r("Libero & savunma ustası", "🛡️", "#D5E6EE", "%10", "Smaçör ve pasörler", "%15 · Refleksli", "Zor topları çıkaran, savunmayı ayakta tutan ve soğukkanlı duran isim."),
            r("Pasör & oyun kurucu", "🎯", "#F2E2A9", "%10", "Hücum bitiricileri", "%17 · Akıllı", "Hücumun ritmini ve yönünü belirleyen, sakin karar veren beyin."),
            r("Smaçör & hücum gücü", "⚡", "#F6D5D0", "%10", "Pasör ve liberolar", "%27 · Patlayıcı", "Yüksek tempo, sıçrama ve kritik anlarda sayı üretme odaklı."),
            r("Orta oyuncu & blok duvarı", "🧱", "#D9E8D4", "%10", "Dengeli takımlar", "%20 · Sağlam", "File önünde zamanlama, blok ve hızlı hücum katkısı."),
            r("Çapraz / pasör çaprazı", "🔥", "#F6DDD3", "%10", "Savunma hattı", "%25 · Skorer", "Kritik anlarda hücum yükünü sırtlayan enerjik skor gücü."),
            r("Manşet ve denge oyuncusu", "⚖️", "#D5E6EE", "%10", "Hızlı hücumcular", "%13 · Dengeli", "İlk topu temiz karşılayıp hücumun temelini kuran kişi."),
            r("Servis taktikçisi", "🎾", "#F2E2A9", "%10", "Dikkatli blokçular", "%19 · Odaklı", "Servisle rakibin düzenini bozan, odaklanmış isim."),
            r("Moral & iletişim kaptanı", "📣", "#D9E8D4", "%10", "Odaklı kadrolar", "%14 · Destekçi", "Saha içi iletişimi ve takım enerjisini yüksek tutan."),
            r("Ralli uzatan dirençli", "🔄", "#E8DDF2", "%10", "Sabırlı takımlar", "%18 · Dayanıklı", "Uzayan rallilerde pes etmeden topu oyunda tutan."),
            r("Soğukkanlı set bitirici", "🧊", "#F6D5D0", "%10", "Heyecanlı dostlar", "%16 · Soğukkanlı", "Set sonlarında hata yapmadan işi bitirmeye odaklanan.")
        ]
    },
    {
        id: "spor-kisisel-rekor-ve-antrenman-tarzin",
        title: "Antrenman ve gelişim tarzın ne?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🏋️",
        bannerColor: "#D9E8D4",
        duration: "2 dk",
        trending: false,
        desc: "Kademeli ve istikrarlı mı ilerliyorsun, sınır zorlayan yoğun setleri mi seviyorsun yoksa keyif odaklı mı çalışıyorsun?",
        questions: [
            q("Yeni bir hedef koyduğunda ilk adımın?", "Gerçekçi bir plan ve haftalık düzen kurarım.", "Hemen yüksek tempoyla başlar, sınırımı görürüm.", "Keyif alacağım bir rutin oluştururum.", "Önce tekniği ve formu oturturum."),
            q("Yorgun olduğun günde antrenman?", "Hafifletilmiş veya kısa bir seans yaparım.", "Kendimi biraz zorlayıp bitirmeye çalışırım.", "Dinlenmeyi seçer, bedeni dinlerim.", "Hareketi akışta tutacak hafif bir şey yaparım."),
            q("Gelişimi nasıl ölçersin?", "Zaman içindeki tutarlılık ve artışla.", "Rekor ve zorlu denemelerle.", "Kendimi nasıl hissettiğimle.", "Tekniğin ne kadar temizleştiğiyle."),
            q("Plato / duraklama dönemine girersen?", "Programı günceller, sabırla devam ederim.", "Yoğunluğu artırıp kilidi kırmaya çalışırım.", "Acele etmeden akışta kalırım.", "Eksik noktaya odaklanıp düzeltirim."),
            q("Isınma ve toparlanma senin için?", "Sakatlık ve verim için şart.", "Bazen hızlı geçebiliyorum.", "Rahatlatıcı ve keyifli bir kısım.", "Antrenmanın ayrılmaz parçası."),
            q("Antrenmanda en sevdiğin an?", "Çalışmanın bittiği ve zihnin açıldığı an.", "Zor bir seti tamamladığın an.", "Akıcı ve keyifli geçen dakikalar.", "Hareketin tam oturduğu an."),
            q("Dışarıdan bir program mı kendi planın mı?", "Kendi bedenime göre uyarlanmış plan.", "Hedefe odaklı net bir program.", "Esnek ve keyfe göre.", "Doğru teknik rehberliği."),
            q("Disiplin sence nasıl korunur?", "Küçük ama her hafta tekrarlanan adımlarla.", "Güçlü hedef ve kararlılıkla.", "Bunalmadan, severek yaparak.", "Düzen ve sabırla."),
            q("Bir hafta ara vermek zorunda kalırsan?", "Kaldığım yerden kontrollü dönerim.", "Bir an önce telafi etmek isterim.", "Sorun etmem, dinlenmiş olurum.", "İlk seansı temkinli alırım."),
            q("Seni en iyi özetleyen yaklaşım?", "İstikrarlı ilerleme.", "Sınır zorlama.", "Keyif ve denge.", "Teknik ve titizlik.")
        ],
        results: {
            A: r("İstikrarlı maratoncu", "📈", "#D9E8D4", "%27", "Sabırlı ve düzenli tipler", "%10 · İstikrarlı", "Büyük sıçramalardan çok her hafta üstüne koyarak ilerliyorsun."),
            B: r("Sınır zorlayan tempolu", "🔥", "#F6D5D0", "%25", "Dinlenmeyi bilenler", "%28 · Yoğun", "Zorlamayı, terlemeyi ve sınırları aşmayı seviyorsun."),
            C: r("Keyif ve denge odaklı", "🌿", "#F2E2A9", "%24", "Rahat ve samimi tipler", "%11 · Dengeli", "Sporu bir işkenceye değil, seni iyi hissettiren bir dengeye dönüştürüyorsun."),
            D: r("Teknik ve form titizi", "📐", "#D5E6EE", "%24", "Sabırlı öğrenenler", "%14 · Titiz", "Hızdan ve ağırlıktan önce doğru form, denge ve kontrol ön planda.")
        },
        extendedResults: [
            r("İstikrarlı maratoncu", "📈", "#D9E8D4", "%10", "Sabırlı ve düzenli tipler", "%10 · İstikrarlı", "Büyük sıçramalardan çok her hafta üstüne koyarak ilerliyorsun."),
            r("Sınır zorlayan tempolu", "🔥", "#F6D5D0", "%10", "Dinlenmeyi bilenler", "%28 · Yoğun", "Zorlamayı, terlemeyi ve sınırları aşmayı seviyorsun."),
            r("Keyif ve denge odaklı", "🌿", "#F2E2A9", "%10", "Rahat ve samimi tipler", "%11 · Dengeli", "Sporu bir işkenceye değil, seni iyi hissettiren bir dengeye dönüştürüyorsun."),
            r("Teknik ve form titizi", "📐", "#D5E6EE", "%10", "Sabırlı öğrenenler", "%14 · Titiz", "Hızdan ve ağırlıktan önce doğru form, denge ve kontrol ön planda."),
            r("Kısa ve yoğun seansçı", "⏱️", "#F6DDD3", "%10", "Tempolu dostlar", "%18 · Pratik", "Az zamanda yüksek odak ve net iş çıkarmayı seviyorsun."),
            r("Akışta ilerleyen", "🌊", "#E8DDF2", "%10", "Katı plan sevmeyenler", "%12 · Esnek", "Katı kalıplara girmeden o günkü enerjiye göre çalışıyorsun."),
            r("Toparlanma ve mobilite dostu", "🧘", "#D9E8D4", "%10", "Sadece ağırlık odaklılar", "%9 · Huzurlu", "Esneklik, nefes ve bedeni rahatlatma senin için çok değerli."),
            r("Hedef takvimli planlayıcı", "🗓️", "#D5E6EE", "%10", "Spontane tipler", "%15 · Planlı", "Haftayı, ayı ve hedefleri önceden netleştirip takip ediyorsun."),
            r("Sabırlı geri dönüşçü", "🔄", "#F2E2A9", "%10", "Aceleci tipler", "%13 · Sabırlı", "Ara verdiğinde bile acele etmeden, kontrollü geri dönüyorsun."),
            r("Kendi ritmini bulan", "🎧", "#F6DDD3", "%10", "Gürültülü ortam sevmeyenler", "%12 · Odaklı", "Müziğin ve kendi nefesinin ritminde sessizce ilerliyorsun.")
        ]
    },
    {
        id: "spor-kisiye-ozel-spor-filmi-turu",
        title: "Spor hayatın hangi film türüne benzer?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🎬",
        bannerColor: "#E8DDF2",
        duration: "2 dk",
        trending: false,
        desc: "Son saniye geri dönüşü mü, sıfırdan zirveye yükseliş mi, yoksa sessiz ve odaklanmış bir spor dramı mı?",
        questions: [
            q("Spor hikâyende en çok hangi sahne var?", "Geriden gelip son anda çevirmek.", "Zor şartlara rağmen adım adım yükselmek.", "Hızlı, tempolu ve sürpriz dolu anlar.", "Sessiz odaklanma ve içsel mücadele."),
            q("Zor bir rakip veya engelle karşılaşınca?", "Hırs ve inançla üstüne giderim.", "Planımı kurup sabırla aşarım.", "Hızlı ve cesur bir hamle denerim.", "Soğukkanlı kalıp kendi oyunuma bakarım."),
            q("Takım/çevreyle bağın nasıl?", "Zor günde birbirine kenetlenen bir ekip.", "Saygı ve emeğe dayalı bir bağ.", "Enerjisi yüksek ve hareketli.", "Az ama öz, derin bağlar."),
            q("Beklenmedik bir sakatlık veya aksilikte?", "Dönüşü daha güçlü yapmak isterim.", "Sabırla iyileşip süreci yönetirim.", "Yeni bir yol ve alternatif ararım.", "Sakin kalıp zamanı kabullenirim."),
            q("En sevdiğin galibiyet veya başarı hissi?", "İnanmayanları şaşırtan sonuç.", "Hak edilmiş ve alın teriyle gelen başarı.", "Heyecanı yüksek, unutulmaz an.", "İç huzur ve tatmin."),
            q("Antrenman atmosferi sence nasıl?", "Kararlı ve mücadeleci.", "Düzenli ve odaklanmış.", "Hareketli ve canlı.", "Sakin ve dingin."),
            q("Büyük anlarda dikkatini ne toplar?", "Hedef ve kazanma isteği.", "Hazırlık ve plan.", "Anın heyecanı.", "Nefes ve odak."),
            q("Başarısızlık sende ne bırakır?", "Daha fazla çalışma isteği.", "Ders ve düzeltme notu.", "Hızlıca yeni bir deneme.", "Sakin bir değerlendirme."),
            q("Spor anılarında en çok ne kalır?", "Unutulmaz maç/yarış anları.", "Emek verilen güzel günler.", "Arkadaşlarla yaşanan eğlenceli anlar.", "Kendi sınırını aştığın an."),
            q("Senin spor hikâyenin tonu?", "Geri dönüş ve azim.", "Emek ve yükseliş.", "Tempo ve sürpriz.", "Odak ve denge.")
        ],
        results: {
            A: r("Geri dönüş ve azim hikâyesi", "🔥", "#F6D5D0", "%26", "Sabırlı ve destekleyici tipler", "%22 · Azimli", "Zor durumlardan geri dönmek ve sonuna kadar savaşmak senin tarzın."),
            B: r("Emek ve zirveye yükseliş", "🏔️", "#D9E8D4", "%25", "İstikrarlı tipler", "%14 · Kararlı", "Adım adım inşa edilen, hak edilmiş ve sağlam bir yükseliş çizgisi."),
            C: r("Hızlı ve sürpriz dolu tempo", "⚡", "#F2E2A9", "%25", "Esnek ve enerjik tipler", "%26 · Tempolu", "Sıkıcı anı olmayan, hızlı ve sürprizli bir aksiyon akışı."),
            D: r("Sessiz odak ve içsel denge", "🎯", "#D5E6EE", "%24", "Sakin ve anlayışlı tipler", "%12 · Odaklı", "Gürültüden uzak, kendi konsantrasyonun ve dengenle ilerleyen bir çizgi.")
        },
        extendedResults: [
            r("Geri dönüş ve azim hikâyesi", "🔥", "#F6D5D0", "%10", "Sabırlı ve destekleyici tipler", "%22 · Azimli", "Zor durumlardan geri dönmek ve sonuna kadar savaşmak senin tarzın."),
            r("Emek ve zirveye yükseliş", "🏔️", "#D9E8D4", "%10", "İstikrarlı tipler", "%14 · Kararlı", "Adım adım inşa edilen, hak edilmiş ve sağlam bir yükseliş çizgisi."),
            r("Hızlı ve sürpriz dolu tempo", "⚡", "#F2E2A9", "%10", "Esnek ve enerjik tipler", "%26 · Tempolu", "Sıkıcı anı olmayan, hızlı ve sürprizli bir aksiyon akışı."),
            r("Sessiz odak ve içsel denge", "🎯", "#D5E6EE", "%10", "Sakin ve anlayışlı tipler", "%12 · Odaklı", "Gürültüden uzak, kendi konsantrasyonun ve dengenle ilerleyen bir çizgi."),
            r("Ekip ruhu ve dostluk", "🤝", "#F6DDD3", "%10", "Uyumlu dostlar", "%15 · Paylaşımcı", "Tek başına parlamaktan çok birlikte başarmanın tadını çıkarıyorsun."),
            r("Son saniye draması", "⏱️", "#E8DDF2", "%10", "Soğukkanlı izleyiciler", "%30 · Heyecanlı", "Nefeslerin tutulduğu son anlarda sahneye çıkmayı seviyorsun."),
            r("Altyapıdan gelen savaşçı", "🌱", "#D9E8D4", "%10", "Vefalı tipler", "%16 · Dirençli", "Gösterişten uzak, tırnaklarıyla kazıyarak ilerleyen duruş."),
            r("Kendi kurallarını yazan", "🦅", "#D5E6EE", "%10", "Bağımsız ruhlar", "%21 · Özgün", "Kalıplara sığmayan, kendi çizgisini kuran bir spor hikâyesi."),
            r("Vefa ve saygı klasiği", "🏅", "#F2E2A9", "%10", "Sportmen ruhlar", "%11 · Saygılı", "Kazanırken de kaybederken de çizgisini ve saygısını koruyan."),
            r("Sürpriz çıkış kahramanı", "✨", "#F6D5D0", "%10", "Temkinli izleyiciler", "%23 · Sürpriz", "Beklenmedik anda parlayan ve herkesi şaşırtan bir çıkış.")
        ]
    },
    {
        id: "spor-kupa-gecesi-rutinin-ne",
        title: "Kritik maç / kupa gecesi rutinin ne?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🌙",
        bannerColor: "#DCD6C6",
        duration: "2 dk",
        trending: false,
        desc: "Maç gününü nasıl geçiriyorsun? Hazırlık, odak, arkadaş ortamı veya kafa dağıtma alışkanlıkların belli.",
        questions: [
            q("Kritik maç günü sabah uyandığında?", "Aklımda günün maçı ve ihtimalleri var.", "Normal rutinime devam etmeye çalışırım.", "Heyecanımı atmak için hareket veya iş bulurum.", "Akşamı beklerken sakin kalırım."),
            q("Maçtan bir saat önce en çok ne yaparsın?", "Kafamı toparlar, odaklanırım.", "Arkadaşlarla sohbet ve şakalaşma.", "Kadro ve son haberlere bakarım.", "Kendimi oyalayacak bir şey açarım."),
            q("Atıştırmalık / içecek düzenin?", "Hazır ve keyifli bir şeyler.", "Sade ve hafif.", "Maç akışına göre.", "Pek aklıma gelmez."),
            q("Maç sırasında telefon bildirimleri?", "Mümkünse uzak dururum.", "Gelenlere bakarım.", "Sadece önemli olanlara.", "Maç bitince incelerim."),
            q("Uzun / uzatmalı geçen maçlarda?", "Dayanıklılık ve sabırla sonuna kadar izlerim.", "Heyecanım zirveye çıkar.", "Sakin kalmaya çalışırım.", "Her saniyesini takip ederim."),
            q("Maç sonrası gece nasıl devam eder?", "Sonuca göre sohbet veya dinlenme.", "Uzun bir değerlendirme muhabbeti.", "Hemen uykuya geçmek zorlaşır.", "Sakin bir kapanış."),
            q("Kötü sonuçta gece nasıl geçer?", "Biraz can sıkkınlığı ama yarın yeni gün.", "Konuşup içimi dökerim.", "Kafamda pozisyonları tartarım.", "Erken kapanıp dinlenmeye bakarım."),
            q("İyi sonuçta gece nasıl geçer?", "Keyifli, enerjik ve gülümseten bir gece.", "Sohbet ve kutlama.", "İçimde tatlı bir huzur.", "Yarın da keyfi sürer."),
            q("Maç günü en sevdiğin detay?", "Bekleyişin ve atmosferin büyüsü.", "Birlikte yaşanan anlar.", "Kritik anların heyecanı.", "Sakin ve keyifli akış."),
            q("Gece yarısı aklında kalan şey?", "Maçın en unutulmaz anı.", "Gelecek maçın planı.", "Güzel sohbetler.", "Yarınki işler.")
        ],
        results: {
            A: r("Maç gününü yaşayan", "🌙", "#DCD6C6", "%26", "Rahat ve dengeli tipler", "%24 · Odaklı", "Sabahından gece yarısına maçın atmosferini içinde yaşıyorsun."),
            B: r("Sosyal maç akşamcısı", "🍻", "#F2E2A9", "%25", "Sakin izleyiciler", "%20 · Sosyal", "Maç gecesini sohbet, paylaşım ve keyifle birleştiriyorsun."),
            C: r("Uykusu kaçan adrenalinçi", "⚡", "#F6D5D0", "%24", "Erken uyuyanlar", "%36 · Tempolu", "Heyecan ve kritik anlar yüzünden maç sonrası zihnin kolay kapanmıyor."),
            D: r("Sakin ve dengeli izleyici", "🌿", "#D9E8D4", "%25", "Aşırı gerilen tipler", "%12 · Dengeli", "Büyük maçlarda bile kendi dengeni ve sakinliğini koruyorsun.")
        },
        extendedResults: [
            r("Maç gününü yaşayan", "🌙", "#DCD6C6", "%10", "Rahat ve dengeli tipler", "%24 · Odaklı", "Sabahından gece yarısına maçın atmosferini içinde yaşıyorsun."),
            r("Sosyal maç akşamcısı", "🍻", "#F2E2A9", "%10", "Sakin izleyiciler", "%20 · Sosyal", "Maç gecesini sohbet, paylaşım ve keyifle birleştiriyorsun."),
            r("Uykusu kaçan adrenalinçi", "⚡", "#F6D5D0", "%10", "Erken uyuyanlar", "%36 · Tempolu", "Heyecan ve kritik anlar yüzünden maç sonrası zihnin kolay kapanmıyor."),
            r("Sakin ve dengeli izleyici", "🌿", "#D9E8D4", "%10", "Aşırı gerilen tipler", "%12 · Dengeli", "Büyük maçlarda bile kendi dengeni ve sakinliğini koruyorsun."),
            r("Kafa dağıtıcı meşguliyetçi", "🎮", "#D5E6EE", "%10", "Maç öncesi gerginler", "%16 · Pratik", "Maç saatine kadar kafayı dağıtmak için başka işlerle oyalanıyorsun."),
            r("Gece yarısı tekrar izleyicisi", "📺", "#E8DDF2", "%10", "Hemen uyuyanlar", "%23 · Meraklı", "Maç bittikten sonra da özet ve kritik anlarla geceyi uzatıyorsun."),
            r("Keyif & ikram hazırlayıcısı", "🍿", "#F6DDD3", "%10", "Odaktan kopmayanlar", "%14 · Keyifli", "Maç gecesinin atmosferini ikram ve rahatlıkla kuruyorsun."),
            r("Yarını düşünen gerçekçi", "📅", "#D9E8D4", "%10", "Anı uçlarda yaşayanlar", "%13 · Gerçekçi", "Heyecanı yaşasan da ertesi günkü düzenini unutmuyorsun."),
            r("Kısa değerlendirmeci", "💬", "#D5E6EE", "%10", "Uzun tartışmacılar", "%15 · Net", "Fazla uzatmadan ana noktayı söyleyip günü toparlıyorsun."),
            r("Atmosfer tutkunu", "✨", "#F2E2A9", "%10", "Kuru izleyiciler", "%19 · Coşkulu", "Skordan öte o gecenin ışığı, sesi ve heyecanı seni çekiyor.")
        ]
    },
    {
        id: "spor-kisisel-savunma-mi-hucum-mu",
        title: "Sporda ve hayatta: Savunma mı, hücum mu?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "⚔️",
        bannerColor: "#F6D5D0",
        duration: "2 dk",
        trending: false,
        desc: "Risk alıp öne mi çıkıyorsun, yoksa önce kaleni ve dengeni sağlamlaştırıp doğru anı mı bekliyorsun?",
        questions: [
            q("İlk adımda hangisi daha doğal geliyor?", "Öne çıkmak, inisiyatif almak ve baskı kurmak.", "Önce alanı, düzeni ve güvenliği sağlamak.", "Rakibin veya durumun hamlesine göre karar vermek.", "Dengeli bir şekilde hem arkayı hem önü kollamak."),
            q("Hata yaptığında asıl kayıp sence hangisi?", "Fırsat kaçırmak.", "Açık vermek ve ceza yemek.", "Tempo kaybetmek.", "Dengeyi bozmak."),
            q("Zorlu bir eşleşmede yaklaşımın?", "Kendi oyunumuzu dayatmak.", "Rakibin gücünü kesip kilitlemek.", "Hızlı geçişlerle vurmak.", "Sabırlı ve kontrollü oynamak."),
            q("Baskı altında nasıl karar verirsin?", "Daha cesur ve atak.", "Daha temkinli ve sağlam.", "Daha hızlı ve pratik.", "Daha sakin ve hesaplı."),
            q("Sence en güzel galibiyet hangisi?", "Farklı ve baskın oyunla gelen.", "Gol yemeden, sağlam duruşla gelen.", "Hızlı ve akıllı hamlelerle gelen.", "Her iki yönde de üstün oynanan."),
            q("Eksik kaldığınızda veya geriye düştüğünüzde?", "Daha fazla baskı ve hücum gücü.", "Dağılmadan savunma ve sabır.", "Hızlı bir sürpriz ve tempo değişimi.", "Oyunu soğutup adım adım dönmek."),
            q("Senin için en değerli istatistik/etki?", "Üretilen tehlike, skor ve baskı.", "Kazanılan top, kesilen atak ve güven.", "Hızlı geçiş ve doğru zamanlama.", "Denge ve hatasızlık."),
            q("Risk almak senin için?", "Gerekli ve heyecan verici.", "Ölçülü ve temkinli olmalı.", "Doğru anda kazandırır.", "Dengeyi bozmamalı."),
            q("Takımda seni tamamlayan profil?", "Arkayı sağlam tutanlar.", "Önde bitiricilik yapanlar.", "Tempo verenler.", "Her iki yönde çalışanlar."),
            q("Genel duruşun hangisine daha yakın?", "Atak ve inisiyatif.", "Sağlamlık ve kontrol.", "Geçiş ve çeviklik.", "Denge ve akıl.")
        ],
        results: {
            A: r("Hücum & inisiyatif ruhu", "⚔️", "#F6D5D0", "%26", "Sağlam savunmacılar", "%33 · Atak", "Beklemek yerine öne çıkmayı, üretmeyi ve inisiyatif almayı seviyorsun."),
            B: r("Sağlam savunma & kontrol", "🛡️", "#D5E6EE", "%25", "Cesur hücumcular", "%16 · Kontrollü", "Önce güvenliği ve düzeni kuruyor, açık vermemeyi önemsiyorsun."),
            C: r("Geçiş & sürpriz ustası", "⚡", "#F2E2A9", "%24", "Sabırlı takımlar", "%25 · Çevik", "Tam doğru anda vites yükseltip geçişlerle fark yaratıyorsun."),
            D: r("İki yönlü denge oyuncusu", "⚖️", "#D9E8D4", "%25", "Uçlarda yaşayanlar", "%13 · Dengeli", "Hem savunmada hem hücumda dengeyi koruyabilen olgun bir yaklaşım.")
        },
        extendedResults: [
            r("Hücum & inisiyatif ruhu", "⚔️", "#F6D5D0", "%10", "Sağlam savunmacılar", "%33 · Atak", "Beklemek yerine öne çıkmayı, üretmeyi ve inisiyatif almayı seviyorsun."),
            r("Sağlam savunma & kontrol", "🛡️", "#D5E6EE", "%10", "Cesur hücumcular", "%16 · Kontrollü", "Önce güvenliği ve düzeni kuruyor, açık vermemeyi önemsiyorsun."),
            r("Geçiş & sürpriz ustası", "⚡", "#F2E2A9", "%10", "Sabırlı takımlar", "%25 · Çevik", "Tam doğru anda vites yükseltip geçişlerle fark yaratıyorsun."),
            r("İki yönlü denge oyuncusu", "⚖️", "#D9E8D4", "%10", "Uçlarda yaşayanlar", "%13 · Dengeli", "Hem savunmada hem hücumda dengeyi koruyabilen olgun bir yaklaşım."),
            r("Baskı kuran ön alan", "🔥", "#F6DDD3", "%10", "Sakin oyun kurucular", "%30 · Baskılı", "Rakibi kendi alanında boğup hataya zorlamayı seviyorsun."),
            r("Kademe & emniyet hattı", "🧱", "#D5E6EE", "%10", "Riskli hücumcular", "%17 · Tedbirli", "Arkada kimsenin açıkta kalmadığından emin olan sigorta."),
            r("Sabırlı sabırla yıpratan", "⏳", "#D9E8D4", "%10", "Aceleci tipler", "%14 · Sabırlı", "Acele etmeden, doğru boşluğu bulana kadar oyunu örüyorsun."),
            r("Cesur risk alıcı", "🎲", "#E8DDF2", "%10", "Temkinli tipler", "%35 · Cesur", "Büyük ödül için büyük riski göze alabilen yapın var."),
            r("Hatasız akışçı", "🎯", "#F2E2A9", "%10", "Hırslı tipler", "%12 · Temiz", "Basit hata yapmamak ve temiz oynamak senin gücün."),
            r("Duruma göre vites değiştiren", "🔄", "#D9E8D4", "%10", "Tek yönlü tipler", "%18 · Esnek", "Gerektiğinde kapanıp gerektiğinde yüklenebilen esnek karakter.")
        ]
    },
    {
        id: "spor-kisisel-deplasman-modu",
        title: "Deplasmanda hangi moddasın?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🚌",
        bannerColor: "#D5E6EE",
        duration: "2 dk",
        trending: false,
        desc: "Dış sahada baskıya rağmen sertleşen mi, soğukkanlı oyun arayan mı, yoksa sürpriz peşinde koşan mı?",
        questions: [
            q("Dış sahada ilk 15 dakika gürültü ve baskı var.", "Sakin kalır, topu ve tempoyu tutmaya çalışırım.", "Baskıya sertlik ve mücadeleyle karşılık veririm.", "Hızlı bir çıkışla tribünü susturmak isterim.", "Dikkatli durur, açık vermemeye bakarım."),
            q("Deplasmanda puan veya galibiyet için önceliğin?", "Oyunu kontrol etmek ve soğukkanlı kalmak.", "Mücadeleden kaçmamak.", "Doğru kontra veya fırsat anını yakalamak.", "Hata yapmamak."),
            q("Hakem kararları ev sahibi lehine gibi durunca?", "Odaklanıp kendi oyunumuza bakarım.", "Hırslanır, daha sert oynarım.", "Akıllı ve temkinli karar alırım.", "Sakin kalıp itiraza kapılmam."),
            q("Deplasman yolculuğu ve ortamı sence?", "Takımı birbirine kenetleyen güzel bir sınav.", "Zorlu ama keyifli bir meydan okuma.", "Sürpriz hikayeler çıkaran macera.", "Odak gerektiren ciddi bir iş."),
            q("İlk golü bulduğunuzda?", "Oyunu olgunlaştırıp kontrolü alırım.", "Heyecanı koruyup devam ederim.", "Rakibi açık vermeye zorlarım.", "Savunma disiplinini daha da sıkılaştırırım."),
            q("Skor dengedeyken son bölümde?", "Soğukkanlı ve akıllı oynarım.", "Kazanmak için yüklenerim.", "Kaybetmemeyi önceleyip fırsat kollarım.", "Dengeli ve dikkatli kalırım."),
            q("Deplasmanda en değerli özellik?", "Mental sağlamlık ve soğukkanlılık.", "Sertlik ve yürek.", "Hız ve sürpriz.", "Disiplin ve sabır."),
            q("Zor deplasman öncesi hissin?", "Hazırlıklı ve odaklanmış.", "Heyecanlı ve istekli.", "Meraklı ve iddialı.", "Temkinli ve gerçekçi."),
            q("Dönüş yolunda modun?", "Skora göre değerlendirme ve muhabbet.", "Günün yorgunluğu ve keyfi.", "Yeni maçın konuşulması.", "Sakin ve toparlanmış."),
            q("Deplasman karakterin tek cümlede?", "Soğukkanlı misafir.", "Sert ve dirençli.", "Sürpriz avcısı.", "Disiplinli ve temkinli.")
        ],
        results: {
            A: r("Soğukkanlı misafir", "🧊", "#D5E6EE", "%26", "Sabırlı ve odaklanmış tipler", "%15 · Soğukkanlı", "Dış sahadaki gürültüye kapılmadan oyununu ve aklını koruyorsun."),
            B: r("Sert ve dirençli savaşçı", "🛡️", "#F6D5D0", "%25", "Mücadeleci ruhlar", "%29 · Dirençli", "Baskı arttıkça geri adım atmıyor, sertlikle karşılık veriyorsun."),
            C: r("Sürpriz avcısı", "⚡", "#F2E2A9", "%25", "Hızlı ve çevik tipler", "%24 · Çevik", "Rakibin öne çıktığı anlarda boşlukları yakalayıp sürpriz arıyorsun."),
            D: r("Disiplinli ve temkinli", "📐", "#D9E8D4", "%24", "Planlı tipler", "%14 · Disiplinli", "Hata payını düşük tutup kontrollü ve sağlam durmayı seçiyorsun.")
        },
        extendedResults: [
            r("Soğukkanlı misafir", "🧊", "#D5E6EE", "%10", "Sabırlı ve odaklanmış tipler", "%15 · Soğukkanlı", "Dış sahadaki gürültüye kapılmadan oyununu ve aklını koruyorsun."),
            r("Sert ve dirençli savaşçı", "🛡️", "#F6D5D0", "%10", "Mücadeleci ruhlar", "%29 · Dirençli", "Baskı arttıkça geri adım atmıyor, sertlikle karşılık veriyorsun."),
            r("Sürpriz avcısı", "⚡", "#F2E2A9", "%10", "Hızlı ve çevik tipler", "%24 · Çevik", "Rakibin öne çıktığı anlarda boşlukları yakalayıp sürpriz arıyorsun."),
            r("Disiplinli ve temkinli", "📐", "#D9E8D4", "%10", "Planlı tipler", "%14 · Disiplinli", "Hata payını düşük tutup kontrollü ve sağlam durmayı seçiyorsun."),
            r("Tempo düşürücü akıl", "🧠", "#E8DDF2", "%10", "Aceleci tipler", "%16 · Taktiksel", "Rakibin coşkusunu kırıp maçı kendi istediğin tempoya çekiyorsun."),
            r("Kenetlenmiş ekipçi", "🤝", "#F6DDD3", "%10", "Bireysel odaklılar", "%13 · Birlikçi", "Dışarıdaki baskıya karşı içerideki dayanışmayı büyütüyorsun."),
            r("Kontra ve hız tehdidi", "🏃", "#F2E2A9", "%10", "Ağır tempolular", "%22 · Hızlı", "Açık alan bulduğunda tek pasla tehlike yaratıyorsun."),
            r("Sabırla bekleyen avcı", "⏳", "#D5E6EE", "%10", "Sabırsız tipler", "%17 · Sabırlı", "Dakikalar ilerledikçe rakibin sabırsızlığından faydalanıyorsun."),
            r("Skoru koruyan sigorta", "🔒", "#D9E8D4", "%10", "Dağınık tipler", "%15 · Sağlam", "Üstünlüğü aldıktan sonra oyunu kilitlemeyi biliyorsun."),
            r("Yolculuk ruhu taşıyan", "🚌", "#F6DDD3", "%10", "Evde izleyenler", "%18 · Sosyal", "Deplasman atmosferinin, yolculuğun ve o günkü hikâyenin tadını çıkarıyorsun.")
        ]
    },
    {
        id: "spor-espor-ve-refleks-tarzin-ne",
        title: "Refleks ve rekabette hangi oyuncusun?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🎮",
        bannerColor: "#E8DDF2",
        duration: "2 dk",
        trending: false,
        desc: "Hızlı karar ve odak gerektiren rekabette soğukkanlı mı kalıyorsun, takımı mı yönlendiriyorsun yoksa yaratıcı mı oynuyorsun?",
        questions: [
            q("Kritik bir anda saniyeler içinde karar vermen gerekiyor.", "En mantıklı ve güvenli hamleyi seçerim.", "Hızlı içgüdü ve refleksle vururum.", "Takımın genel durumunu okuyup yönlendiririm.", "Beklenmedik, yaratıcı bir şey denerim."),
            q("Seri kayıplar geldiğinde tepkin?", "Kısa bir mola alıp kafamı sıfırlarım.", "Daha fazla odaklanıp toparlamaya çalışırım.", "İletişimi sadeleştirip hatayı bulurum.", "Baskıyı üstümden atmak için farklı bir yol denerim."),
            q("Rekabette seni en çok besleyen şey?", "Odak, zamanlama ve doğru karar.", "Hız ve yüksek tempo.", "İletişim ve takım koordinasyonu.", "Zor anlarda soğukkanlı kalabilmek."),
            q("Baskı arttığında elin/zihnin nasıl tepki verir?", "Daha net ve odaklanmış hale gelir.", "Heyecanlanır ama hızlanır.", "Sakin kalmaya çalışırım.", "Bazen fazla acele edebilirim."),
            q("Birlikte oynadığın ekipte nasıl birisin?", "Güvenilir, sakin ve dengeli.", "Hızlı, hareketli ve atak.", "İletişimi kuran ve toparlayan.", "Fikir ve farklı çözüm üreten."),
            q("Hata yaptığında ilk düşüncen?", "Nerede geciktim veya neyi yanlış okudum?", "Hemen bir sonraki pozisyona odaklanmalıyım.", "Takımı nasıl etkileyecek?", "Sorun değil, devam."),
            q("Uzun seanslarda verimin nasıl?", "Düzenli ve kontrollü tutarım.", "Enerjiye göre dalgalanabilir.", "Ekip enerjisiyle yükselir.", "Mola verince tazelenirim."),
            q("Rakibi çözerken en çok neye bakarsın?", "Alışkanlıklarına ve tekrarlarına.", "Hızına ve boşluklarına.", "Takım içi koordinasyonuna.", "Beklenmedik anlarına."),
            q("Kazanmanın en tatmin edici anı?", "Doğru plan ve soğukkanlılıkla bitirmek.", "Sıkı bir çekişmeden üstün çıkmak.", "Takımla birlikte temiz bir iş çıkarmak.", "Zor pozisyonu çevirmek."),
            q("Rekabet tarzın hangisine yakın?", "Soğukkanlı ve hesaplı.", "Hızlı ve refleksli.", "İletişimci ve toparlayıcı.", "Yaratıcı ve esnek.")
        ],
        results: {
            A: r("Soğukkanlı hesapçı", "🧠", "#D5E6EE", "%26", "Hızlı ve atak isimler", "%15 · Soğukkanlı", "Panik yapmadan pozisyonu okuyup doğru hamleyi seçiyorsun."),
            B: r("Hızlı refleks oyuncusu", "⚡", "#F6D5D0", "%25", "Sabırlı ve dengeli tipler", "%27 · Refleksli", "Anlık tepki, tempo ve hızlı karar senin güçlü yanın."),
            C: r("Koordinasyon ve iletişim lideri", "🎧", "#F2E2A9", "%25", "Uyumlu takım arkadaşları", "%16 · İletişimci", "Bilgiyi paylaşan, zamanlamayı kuran ve ekibi toparlayan kişi."),
            D: r("Yaratıcı ve esnek joker", "🃏", "#E8DDF2", "%24", "Sistematik isimler", "%21 · Yaratıcı", "Kalıpların dışına çıkıp zor anlarda farklı çözümler üretiyorsun.")
        },
        extendedResults: [
            r("Soğukkanlı hesapçı", "🧠", "#D5E6EE", "%10", "Hızlı ve atak isimler", "%15 · Soğukkanlı", "Panik yapmadan pozisyonu okuyup doğru hamleyi seçiyorsun."),
            r("Hızlı refleks oyuncusu", "⚡", "#F6D5D0", "%10", "Sabırlı ve dengeli tipler", "%27 · Refleksli", "Anlık tepki, tempo ve hızlı karar senin güçlü yanın."),
            r("Koordinasyon ve iletişim lideri", "🎧", "#F2E2A9", "%10", "Uyumlu takım arkadaşları", "%16 · İletişimci", "Bilgiyi paylaşan, zamanlamayı kuran ve ekibi toparlayan kişi."),
            r("Yaratıcı ve esnek joker", "🃏", "#E8DDF2", "%10", "Sistematik isimler", "%21 · Yaratıcı", "Kalıpların dışına çıkıp zor anlarda farklı çözümler üretiyorsun."),
            r("Son an kurtarıcısı", "🎯", "#D9E8D4", "%10", "Soğukkanlı ekipler", "%19 · Odaklı", "Süre ve baskı daralırken odaklanıp kritik hamleyi yapıyorsun."),
            r("Alışkanlık okuyucu", "🔎", "#D5E6EE", "%10", "Spontane tipler", "%17 · Gözlemci", "Rakibin tekrarlarını ve açıklarını fark edip ona göre oynuyorsun."),
            r("Mola & sıfırlama ustası", "⏸️", "#F6DDD3", "%10", "Ara vermeden zorlayanlar", "%12 · Kontrollü", "Tempo düştüğünde veya kafa karıştığında kısa bir sıfırlama alıyorsun."),
            r("Yüksek odak keskin nişancı", "🏹", "#F2E2A9", "%10", "Dağınık dikkatliler", "%14 · Odaklı", "Doğru anı bekleyip tek ve net bir vuruşla işi bağlıyorsun."),
            r("Takım morali dengeleyici", "🤝", "#D9E8D4", "%10", "Gergin ortamlar", "%13 · Yapıcı", "Kaybederken bile ekibin dağılmaması için dengeli kalıyorsun."),
            r("Dinamik tempo kurucu", "🚀", "#F6D5D0", "%10", "Yavaş başlayanlar", "%23 · Tempolu", "Maçın veya setin temposunu yukarı çekip rakibi zorluyorsun.")
        ]
    },
    {
        id: "spor-kisisel-olimpiyat-ruhu-ne",
        title: "Olimpiyat ruhunda hangi disiplinsin?",
        category: "spor",
        categoryLabel: "Spor",
        emoji: "🥇",
        bannerColor: "#F2E2A9",
        duration: "2 dk",
        trending: false,
        desc: "Tek bir patlayıcı an mı, uzun soluklu dayanıklılık mı, hassas denge mi yoksa stratejik güç mü?",
        questions: [
            q("Büyük bir sahnede seni en çok ne heyecanlandırır?", "Tek bir anın kusursuz ve unutulmaz olması.", "Uzun ve zorlu bir mesafeyi sabırla tamamlamak.", "Denge, zarafet ve yüksek kontrol.", "Güç, hazırlık ve stratejik hamle."),
            q("Hazırlık sürecinde seni ayakta tutan şey?", "Büyük hedefe odaklanmak.", "Her gün biraz daha ileri gitmek.", "Detayları ve tekniği oturtmak.", "Disiplin ve kararlılık."),
            q("Beklenmedik rüzgâr veya şart değişiminde?", "Hızlı uyum sağlarım.", "Sabırla ritmimi korurum.", "Dengemi bozmadan devam ederim.", "Yeni bir strateji kurarım."),
            q("Sence en etkileyici başarı hangisi?", "Saniyelerle ölçülen keskin bir üstünlük.", "Saatlerce süren emeğin karşılığı.", "Hatasız ve kontrollü bir performans.", "Zorlu şartta akıllı bir zafer."),
            q("Büyük an öncesi son nefes?", "Tam odak ve kararlılık.", "Sakin ve ritmik nefes.", "Denge ve merkezlenme.", "Güven ve hazır olma hissi."),
            q("Sporun en saf hali sence nerede?", "İnsanın kendi sınırıyla yüzleştiği yerde.", "Azim ve dayanıklılıkta.", "Kontrol ve estetikte.", "Emek ve saygıda."),
            q("Kaybettiğinde veya geride kaldığında?", "Bir sonraki denemeye bilenirim.", "Sabırla ve yılmadan devam ederim.", "Nerede bozulduğunu incelerim.", "Başımı dik tutup saygımı korurum."),
            q("İzlediğinde seni en çok etkileyen branş?", "Atletizm / sprint / atlamalar.", "Maraton / bisiklet / kürek.", "Jimnastik / dalış / denge.", "Halter / güreş / strateji sporları."),
            q("Hedefe giden yolda en büyük gücün?", "Odak ve cesaret.", "Dayanıklılık ve sabır.", "Denge ve kontrol.", "Disiplin ve akıl."),
            q("Olimpiyat ruhu sende ne anlama geliyor?", "Sınırları zorlamak ve emek vermek.", "Vazgeçmeden ilerlemek.", "En iyi halini ortaya koymak.", "Saygı, emek ve mücadele.")
        ],
        results: {
            A: r("Sprint & patlayıcı an ruhu", "⚡", "#F6D5D0", "%26", "Sabırlı dayanıklılar", "%24 · Patlayıcı", "Tek bir anda tüm odağını ve hızını ortaya koymayı seviyorsun."),
            B: r("Maraton & dayanıklılık ruhu", "🏃", "#D9E8D4", "%25", "Aceleci tipler", "%11 · Dayanıklı", "Uzun mesafede pes etmeden, sabırla ve istikrarla ilerliyorsun."),
            C: r("Denge & kontrol ustası", "⚖️", "#D5E6EE", "%25", "Dağınık tempolular", "%13 · Kontrollü", "Beden, zihin ve zamanlama dengesini kusursuz kurmaya çalışıyorsun."),
            D: r("Güç & strateji ruhu", "🏅", "#F2E2A9", "%24", "Dengesiz yaklaşımlar", "%19 · Stratejik", "Hazırlık, güç ve doğru hamleyle sonuca gitmeyi önemsiyorsun.")
        },
        extendedResults: [
            r("Sprint & patlayıcı an ruhu", "⚡", "#F6D5D0", "%10", "Sabırlı dayanıklılar", "%24 · Patlayıcı", "Tek bir anda tüm odağını ve hızını ortaya koymayı seviyorsun."),
            r("Maraton & dayanıklılık ruhu", "🏃", "#D9E8D4", "%10", "Aceleci tipler", "%11 · Dayanıklı", "Uzun mesafede pes etmeden, sabırla ve istikrarla ilerliyorsun."),
            r("Denge & kontrol ustası", "⚖️", "#D5E6EE", "%10", "Dağınık tempolular", "%13 · Kontrollü", "Beden, zihin ve zamanlama dengesini kusursuz kurmaya çalışıyorsun."),
            r("Güç & strateji ruhu", "🏅", "#F2E2A9", "%10", "Dengesiz yaklaşımlar", "%19 · Stratejik", "Hazırlık, güç ve doğru hamleyle sonuca gitmeyi önemsiyorsun."),
            r("Kürek & ritim uyumu", "🚣", "#D5E6EE", "%10", "Kopuk tempolar", "%12 · Ritmik", "Akıcı, düzenli ve uyumlu bir ritimle yol alıyorsun."),
            r("Atlama & cesaret ruhu", "🦅", "#F6DDD3", "%10", "Temkinli tipler", "%25 · Cesur", "Doğru sıçrama noktasını bulup cesurca ileri atılıyorsun."),
            r("Hassas hedef odakçısı", "🎯", "#E8DDF2", "%10", "Gürültülü ortamlar", "%10 · Odaklı", "Dışarıdaki her şeyi susturup tek bir hedefe kilitleniyorsun."),
            r("Uzun soluklu emekçi", "🌱", "#D9E8D4", "%10", "Kısa vadeli tipler", "%12 · Emekçi", "Yıllara yayılan emeğin ve sabrın değerini biliyorsun."),
            r("Soğukkanlı finalci", "🧊", "#F2E2A9", "%10", "Heyecanlı tipler", "%15 · Soğukkanlı", "Büyük sahnede bile soğukkanlılığını ve duruşunu koruyorsun."),
            r("Sportmenlik elçisi", "🕊️", "#D5E6EE", "%10", "Aşırı hırslılar", "%9 · Sportmen", "Rekabetin içinde centilmenliği, emeği ve saygıyı öne çıkarıyorsun.")
        ]
    },
{
        id: "haceroglu-ailesi-hangi-uyesin",
        title: "Hangi Haceroğlu Ailesi Üyesisin?",
        desc: "Sülale meclisi toplandı! Sabrın, enerjin, çalışkanlığın ya da sert çıkışlarınla Haceroğlu soyadının hangi karakterine denk düşüyorsun?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🏛️",
        bannerColor: "#B388FF",
        duration: "3 dk",
        trending: false,
        questions: [
            {
                text: "Aile kalabalık toplandığında ortamdaki enerji bir anda nasıl değişiyor?",
                options: [
                    { text: "Lafı dolandırmadan, siniri tepesinde net ve sert bir çıkış yapar.", type: "A" },
                    { text: "Köşede sessizce oturur, gözlemler ve ancak gerekiyorsa konuşur.", type: "B" },
                    { text: "Adabın, ölçünün ve eski düzenin bozulmaması için hatırlatma yapar.", type: "C" },
                    { text: "Bir anda herkesi harekete geçirir, müziği veya şamatayı başlatır.", type: "D" },
                    { text: "Otururken bile aklındaki işi, yarım kalan düzeni hesaplar.", type: "E" },
                    { text: "Herkesin halini hatırını sorar, ortamı yumuşatıp gülümsetir.", type: "F" },
                    { text: "Herkes oturmadan önce çayını, sofrasını, eksiklerini tek tek toparlar.", type: "G" }
                ]
            },
            {
                text: "Sülalede biri mantıksız bir bahane uydurduğunda ilk tepkin ne olur?",
                options: [
                    { text: "Hiç uzatmam, dosdoğru yüzüne söylerim; sabır sınırımı zorlamasın.", type: "A" },
                    { text: "Sesimi çıkarmam ama içimden 'tamam, uğraşmaya değmez' der geçerim.", type: "B" },
                    { text: "Sözün ağırlığına ve büyüklük-küçüklük sırasına dikkat çekerek düzeltirim.", type: "C" },
                    { text: "Konuyu alaya vurur, işin absürtlüğünü ortaya çıkarıp havayı değiştiririm.", type: "D" },
                    { text: "Bahaneye vakit kaybetmem, 'neyse, ben hallederim' deyip işe koyulurum.", type: "E" },
                    { text: "Kalbi kırılmasın diye tatlı dille doğrusunu anlatmaya çalışırım.", type: "F" },
                    { text: "Yıllardır herkesin nazını çektiğim için içime atar, yine de kırgınlık belli etmem.", type: "G" }
                ]
            },
            {
                text: "Hafta sonu sabahı hiç planın yokken seni en çok ne tarif eder?",
                options: [
                    { text: "Biri canımı sıkarsa gün boyu gergin gezebileceğim tetikte bir mod.", type: "A" },
                    { text: "Gürültüden uzak, kendi halinde, kimseye hesap vermeyen sakin bir akış.", type: "B" },
                    { text: "Erken kalkıp düzeni bozmadan, gelenek ve alışkanlıklara sadık bir gün.", type: "C" },
                    { text: "Evde duramayıp aniden yeni fikir veya çılgın bir plan patlatmak.", type: "D" },
                    { text: "Boş durmayı sevmediğim için birikmiş işleri tek tek bitirme telaşı.", type: "E" },
                    { text: "Sevdiklerimi arayıp hal hatır sormak, sıcak bir sohbet kurmak.", type: "F" },
                    { text: "Evin, mutfağın ve etrafındakilerin konforu için görünmez bir koşturma.", type: "G" }
                ]
            },
            {
                text: "Bir işte aksilik çıktığında çözüm tarzın hangisine daha yakın?",
                options: [
                    { text: "Sorunu bizzat kırıp dökercesine bastırır, kimsenin lafını dinlemem.", type: "A" },
                    { text: "Acele etmem, ortalık durulana kadar bekler, en sade yolu seçerim.", type: "B" },
                    { text: "Kuralına, usulüne ve çizgiye uygun hareket edip çizgiden çıkmam.", type: "C" },
                    { text: "Kimsenin aklına gelmeyen, biraz deli işi ama işe yarayan bir hamle yaparım.", type: "D" },
                    { text: "Kolları sıvar, gece gündüz demeden o işi bitirene kadar uğraşırım.", type: "E" },
                    { text: "Kırıcı olmadan, orta yolu bularak herkesi yatıştırmaya çalışırım.", type: "F" },
                    { text: "Kendi yorgunluğumu saymadan başkalarının yükünü de omuzlarım.", type: "G" }
                ]
            },
            {
                text: "Sülale içinde sana takılan bir lakap olsaydı hangisi daha yakışırdı?",
                options: [
                    { text: "Barut Fıçısı — Kıvılcımı görünce anında parlayan.", type: "A" },
                    { text: "Sessiz Liman — Fırtınada bile yerinden kıpırdamayan.", type: "B" },
                    { text: "Eski Toprak — Çizgisinden ve değerlerinden ödün vermeyen.", type: "C" },
                    { text: "Dinamo — Durduğu yerde bile elektrik üreten.", type: "D" },
                    { text: "Arı — Dinlenmeyi unutup sürekli üreten.", type: "E" },
                    { text: "Yumuşak Kalp — Sertliğe karşı şefkatle duran.", type: "F" },
                    { text: "Emekçi Çınar — Kökü en derinde, gölgesi herkese yeten.", type: "G" }
                ]
            },
            {
                text: "Kalabalık bir sofrada işler karıştığında nerede durursun?",
                options: [
                    { text: "Sesi en yüksek çıkan benim; 'yeter artık' diyerek masayı hizaya sokarım.", type: "A" },
                    { text: "Kenarda durur, tartışma bitene kadar tek kelime etmem.", type: "B" },
                    { text: "Sofra adabına ve saygıya aykırı bir şey varsa anında uyarırım.", type: "C" },
                    { text: "Ortaya saçma ama güldüren bir espri atıp tansiyonu düşürürüm.", type: "D" },
                    { text: "Eksik tabak, kalan iş varsa hiç oturmadan toparlamaya girişirim.", type: "E" },
                    { text: "Herkesin önünde tabağı var mı, keyfi yerinde mi diye kontrol ederim.", type: "F" },
                    { text: "Yemeği hazırlayan da, servis eden de, en son toplayan da ben olurum.", type: "G" }
                ]
            },
            {
                text: "Sana 'çok değişmişsin' denseler en çok hangisi seni şaşırtmaz?",
                options: [
                    { text: "'Hâlâ aynı sertliktesin, hiç alttan almıyorsun.'", type: "A" },
                    { text: "'Hâlâ o kadar sessiz ve kendi halindesin ki varlığını unutuyoruz.'", type: "B" },
                    { text: "'Hâlâ eski kafanı, prensiplerini ve çizgini koruyorsun.'", type: "C" },
                    { text: "'Hâlâ ne yapacağın belli değil, tam bir çılgınsın.'", type: "D" },
                    { text: "'Hâlâ kendini yoracak kadar çok çalışıyorsun.'", type: "E" },
                    { text: "'Hâlâ herkese karşı bu kadar iyi kalpli ve sakin kalabiliyorsun.'", type: "F" },
                    { text: "'Hâlâ herkes için bu kadar emek veriyorsun.'", type: "G" }
                ]
            },
            {
                text: "Biri senden acil bir yardım istediğinde ilk refleksin ne olur?",
                options: [
                    { text: "Üslubu tersse anında terslerim; ama iş ciddiyse sertçe el atarım.", type: "A" },
                    { text: "Sakin sakin dinler, yapabileceğim bir şeyse sessizce hallederim.", type: "B" },
                    { text: "Doğruysa, hakkaniyetliyse ve ölçülüyse arkalarında dururum.", type: "C" },
                    { text: "Heyecanla atlar, işi eğlenceli bir maceraya çeviririm.", type: "D" },
                    { text: "Hemen plan yapıp işi en hızlı ve eksiksiz şekilde bitirmeye odaklanırım.", type: "E" },
                    { text: "İçtenlikle sarılır, moral verir ve elimden geleni sevgiyle yaparım.", type: "F" },
                    { text: "Kendi işimi bir kenara bırakıp koşulsuz emeğimi ortaya koyarım.", type: "G" }
                ]
            },
            {
                text: "Hayatta seni en çok ne çileden çıkarır?",
                options: [
                    { text: "Saygısızlık, ukalalık ve üzerime gelinmesi.", type: "A" },
                    { text: "Boş gürültü, lüzumsuz polemik ve acelecilik.", type: "B" },
                    { text: "Ölçüsüzlük, ciddiyetsizlik ve değerlerin hiçe sayılması.", type: "C" },
                    { text: "Sıkıcılık, rutin ve 'olmaz, yapılmaz' denmesi.", type: "D" },
                    { text: "Tembellik, savsaklama ve işlerin yarım bırakılması.", type: "E" },
                    { text: "Kabalık, kırıcılık ve insanların birbirini üzmesi.", type: "F" },
                    { text: "Emeğin görülmemesi ve fedakârlığın hafife alınması.", type: "G" }
                ]
            },
            {
                text: "Aile albümünde seni anlatan kare hangisi olurdu?",
                options: [
                    { text: "Kaşları çatık, duruşu net, kimsenin şaka kaldıramayacağı bir an.", type: "A" },
                    { text: "Kalabalığın kenarında, hafif tebessümle uzaklara bakan bir kare.", type: "B" },
                    { text: "Vakurlu, ağırbaşlı, sözü dinlenen bir duruş.", type: "C" },
                    { text: "Tam hareket anında yakalanmış, enerjisi kadrajdan taşan bir poz.", type: "D" },
                    { text: "Bir işin ucundan tutarken çekilmiş, odaklanmış bir an.", type: "E" },
                    { text: "Kucaklaşırken ya da içten gülerken yakalanmış sıcak bir kare.", type: "F" },
                    { text: "Herkes sofradayken ayakta hizmet eden, en büyük emeğin sahibi kare.", type: "G" }
                ]
            },
            {
                text: "Sinirlendiğinde ses tonun ve tavrın nasıl şekillenir?",
                options: [
                    { text: "Yüksek, keskin ve doğrudan; lafı eğip bükmem.", type: "A" },
                    { text: "Daha da az konuşurum; suskunluğum en net cevabımdır.", type: "B" },
                    { text: "Sert ama ilkeli; sınırları çizer, ciddiyeti elden bırakmam.", type: "C" },
                    { text: "Hızlı ve hareketli; ya patlarım ya da anında başka bir şeye geçerim.", type: "D" },
                    { text: "Sabırsız ve odaklı; sinirimi işi bitirerek atarım.", type: "E" },
                    { text: "Kırılırım ama kin tutmam; kısa sürede yumuşarım.", type: "F" },
                    { text: "İçimde fırtına kopsa da dışarıya olabildiğince yansıtmamaya çalışırım.", type: "G" }
                ]
            },
            {
                text: "Haceroğlu sülalesinde senin yerin en çok hangisiyle özetlenir?",
                options: [
                    { text: "Sert rüzgârı estiren, kimseye eyvallahı olmayan o ateşli damar.", type: "A" },
                    { text: "Sakinliğiyle denge kuran, kendi dünyasında sağlam duran kişi.", type: "B" },
                    { text: "Muhafazakâr duruşu ve prensipleriyle kökleri hatırlatan kişi.", type: "C" },
                    { text: "Enerjisi ve çılgınlığıyla aileye renk ve hareket katan kişi.", type: "D" },
                    { text: "Çalışkanlığıyla işleri yürüten, durmayı bilmeyen üretken kişi.", type: "E" },
                    { text: "Sakinliği ve sevecenliğiyle kalpleri ısıtan kişi.", type: "F" },
                    { text: "Ailenin en büyüğü olarak en çok emeği veren, yükü sırtlayan kişi.", type: "G" }
                ]
            }
        ],
        results: {
            A: {
                title: "ADEM",
                emoji: "⚡",
                rarity: "%14 · Sert Rüzgâr",
                cardColor: "#FF5D8F",
                bestMatch: "Sabırlı bir dinleyici",
                toxicLevel: "Yüksek voltaj — anında parlar",
                desc: "Haceroğlu testinde ADEM çıktın! Agresif, keskin ve lafını esirgemeyen tavrınla ortamın tansiyonunu saniyede yükseltiyorsun. Senin yanında dolambaçlı cümleler sökmez; neyse o, dosdoğru ve sert şekilde söylenir."
            },
            B: {
                title: "EROL",
                emoji: "🍃",
                rarity: "%15 · Sessiz Denge",
                cardColor: "#7BE0AD",
                bestMatch: "Gürültü sevmeyen huzurlu ortamlar",
                toxicLevel: "Düşük — sessizliğiyle yetinir",
                desc: "Haceroğlu testinde EROL çıktın! Daha sessiz, sakin ve kendi halinde duruşunla kalabalığın ortasında bile kendi dingin alanını koruyorsun. Her şeye atlamak yerine önce izliyor, doğru anı bekliyorsun."
            },
            C: {
                title: "MEHMET EMİN",
                emoji: "🧭",
                rarity: "%14 · Muhafazakâr Çizgi",
                cardColor: "#FF9F1C",
                bestMatch: "Ölçülü ve saygılı sohbetler",
                toxicLevel: "Orta — kural ve çizgi hassasiyeti",
                desc: "Haceroğlu testinde MEHMET EMİN çıktın! Muhafazakâr bakış açın, yerleşik değerlere bağlılığın ve ölçülü duruşunla öne çıkıyorsun. Rastgele savrulmak yerine köklerin, adabın ve sağlam duruşun rehberliğinde ilerliyorsun."
            },
            D: {
                title: "FİLİZ",
                emoji: "🌪️",
                rarity: "%15 · Çılgın Enerji",
                cardColor: "#B388FF",
                bestMatch: "Sürprizlere açık neşeli kadro",
                toxicLevel: "Sürprizli — aniden yön değiştirir",
                desc: "Haceroğlu testinde FİLİZ çıktın! Enerjik, hareketli ve çılgın çıkışlarınla durgunluğu hiç sevmiyorsun. Ortama girdiğin an tempo değişiyor; sıradan bir gün bile senin elinde bambaşka bir hikâyeye dönüşüyor."
            },
            E: {
                title: "ŞAHESTE",
                emoji: "🛠️",
                rarity: "%14 · Çalışkan Ruha Sahip",
                cardColor: "#3A86FF",
                bestMatch: "Üretken ve sözünün eri ekipler",
                toxicLevel: "Düşük — iş bitirici odaklı",
                desc: "Haceroğlu testinde ŞAHESTE çıktın! Çalışkanlığın, sorumluluk bilincin ve işleri yarım bırakmayan yapınla dikkat çekiyorsun. Laf kalabalığı yerine icraatı seçiyor, elini taşın altına koymaktan çekinmiyorsun."
            },
            F: {
                title: "ŞAHENDER",
                emoji: "🌻",
                rarity: "%14 · Sakin & Sevecen",
                cardColor: "#C6FF3D",
                bestMatch: "Sıcak ve samimi aile buluşmaları",
                toxicLevel: "Çok düşük — kalbi yumuşak",
                desc: "Haceroğlu testinde ŞAHENDER çıktın! Sakin, sevecen ve gönül almayı bilen yapınla çevrendekilere güven ve sıcaklık veriyorsun. Sertlik yerine anlayışla yaklaşan, tatlı diliyle ortamdaki düğümleri çözen taraf sensin."
            },
            G: {
                title: "EMİNE",
                emoji: "👑",
                rarity: "%14 · En Büyük Emek",
                cardColor: "#FFF3B0",
                bestMatch: "Emeğin kıymetini bilen herkes",
                toxicLevel: "Koruyucu — fedakârlık ağır basar",
                desc: "Haceroğlu testinde EMİNE çıktın! Ailenin en büyüğü olarak en çok emeği veren, herkesin yükünü sahiplenen ve görünmez fedakârlıklarla düzeni ayakta tutan o büyük emektar duruşunu temsil ediyorsun."
            }
        }
    },


    // ==========================================
    // DİĞER MEVCUT TESTLER (GENİŞLETİLMİŞ SONUÇ HAVUZLU)
    // ==========================================
    {
        id: "mutfak-esyasi",
        title: "Hangi mutfak eşyasısın?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🫖",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: true,
        desc: "Kişilik testi değil. Mutfak dolabında dursan nerede durduğuna bakıyoruz.",
        questions: [
            q("Arkadaş grubunda genelde senin rolün ne?", "Ortamı ısıtan, herkesi bir araya getiren benim.", "Köşede sessizce dururum. Ama iş bana kalınca herkes bana koşar.", "En ufak şeye parlarım, iki dakika sonra unuturum.", "Herkesin derdini dinlerim, kendiminkini biriktiririm."),
            q("Sabah uyanınca ilk on beş dakika nasıl geçiyor?", "Önce çay ya da kahve. O olmadan sistem açılmıyor.", "Kendime gelmem kırk dakika sürer. Kimse konuşmasın.", "Enerjim hemen açılır, güne hızlı başlarım.", "Alarmı altı kere erteler, son dakika evden fırlarım."),
            q("Stres altında nasıl davranırsın?", "İçimden kaynarım ama dışarıdan pek belli etmem.", "Donarım. Üstüme gelinmesini sevmem.", "Tıslarım. Yaklaşan yanar.", "Her şeyi tek başıma halletmeye çalışırım ve çok yorulurum."),
            q("Evine beklenmedik misafir geldi.", "Hemen çayı koyarım, ne varsa ortaya çıkarırım.", "Kapıyı açarım, sohbet uzarsa bir bahaneyle odama çekilirim.", "Önce evin halinden sinirlenirim. Sonra geçer, güleriz.", "Dolaptan bir şeyler bulurum. Hep bir şey bulunuyor."),
            q("Hafta sonu planın nedir?", "Birkaç kişiyi toplayıp uzun bir muhabbet.", "Evde, kimseye haber vermeden dinlenmek.", "O gün canım ne isterse. Plan yoktur.", "Başkalarının işlerine yardım ederim, kendime vakit kalmaz."),
            q("Biri sana kırıcı bir şey söyledi.", "Bir süre içime atarım, sonra çayını koyarım.", "Cevap vermem. Bir daha da konuşmam.", "Anında patlarım, beş dakika sonra unuturum.", "Ona haksızlık ettiğimi düşünüp özür dilerim."),
            q("Alışveriş tarzın nasıl?", "Bildiğim markalar, bildiğim yerler.", "Bir kere alırım, yıllarca kullanırım.", "Canım çekti mi alırım. İndirim görünce hemen.", "Lazım olur diye üç tane alırım."),
            q("Arkadaşların seni nasıl anlatır?", "Evin annesi gibi.", "Az konuşur ama dediği olur.", "Enerjisi bitmez. Ama dikkat et.", "Çantasında her şey vardır."),
            q("Seni en çok ne yoruyor?", "Yalnız kalmak.", "Kalabalık.", "Beklemek.", "Karar vermek."),
            q("İdeal akşam nasıl geçer?", "Çay, sohbet, kalabalık bir sofra.", "Film, battaniye, telefon kapalı.", "Bir anda çıkılan plansız bir gece.", "Herkes gittikten sonra sessiz bir toparlanma.")
        ],
        results: {
            A: r("Emektar çaydanlık", "🫖", "#FF9F1C", "%31", "İnce belli bardak", "%12 · Sıcakkanlı", "Geç ısınırsın ama bir kere demlendin mi herkes etrafına toplanır."),
            B: r("Sadece misafire çıkan airfryer", "🍟", "#3A86FF", "%22", "Patates dilimleyici", "%28 · Seçici", "Enerjini önemli anlara saklar, devreye girince işi bitirirsin."),
            C: r("Düdüklü tencere", "♨️", "#FF5D8F", "%27", "Tahta kaşık", "%74 · Patlamaya yakın", "Sabrın dolana kadar sakin, kapağı atınca mahalle duyar."),
            D: r("Çekmecedeki poşet dolu poşet", "🛍️", "#B388FF", "%20", "Mutfak makası", "%15 · Kurtarıcı", "Dışarıdan dağınık görünürsün ama her duruma yedek çözümün var.")
        },
        extendedResults: [
            r("Emektar çaydanlık", "🫖", "#FF9F1C", "%11", "İnce belli bardak", "%12 · Sıcakkanlı", "Geç ısınırsın ama bir kere demlendin mi herkes etrafına toplanır."),
            r("Sadece misafire çıkan airfryer", "🍟", "#3A86FF", "%10", "Patates dilimleyici", "%28 · Seçici", "Enerjini önemli anlara saklar, devreye girince işi bitirirsin."),
            r("Düdüklü tencere", "♨️", "#FF5D8F", "%10", "Tahta kaşık", "%74 · Patlamaya yakın", "Sabrın dolana kadar sakin, kapağı atınca mahalle duyar."),
            r("Çekmecedeki poşet dolu poşet", "🛍️", "#B388FF", "%10", "Mutfak makası", "%15 · Kurtarıcı", "Dışarıdan dağınık görünürsün ama her duruma yedek çözümün var."),
            r("Keskin şef bıçağı", "🔪", "#3A86FF", "%10", "Kesme tahtası", "%41 · Net", "Doğrudan, keskin ve işi uzatmadan çözen karakter."),
            r("İnce belli çay bardağı", "🥤", "#C6FF3D", "%10", "Emektar çaydanlık", "%10 · Zarif", "Küçük detaylarla keyif veren, sıcak ve samimi."),
            r("Rende", "🧀", "#FF9F1C", "%10", "Makarna süzgeci", "%36 · Detaycı", "Her şeyi en ince ayrıntısına kadar parçalayıp inceliyorsun."),
            r("Tost makinesi", "🥪", "#7BE0AD", "%10", "Kaşar ve sucuk", "%18 · Pratik", "Hızlı, doyurucu ve çoğu durumda kurtarıcı."),
            r("Mutfak zamanlayıcısı", "⏱️", "#3A86FF", "%9", "Planlı biri", "%20 · Dakik", "Süre, sıra ve zamanlama senin için önemli."),
            r("Tezgah üstü kahve makinesi", "☕", "#B388FF", "%10", "Uykulu sabahlar", "%23 · Enerjik", "Günün açılışını yapan, insanı kendine getiren parça.")
        ]
    },
    {
        id: "oyun-oyuncu-tipi",
        title: "Takımdaki hangi oyuncu tipisin?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "🕹️",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: true,
        desc: "Maç kaybedilince suçu pinge mi atıyorsun, yoksa sessizce takımı mı taşıyorsun?",
        questions: [
            q("Maçın üçüncü dakikasında takım arkadaşın çok basit bir hata yaptı. Tepkin ne?", "Mikrofonu açıp derin bir nefes veririm.", "Bir şey demem, kendi oyunuma bakarım.", "Hemen chat'e taktik ve pozisyon dersi yazarım.", "Gülüp geçerim, eğlenmeye girmişim."),
            q("Öldün ya da kaybettin. İlk bahanen hangisi olur?", "\"Abi ping girdi, bastım algılamadı!\"", "\"Benim hatamdı, bir dahakine.\"", "\"Kimse arkamda durmadı, tek kaldım.\"", "\"Elim kaydı, mouse takıldı.\""),
            q("Oyun tarzını en iyi hangisi anlatır?", "Gözüm kara dalarım, ya şov ya ilk ben.", "Haritayı okurum, objektifleri toplarım.", "Herkesi yönetmeye çalışırım, kaptanlık bende.", "En saçma karakteri seçip garip şeyler denerim."),
            q("Maç başlamadan önce ne yaparsın?", "Müziği açıp kendimi hazırlarım.", "Haritaya ve takım dizilimine bakarım.", "Herkese rolünü yazarım.", "Karakterin kıyafetini seçmek on dakika sürer."),
            q("Takımdaki biri sürekli ölüyor.", "Ben taşırım, sorun yok.", "Onu korumak için pozisyon değiştiririm.", "Ne yapması gerektiğini madde madde yazarım.", "Ona emote atıp moral veririm."),
            q("Skor 1-9. Maç kaybedilmek üzere.", "Son bir şov için dalarım.", "Planı değiştirip hasarı azaltmaya bakarım.", "Mola isteyip strateji toplantısı yaparım.", "Artık saçmalama zamanı, bambaşka bir şey denerim."),
            q("Rakip seni trollüyor.", "Hemen karşılık veririm.", "Sakin kalıp oyuna devam ederim.", "Not alıp raporlarım.", "Gülerim, ona da bir ayar çekerim."),
            q("Gece ikide rank maçı açıldı.", "Bir tane daha, bir tane daha.", "Bu kadar yeter, yarın devam.", "Yarının stratejisini yazarım.", "Arkadaşlara bir şaka yaparım, oyun biter."),
            q("Sesli sohbette senin rolün ne?", "Bağıran.", "Susan.", "Anlatan.", "Şaka yapan."),
            q("Maçı kazandınız ama MVP sen değilsin.", "Haksızlık, MVP bende olmalıydı.", "Önemli değil, kazandık.", "Kimin ne yaptığını analiz ederim.", "Sonuç ekranının komik fotoğrafını çekerim.")
        ],
        results: {
            A: r("Ya kahraman ya sıfır", "⚔️", "#FF5D8F", "%29", "Sabırlı support", "%79 · Agresif", "Ortası yok: ya MVP olursun ya da ping bahanesi gelir."),
            B: r("Sessiz görev adamı", "🛡️", "#7BE0AD", "%18", "Agresif ormancı", "%10 · Soğukkanlı", "Sesin çıkmaz ama maçı çeviren hamleler senden gelir."),
            C: r("Koltuk koçu", "📋", "#FF9F1C", "%28", "Söz dinleyen duo", "%68 · Otoriter", "Strateji sende, bazen takımı biraz bunaltıyorsun."),
            D: r("Kaos ve troll", "🤡", "#B388FF", "%25", "Kendin gibi biri", "%52 · Eğlenceli", "Derdin rank değil, unutulmaz saçma anlar.")
        },
        extendedResults: [
            r("Ya kahraman ya sıfır", "⚔️", "#FF5D8F", "%10", "Sabırlı support", "%79 · Agresif", "Ortası yok: ya MVP olursun ya da ping bahanesi gelir."),
            r("Sessiz görev adamı", "🛡️", "#7BE0AD", "%10", "Agresif ormancı", "%10 · Soğukkanlı", "Sesin çıkmaz ama maçı çeviren hamleler senden gelir."),
            r("Koltuk koçu", "📋", "#FF9F1C", "%10", "Söz dinleyen duo", "%68 · Otoriter", "Strateji sende, bazen takımı biraz bunaltıyorsun."),
            r("Kaos ve troll", "🤡", "#B388FF", "%10", "Kendin gibi biri", "%52 · Eğlenceli", "Derdin rank değil, unutulmaz saçma anlar."),
            r("Harita okuyucu", "🗺️", "#3A86FF", "%10", "Hızlı refleksli biri", "%16 · Analitik", "Kim nerede, ne dönüyor, anında fark ediyorsun."),
            r("Son bir el bağımlısı", "🌙", "#C6FF3D", "%10", "Uykucu duo", "%48 · Uykusuz", "\"Son maç\" diyerek saati sabah dörde bağlayan tip."),
            r("Kostüm & skin gurmesi", "🎨", "#B388FF", "%10", "Rahat biri", "%21 · Estetik", "Oyun performansından önce karakterin görünümüne özeniyorsun."),
            r("Moral kaptanı", "📣", "#7BE0AD", "%10", "Hırslı biri", "%12 · Destekçi", "Takım dağılırken bile motivasyonu yüksek tutuyorsun."),
            r("Ping bahane ustası", "📶", "#FF5D8F", "%10", "Sabırlı biri", "%44 · Bahaneci", "Her terslikte ilk suçlu bağlantı ve donanım."),
            r("Soğukkanlı clutch'çı", "🧊", "#3A86FF", "%10", "Coşkulu biri", "%15 · Soğukkanlı", "Herkes paniklerken son anda soğukkanlılıkla işi bitiriyorsun.")
        ]
    },
    {
        id: "sokak-lezzeti",
        title: "Hangi sokak lezzetisin?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🌯",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: true,
        desc: "Gece yarısı acıkanların ilk aklına gelen misin, yoksa sabah koşturmacasının kurtarıcısı mı?",
        questions: [
            q("İnsanlar seni en çok ne zaman arar?", "Gece ikide, dertleşmek ya da eğlenmek için.", "Sabahın köründe, bir yere yetişmeye çalışırken.", "Hafta sonu, kendine ödül vermek istediğinde.", "Her zaman, özel sebep aramadan."),
            q("Kişiliğinin en baskın tarafı hangisi?", "Biraz ağırım, keskinim.", "Pratiğim, hızlıyım, her ortama uyarım.", "Bol malzemeliyim, gösterişliyim.", "Sade ve samimiyim ama bağımlılık yaparım."),
            q("Yanında en iyi ne gider?", "Acı biber turşusu.", "İnce belli bardakta çay.", "Kalabalık bir masa ve sohbet.", "Buz gibi ayran."),
            q("Sofrandan hangisi eksik olmaz?", "Acı sos.", "Taze ekmek.", "Farklı soslar.", "Ayran."),
            q("Yağmurlu bir akşam, ne yaparsın?", "Kapüşonu çekip yürürüm.", "Çay ve sıcak bir şey, ayakta.", "Sıcak bir yerde oturup keyifle.", "Eve gidip sıcak bir şey yaparım."),
            q("Hesap geldi.", "Ben öderim.", "Kim ne yediyse onu öder.", "Eşit bölerim.", "İkram ederim."),
            q("İnsanlar seni nasıl hatırlar?", "Unutulmaz biri olarak.", "Hep orada olan biri olarak.", "Renkli biri olarak.", "Doyuran biri olarak."),
            q("Hızlı mı yoksa yavaş mı yaşarsın?", "Gece yavaş, sabah hiç yok.", "Hep hızlı, yürürken.", "Oturup keyifle, acelem yok.", "Hem hızlı hem doyurucu."),
            q("Bir akşam dışarıdasın. Neresi olsun?", "Gece bir köşede.", "Sabah vapur iskelesi.", "Sahil kenarı, kalabalık.", "Çarşının içi."),
            q("Son lokma nasıl olsun?", "Acı dolu.", "Çıtır çıtır.", "Bol malzemeli.", "Lavaşlı, sıcak.")
        ],
        results: {
            A: r("Gece üçün kokoreçi", "🔥", "#FF5D8F", "%24", "Acı biber turşusu", "%65 · İddialı", "Herkese göre değilsin, gece muhabbetlerinin vazgeçilmezisin."),
            B: r("Sokak simidi", "🥯", "#FF9F1C", "%33", "Üçgen peynir ve çay", "%8 · Samimi", "Günün her saati işe yararsın, iç rahatlatırsın."),
            C: r("Kumpir", "🥔", "#3A86FF", "%20", "Kalabalık sofra", "%30 · Renkli", "İçinde her şey var, her ortama uygun bir hikâyen çıkar."),
            D: r("Lavaş dürüm", "🌯", "#7BE0AD", "%23", "Buz gibi ayran", "%22 · Efsane", "Kötü bir günde ilk akla gelen, alışkanlık yapan klasik.")
        },
        extendedResults: [
            r("Gece üçün kokoreçi", "🔥", "#FF5D8F", "%10", "Acı biber turşusu", "%65 · İddialı", "Herkese göre değilsin, gece muhabbetlerinin vazgeçilmezisin."),
            r("Sokak simidi", "🥯", "#FF9F1C", "%11", "Üçgen peynir ve çay", "%8 · Samimi", "Günün her saati işe yararsın, iç rahatlatırsın."),
            r("Kumpir", "🥔", "#3A86FF", "%10", "Kalabalık sofra", "%30 · Renkli", "İçinde her şey var, her ortama uygun bir hikâyen çıkar."),
            r("Lavaş dürüm", "🌯", "#7BE0AD", "%10", "Buz gibi ayran", "%22 · Efsane", "Kötü bir günde ilk akla gelen, alışkanlık yapan klasik."),
            r("Tantuni", "🥙", "#C6FF3D", "%10", "Limon ve biber", "%26 · Hızlı", "Hızlı, net ve tadı damakta kalan pratik lezzet."),
            r("Islak hamburger", "🍔", "#FF5D8F", "%9", "Gece dönüşü", "%43 · Cesur", "Gece yarısı sürpriz bir şekilde ortaya çıkan efsane."),
            r("Midye tava", "🍤", "#3A86FF", "%10", "Tarator sos", "%24 · Keyifli", "Sahil ve sohbet ortamının neşeli parçası."),
            r("Çiğ köfte dürüm", "🥬", "#7BE0AD", "%10", "Nar ekşisi ve limon", "%19 · Paylaşımcı", "Kalabalık masalarda anında bir araya getiren lezzet."),
            r("Kestane kebap", "🌰", "#FF9F1C", "%9", "Serin akşamlar", "%14 · Nostaljik", "Soğuk havalarda yürüyüşe sıcaklık katan detay."),
            r("Patso sandviç", "🥖", "#B388FF", "%9", "Ketçap mayonez", "%27 · Samimi", "Gösterişsiz, hızlı ve samimi bir klasik.")
        ]
    },
    {
        id: "yesilcam-karakteri",
        title: "Hababam Sınıfı'ndan hangisisin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "🎞️",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Şaban kadar saf mısın, Necmi kadar işbitirici mi, yoksa Hafize Ana gibi dışı sert içi yumuşak mı?",
        questions: [
            q("Hayatta seni en çok ne ileri taşır?", "Sevdiklerim için imkânsızı bile denerim.", "Bir işin yolunu bulurum.", "Başıma ne gelirse güler geçerim.", "Sert dururum ama yalnız bırakmam."),
            q("Büyük bir aksilik çıktı. İlk tepkin?", "Sakin kalıp toparlarım.", "Hemen plan ve yedek plan yaparım.", "Şaşırırım, sonra komediye döner.", "Surat asarım ama korurum."),
            q("Seni tanıyanlar en çok ne der?", "\"Danışılacak biri.\"", "\"Yolunu bulur.\"", "\"Kalbi temiz.\"", "\"Dışı sert içi pamuk.\""),
            q("Arkadaşın derse hazırlıksız geldi.", "Birlikte çalışırız.", "Plan hazırlarım.", "Komik bir şey çıkar, ders biter.", "Önce söylenirim, sonra anlatırım."),
            q("Hoca girdi, kimse susmuyor.", "Yatıştırırım.", "Dışarıdan yönetirim.", "Gülmemek için zor tutarım.", "Susturur, içimden gülerim."),
            q("Arkadaşın para sıkıntısında.", "Elimdekini veririm.", "Birlikte yol buluruz.", "Yanımdakini paylaşırım.", "Kızarım ama destek olurum."),
            q("Yarışma var, sana ne düşer?", "Organizasyon.", "Strateji ve kıvraklık.", "Eğlence ve neşe.", "Gözlem ve müdahale."),
            q("Sana yapılan haksızlığı fark ettin.", "Doğrudan söylerim.", "Haklı çıkarım.", "Önce şaşırırım, sonra savunurum.", "Önce söylenirim, sonra konuşurum."),
            q("En çok hangi cümleyi kurarsın?", "\"Bir yolu vardır.\"", "\"Ben hallederim.\"", "\"Ne olacak ki?\"", "\"Yemeğini yedin mi?\""),
            q("Seni nasıl hatırlarlar?", "Akıl danışılan kişi.", "Çözüm bulan kişi.", "Güldüren kişi.", "Sıcak koruyucu.")
        ],
        results: {
            A: r("Mahmut Hoca", "📚", "#FF9F1C", "%22", "Hafize Ana", "%5 · Bilge", "Sert görünmeye çalışsan da sevdiklerini koruyorsun."),
            B: r("Güdük Necmi", "🧢", "#3A86FF", "%26", "İnek Şaban", "%35 · İşbitirici", "Her kapının anahtarını bulmaya çalışıyorsun."),
            C: r("İnek Şaban", "😂", "#7BE0AD", "%31", "Güdük Necmi", "%10 · Neşeli", "Kalbi temiz, gergin ortama neşe getiren biri."),
            D: r("Hafize Ana", "🍲", "#FF5D8F", "%21", "Mahmut Hoca", "%55 · Dışı sert", "Önce kızıp sonra yemeği önüne koyan vefalı duruş.")
        },
        extendedResults: [
            r("Mahmut Hoca", "📚", "#FF9F1C", "%10", "Hafize Ana", "%5 · Bilge", "Sert görünmeye çalışsan da sevdiklerini koruyorsun."),
            r("Güdük Necmi", "🧢", "#3A86FF", "%10", "İnek Şaban", "%35 · İşbitirici", "Her kapının anahtarını bulmaya çalışıyorsun."),
            r("İnek Şaban", "😂", "#7BE0AD", "%11", "Güdük Necmi", "%10 · Neşeli", "Kalbi temiz, gergin ortama neşe getiren biri."),
            r("Hafize Ana", "🍲", "#FF5D8F", "%10", "Mahmut Hoca", "%55 · Dışı sert", "Önce kızıp sonra yemeği önüne koyan vefalı duruş."),
            r("Damat Ferit", "🎶", "#B388FF", "%10", "Neşeli dostlar", "%18 · Romantik", "Duygusal, sahici ve kalbinden geçenleri gizlemeyen."),
            r("Badi Ekrem", "🏃", "#3A86FF", "%10", "Sabırlı ekip", "%33 · Hırslı", "Disiplin ve hareketle ortama kendi rengini katan."),
            r("Tulum Hayri", "🥯", "#FF9F1C", "%10", "Paylaşımcı dostlar", "%12 · İştahlı", "Samimi, neşeli ve anın tadını çıkaran."),
            r("Ahmet", "✍️", "#7BE0AD", "%10", "Sakin dostlar", "%14 · Düşünceli", "Olayları derinlemesine okuyan, sağduyulu."),
            r("Kıvırcık Ömer", "🎸", "#C6FF3D", "%10", "Sıcak kalpler", "%16 · İçten", "Dostluğa değer veren, samimi ve vefalı."),
            r("Sınıfın sağduyusu", "🎓", "#3A86FF", "%9", "Dengeli dostlar", "%11 · Olgun", "Kaosun ortasında serinkanlılığını koruyabilen.")
        ]
    },
    {
        id: "gece-03-dusuncesi",
        title: "Gece 03.00 düşüncelerin hangisi?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "🌙",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Tam uyuyacakken beyninin başlattığı o gece mesaisine bakıyoruz.",
        questions: [
            q("Başını yastığa koydun ama uyku tutmadı.", "Yıllar önceki saçma bir anı hatırlayıp utanırım.", "Yarın hayatımı değiştirecek planlar yaparım.", "Alakasız bir belgesele ya da seriye dalarım.", "Eski günlere bakıp hüzünlenirim."),
            q("Gece yarısı gelen en tehlikeli motivasyon?", "\"O gün şöyle deseydim?\"", "\"Yarın sabah altıda kalkıp başlıyorum.\"", "\"Uzayda başka yaşam var mı?\"", "\"Artık başka biri olacağım.\""),
            q("Sabah alarm çalınca geceki kararlar?", "Rutine dönüyorum.", "Beş dakika daha uyuyorum.", "Gece öğrendiğim bilgiyi anlatıyorum.", "Kahveye kadar sessizim."),
            q("Saat gece üç. Aklına en çok ne gelir?", "Eski bir hata.", "Beş yıllık plan.", "Tuhaf bir bilgi.", "Artık görüşmediğim biri."),
            q("Telefonla ilgili ne yaparsın?", "Eski şeylere bakmamaya çalışırım.", "Hedef listesi yazarım.", "Videolarda kaybolurum.", "Şarkı listesi düzenlerim."),
            q("Geceyi seni en çok ne yoruyor?", "Geri sarmak.", "Planların ağırlığı.", "Merakımı durduramamak.", "Eksik hissetmek."),
            q("Gece tek başına en çok ne yaparsın?", "Konuşma tekrar oynatmak.", "Yeni kurs/araç araştırmak.", "Saatlerce araştırmak.", "Profil incelemek."),
            q("Sabaha kadar kafandaki ses?", "\"Neden öyle dedin?\"", "\"Yarın başlıyor.\"", "\"Acaba aslı ne?\"", "\"Keşke...\""),
            q("Gece yarısı ne dinlersin?", "Sessizlik.", "Podcast.", "Belgesel.", "Yavaş şarkılar."),
            q("Sabah olunca kendine ne dersin?", "\"Kimse hatırlamıyor.\"", "\"Bugün başlıyoruz.\"", "\"Bunu anlatmalıyım.\"", "\"Önce kahve.\"")
        ],
        results: {
            A: r("Utanç arşivi bekçisi", "🤦", "#FF5D8F", "%28", "Rahat biri", "%40 · Kendine sert", "Geçmiş anları bire bir tekrar oynatmayı seviyorsun."),
            B: r("Gece üçün CEO'su", "📈", "#FF9F1C", "%34", "Disiplinli biri", "%20 · Hayalperest", "Gece yarısı büyük planlar, sabah alarm."),
            C: r("Tavşan deliği kaşifi", "🛸", "#3A86FF", "%20", "Meraklı biri", "%15 · Kaşif", "Dünyanın en rastgele konusuna saatlerce dalıyorsun."),
            D: r("Gece vardiyası melankolisi", "🎧", "#B388FF", "%18", "Neşeli bir dost", "%48 · Duygusal", "Gece olunca duygular derinleşiyor.")
        },
        extendedResults: [
            r("Utanç arşivi bekçisi", "🤦", "#FF5D8F", "%10", "Rahat biri", "%40 · Kendine sert", "Geçmiş anları bire bir tekrar oynatmayı seviyorsun."),
            r("Gece üçün CEO'su", "📈", "#FF9F1C", "%11", "Disiplinli biri", "%20 · Hayalperest", "Gece yarısı büyük planlar, sabah alarm."),
            r("Tavşan deliği kaşifi", "🛸", "#3A86FF", "%10", "Meraklı biri", "%15 · Kaşif", "Dünyanın en rastgele konusuna saatlerce dalıyorsun."),
            r("Gece vardiyası melankolisi", "🎧", "#B388FF", "%10", "Neşeli bir dost", "%48 · Duygusal", "Gece olunca duygular derinleşiyor."),
            r("Gece stratejisti", "♟️", "#3A86FF", "%10", "Sakin biri", "%26 · Planlı", "Önündeki haftanın adımlarını gece sessizliğinde kuruyorsun."),
            r("Sabah erteleyicisi", "⏰", "#C6FF3D", "%10", "Sabırlı biri", "%22 · Rahat", "Gece hevesli, sabah yorganın içinde daha temkinli."),
            r("Tarih ve gizem okuru", "📜", "#B388FF", "%9", "Meraklı biri", "%14 · Araştırmacı", "Gece yarısı tarih, uzay ve ilginç olaylara dalıyorsun."),
            r("Sessiz hesaplaşmacı", "🕯️", "#7BE0AD", "%9", "Samimi biri", "%31 · İçten", "Günün muhasebesini sessizce yapıp kapatıyorsun."),
            r("Yeni fikir üreticisi", "💡", "#FF9F1C", "%10", "Üretken biri", "%19 · Yaratıcı", "Aklına en yaratıcı fikirler gece sessizliğinde geliyor."),
            r("Uykuya direnen baykuş", "🦉", "#3A86FF", "%10", "Erken kalkan biri", "%28 · Gececi", "Gündüzden çok gece saatlerinde zihnin açılıyor.")
        ]
    },
    {
        id: "kahvalti-urunu",
        title: "Hangi kahvaltılık ürünsün?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🍳",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Sofrada hangi tabakta duruyorsun? Zeytin mi, reçel mi, sucuklu yumurta mı?",
        questions: [
            q("Sabah uyandığında ilk ne yaparsın?", "Sakin bir kahvaltı.", "Bir şeyler pişirmeye başlarım.", "Tatlı bir şey düşünürüm.", "Herkese göre ayarlarım."),
            q("Kahvaltı sofrasını nasıl kurarsın?", "Az ve düzgün.", "Ortada sıcak bir tava.", "Tatlılar önde.", "Her şeyden biraz."),
            q("Arkadaşların sende neyi seviyor?", "Sadeliğimi.", "Enerjimi.", "Tatlı olmamı.", "Uyumumu."),
            q("Kalabalık kahvaltıda yerin?", "Masanın ortası.", "Baş köşe.", "Tatlı tabağının yanı.", "Her yere yakın."),
            q("Kızdığında ne yaparsın?", "Sessiz kalır, sonra çıkarım.", "Sesim yükselir, sonra düşer.", "Yumuşak konuşurum.", "Konuyu değiştiririm."),
            q("Arkadaşın yardım istedi.", "Yanında olurum.", "Koşar, işi bitiririm.", "Moral veririm.", "Dengelerim."),
            q("Seni en iyi anlatan sıfat?", "Sade.", "Doyurucu.", "Tatlı.", "Uyumlu."),
            q("Hafta sonu planın?", "Sessiz yer, kitap, çay.", "Kalabalık kahvaltı.", "Pastane gezisi.", "Herkese uygun plan."),
            q("Yeni insanlarla tanışırken?", "Önce izlerim.", "Ortamı doldururum.", "Gülümserim.", "Kimseyi dışarıda bırakmam."),
            q("Kahvaltı bittikten sonra?", "Sessizce otururum.", "Kalkıp işlere bakarım.", "Tatlı ararım.", "Toparlarım.")
        ],
        results: {
            A: r("Zeytin", "🫒", "#7BE0AD", "%25", "Taze ekmek", "%10 · Sade", "Olmasan sofra eksik kalır, güven veren klasik."),
            B: r("Sucuklu yumurta", "🍳", "#FF5D8F", "%24", "Taze ekmek ve çay", "%45 · Doyurucu", "Gelince herkes fark ediyor, sohbet seninle başlıyor."),
            C: r("Çilek reçeli", "🍓", "#C6FF3D", "%22", "Tereyağı", "%18 · Tatlı", "Tatlı bir hava saçıyor, insanı iyi hissettiriyorsun."),
            D: r("Beyaz peynir", "🧀", "#FF9F1C", "%29", "Domates ve salatalık", "%12 · Uyumlu", "Her sofrayla uyum sağlayan güvenilir üye.")
        },
        extendedResults: [
            r("Zeytin", "🫒", "#7BE0AD", "%10", "Taze ekmek", "%10 · Sade", "Olmasan sofra eksik kalır, güven veren klasik."),
            r("Sucuklu yumurta", "🍳", "#FF5D8F", "%10", "Taze ekmek ve çay", "%45 · Doyurucu", "Gelince herkes fark ediyor, sohbet seninle başlıyor."),
            r("Çilek reçeli", "🍓", "#C6FF3D", "%10", "Tereyağı", "%18 · Tatlı", "Tatlı bir hava saçıyor, insanı iyi hissettiriyorsun."),
            r("Beyaz peynir", "🧀", "#FF9F1C", "%10", "Domates ve salatalık", "%12 · Uyumlu", "Her sofrayla uyum sağlayan güvenilir üye."),
            r("Menemen", "🍅", "#FF5D8F", "%10", "Sıcak ekmek", "%24 · Paylaşımcı", "Ortada buluşulan, sohbeti koyulaştıran lezzet."),
            r("Bal & kaymak", "🍯", "#FF9F1C", "%10", "Tahin pekmez", "%14 · Zengin", "Özel anların, hafta sonu keyfinin vazgeçilmezi."),
            r("Taze simit", "🥯", "#C6FF3D", "%10", "Çay", "%9 · Pratik", "Güne hızlı ve samimi başlamanın en doğal hali."),
            r("Haşlanmış yumurta", "🥚", "#3A86FF", "%10", "Zeytin ve yeşillik", "%8 · Dengeli", "Sade, düzenli ve ne yaptığını bilen duruş."),
            r("Börek", "🥐", "#B388FF", "%10", "Tavşan kanı çay", "%17 · Sıcak", "Kalabalık sofralara neşe ve bereket katan."),
            r("Domates & salatalık", "🥗", "#7BE0AD", "%10", "Peynir", "%11 · Ferah", "Ortamı ferahlatan, dengeleyen taze detay.")
        ]
    },
    {
        id: "toplu-tasima",
        title: "Hangi toplu taşıma aracısın?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🚇",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Dakik bir metro musun, kaosun ortasındaki dolmuş mu, yoksa huzurlu bir vapur mu?",
        questions: [
            q("Randevuya nasıl gidersin?", "On dakika erken.", "Yarım saat önce çıkarım.", "Rahat çıkar, manzara izlerim.", "Kendi saatimde çıkarım."),
            q("Akşam yorgunluğu için ne yaparsın?", "Programa geçerim.", "Sohbet eder, enerji toplarım.", "Çay alıp bakarım.", "Eve kadar sessizim."),
            q("Beklenmedik değişiklik oldu.", "Yeni plan çıkarırım.", "Bir yolu bulunur.", "Sakin kalırım.", "Hızlı çözerim."),
            q("Arkadaşların seni nasıl tarif eder?", "Dakik ve güvenilir.", "Eğlenceli ama kaotik.", "Sakin ve huzurlu.", "Pratik ve bağımsız."),
            q("Kalabalıkta kendini nasıl hissedersin?", "Düzen bozulunca rahatsız olurum.", "Canlılık demektir.", "Dışarıdan izlerim.", "Hızlı çıkmayı bilirim."),
            q("Yeni biriyle tanışıyorsun.", "Programımı anlatırım.", "Dakikalar içinde arkadaş oluruz.", "Yavaş yavaş tanışırız.", "Kendi hızımda ilerlerim."),
            q("Yardım etmen gerekiyor.", "Planlı yardım ederim.", "Koşarım.", "Dinginlik veririm.", "Hızlı çözüm bulurum."),
            q("Hayat felsefen hangisine yakın?", "Zaman her şeydir.", "Yolculuk önemli.", "Aceleye gerek yok.", "Doğrudan hedefe git."),
            q("Tatilde nasıl gezersin?", "Rota hazırlarım.", "Yerel halkla yol bulurum.", "Sakin yerde dinlenirim.", "Kendi hızımda."),
            q("Hayal ettiğin sabah?", "Dakik planlanmış.", "Sohbet ve kahkaha.", "Sessiz, deniz kenarı.", "Hızlı ve açık yol.")
        ],
        results: {
            A: r("Metro", "🚇", "#3A86FF", "%27", "Sakin bekleyici", "%20 · Dakik", "Planın hazır, saatin belli, güven veriyorsun."),
            B: r("Dolmuş", "🚐", "#FF9F1C", "%26", "Esnek yolcu", "%55 · Kaotik", "Rotan esnek ama herkesi bir şekilde ulaştırıyorsun."),
            C: r("Vapur", "⛴️", "#7BE0AD", "%24", "Martı ve simit", "%8 · Huzurlu", "Acelen yok, yolculuğun kendisi keyif."),
            D: r("Taksi", "🚕", "#FF5D8F", "%23", "İyi şoför", "%42 · Bağımsız", "Kendi rotanı ve hızını kendin seçiyorsun.")
        },
        extendedResults: [
            r("Metro", "🚇", "#3A86FF", "%10", "Sakin bekleyici", "%20 · Dakik", "Planın hazır, saatin belli, güven veriyorsun."),
            r("Dolmuş", "🚐", "#FF9F1C", "%10", "Esnek yolcu", "%55 · Kaotik", "Rotan esnek ama herkesi bir şekilde ulaştırıyorsun."),
            r("Vapur", "⛴️", "#7BE0AD", "%10", "Martı ve simit", "%8 · Huzurlu", "Acelen yok, yolculuğun kendisi keyif."),
            r("Taksi", "🚕", "#FF5D8F", "%10", "İyi şoför", "%42 · Bağımsız", "Kendi rotanı ve hızını kendin seçiyorsun."),
            r("Marmaray", "🚆", "#3A86FF", "%10", "Pratik yolcu", "%16 · Bağlayıcı", "Farklı yakaları ve insanları birbirine bağlıyorsun."),
            r("Tramvay", "🚋", "#C6FF3D", "%10", "Keyifli gezgin", "%14 · Nostaljik", "Şehrin ritmini ağır ağır, keyifle hissediyorsun."),
            r("Metrobüs", "🚌", "#FF5D8F", "%10", "Dayanıklı yolcu", "%47 · Dirençli", "Yoğun temposa rağmen işini aksatmadan ilerliyorsun."),
            r("Hızlı tren", "🚄", "#7BE0AD", "%10", "Hedef odaklı", "%12 · Net", "Uzun mesafeleri düzenli ve konforlu geçiyorsun."),
            r("Şehir içi otobüs", "🚍", "#FF9F1C", "%10", "Sohbetçi yolcu", "%23 · Sosyal", "Yolda gözlem yapan, ortama kolay uyum sağlayan."),
            r("Motosiklet / scooter", "🏍️", "#B388FF", "%10", "Özgür ruh", "%29 · Çevik", "Trafiğe takılmadan kendi çizginde ilerleyen çevik duruş.")
        ]
    },
    {
        id: "mahalle-maci",
        title: "Mahalle maçında hangi oyuncusun?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "⚽",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "Forvet misin, kaleci mi, yoksa kenarda çay içen mi? Sahadaki rolün belli.",
        questions: [
            q("Maç öncesi sahaya girdin.", "İlk sıraya yazılırım.", "Kaleye geçerim.", "Kuralları hatırlatırım.", "Kenardan izlerim."),
            q("Topu aldın, kale önündesin.", "Direkt şut çekerim.", "Pas veririm.", "Pozisyona bakarım.", "Keyfime göre."),
            q("Takım arkadaşın hata yaptı.", "\"Ne yapıyorsun!\" derim.", "\"Sorun değil, devam!\"", "Açıklama yaparım.", "Güler geçerim."),
            q("Saha dışındaki rolün?", "Hikâyeyi anlatan.", "Güvenilir arkadaş.", "Kuralları bilen.", "Ortamı ölçen."),
            q("Kaybettiniz.", "Rövanş isterim.", "İyi oynadık.", "Pozisyon tartışırım.", "Çay söylerim."),
            q("Maçtan sonra ne yaparsın?", "Gol atanı kutlarım.", "Herkese su/içecek alırım.", "İstatistik tartışırım.", "Yavaşça eve dönerim."),
            q("Sana en çok ne derler?", "\"Fazla hırslısın.\"", "\"Çok sakinsin.\"", "\"Çok kuralcısın.\"", "\"Çok rahatsın.\""),
            q("Yorgunluk bastı.", "Yine de koşarım.", "Alanı kapatırım.", "Mola isterim.", "Nefes alırım."),
            q("Takımdaki en önemli şey?", "Gol atmak.", "Gol yememek.", "Düzen.", "Keyif."),
            q("Gelecek hafta için planın?", "İlk ben sahada olacağım.", "Kalede duracağım.", "Plan yapacağım.", "İzleyeceğim.")
        ],
        results: {
            A: r("Forvet", "🥅", "#FF5D8F", "%27", "Pas atan biri", "%60 · Hırslı", "Gol sevinci sende, arada pas vermeyi unutma."),
            B: r("Kaleci", "🧤", "#3A86FF", "%22", "Cesur forvet", "%25 · Güvenilir", "Arkayı kollayan, kritik anlarda devreye giren isim."),
            C: r("Kuralcı hakem", "🟨", "#FF9F1C", "%25", "Sakin oyuncu", "%48 · Kuralcı", "Faul ve kural takibi sende."),
            D: r("Kenardaki seyirci", "☕", "#B388FF", "%26", "Gol atan biri", "%12 · Rahat", "Sahadaki herkesi en iyi sen okuyorsun.")
        },
        extendedResults: [
            r("Forvet", "🥅", "#FF5D8F", "%10", "Pas atan biri", "%60 · Hırslı", "Gol sevinci sende, arada pas vermeyi unutma."),
            r("Kaleci", "🧤", "#3A86FF", "%10", "Cesur forvet", "%25 · Güvenilir", "Arkayı kollayan, kritik anlarda devreye giren isim."),
            r("Kuralcı hakem", "🟨", "#FF9F1C", "%10", "Sakin oyuncu", "%48 · Kuralcı", "Faul ve kural takibi sende."),
            r("Kenardaki seyirci", "☕", "#B388FF", "%10", "Gol atan biri", "%12 · Rahat", "Sahadaki herkesi en iyi sen okuyorsun."),
            r("Orta saha maestrosu", "🎯", "#7BE0AD", "%10", "Bitirici forvet", "%16 · Oyun kurucu", "Oyunun yönünü değiştiren, pasla takımı toparlayan kişi."),
            r("Stoper duvarı", "🧱", "#3A86FF", "%10", "Hızlı kanat", "%28 · Sert", "Geçit vermeyen, rakibin hevesini kıran savunmacı."),
            r("Kanat bindirmecisi", "⚡", "#C6FF3D", "%10", "Sabırlı pasör", "%31 · Tempo", "Çizgide hızlanan, maçın temposunu yükselten isim."),
            r("Sonradan giren joker", "🃏", "#FF9F1C", "%10", "İlk 11 oyuncusu", "%19 · Sürpriz", "Oyuna girince fark yaratan enerjik hamle."),
            r("Kaptan organizatör", "👑", "#7BE0AD", "%10", "Uyumlu takım", "%21 · Lider", "Takımı bir arada tutan, yönlendiren kaptan."),
            r("Maç sonu yorumcusu", "🎙️", "#B388FF", "%10", "Sakin oyuncu", "%24 · Analizci", "Maç bittikten sonra her pozisyonu en detaylı anlatan.")
        ]
    },
    {
        id: "masa-oyunu",
        title: "Masa oyununda hangi tipsin?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "🎲",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Kutu oyunları dostluğu test eder. Masada kim olduğunu görelim.",
        questions: [
            q("Kuralları kim okuyor?", "Oynarken öğrenirim.", "Okur, anlatırım.", "Okunmazsa bozulurum.", "Dinlerim."),
            q("İlk hamlen?", "Riske girerim.", "İlerisini hesaplarım.", "Kurallara bakarım.", "Keyfime göre."),
            q("Hile şüphesi var.", "Yüzüne söylerim.", "Not alırım.", "Kurala bakarım.", "Güler geçerim."),
            q("Kaybetmeye yakınsın.", "Son hamle denerim.", "En iyi sonucu ararım.", "Kuralı yorumlarım.", "Tadını çıkarırım."),
            q("Oyun gece yarısına uzadı.", "Bir el daha!", "Sonlandırırım.", "Kuralı hatırlatırım.", "Çay yapayım mı?"),
            q("Rakip yardım istiyor.", "Yardım etmem.", "Karşılıklı düşünürüm.", "Kurallara göre.", "Tabii."),
            q("Takım oyununda rolün?", "Öndeki lider.", "Arkadan planlayan.", "Düzen sağlayan.", "Ortamı yumuşatan."),
            q("Kazandın.", "Ayağa kalkar kutlarım.", "Analiz ederim.", "Kural hatırlatırım.", "Şaşırır, kutlarım."),
            q("En sevdiğin oyun türü?", "Hızlı ve riskli.", "Strateji.", "Kuralları net.", "Kahkahalı."),
            q("Oyun bitince?", "Bir daha oynayalım.", "Hatalarımı düşünürüm.", "Kural güncellemesi.", "Sohbete devam.")
        ],
        results: {
            A: r("Hırslı kazanan", "🏆", "#FF5D8F", "%26", "Rahat rakip", "%70 · Rekabetçi", "Her oyunu kazanmak istiyor, rövanş arıyorsun."),
            B: r("Sessiz stratejist", "🧠", "#3A86FF", "%28", "Açık sözlü oyuncu", "%55 · Hesapçı", "Dört hamle ilerisini düşünüp sessizce kazanıyorsun."),
            C: r("Kural avukatı", "📖", "#FF9F1C", "%23", "Esnek takım arkadaşı", "%50 · Kuralcı", "Kurallar senin rehberin, itiraza yer bırakmıyorsun."),
            D: r("Eğlence peşindeki", "🎉", "#B388FF", "%23", "Rekabetçi biri", "%15 · Neşeli", "Masadaki kahkaha ve keyif senin için her şey.")
        },
        extendedResults: [
            r("Hırslı kazanan", "🏆", "#FF5D8F", "%10", "Rahat rakip", "%70 · Rekabetçi", "Her oyunu kazanmak istiyor, rövanş arıyorsun."),
            r("Sessiz stratejist", "🧠", "#3A86FF", "%10", "Açık sözlü oyuncu", "%55 · Hesapçı", "Dört hamle ilerisini düşünüp sessizce kazanıyorsun."),
            r("Kural avukatı", "📖", "#FF9F1C", "%10", "Esnek takım arkadaşı", "%50 · Kuralcı", "Kurallar senin rehberin, itiraza yer bırakmıyorsun."),
            r("Eğlence peşindeki", "🎉", "#B388FF", "%10", "Rekabetçi biri", "%15 · Neşeli", "Masadaki kahkaha ve keyif senin için her şey."),
            r("Zar şansı bekleyen", "🎲", "#7BE0AD", "%10", "Planlı oyuncu", "%22 · Şanslı", "Hesaptan ziyade o anki şansa ve akışa güveniyorsun."),
            r("Müzakereci", "🤝", "#C6FF3D", "%10", "Net rakip", "%33 · Pazarlıkçı", "Anlaşma, takas ve masa içi diplomasi sende."),
            r("Blöf ustası", "🃏", "#B388FF", "%10", "Gözlemci oyuncu", "%46 · Kurnaz", "İfadenle rakibi şaşırtmayı seviyorsun."),
            r("Sabırlı bekleyen", "⏳", "#3A86FF", "%10", "Aceleci oyuncu", "%17 · Sabırlı", "Doğru anı bekleyip hamleni zamanında yapıyorsun."),
            r("Masa sunucusu", "🎤", "#FF9F1C", "%10", "Sakin oyuncu", "%18 · Enerjik", "Oyunun akışını ve temposunu canlı tutuyorsun."),
            r("Dostluk öncelikli", "🌿", "#7BE0AD", "%10", "Hırslı oyuncu", "%11 · Uyumlu", "Skordan çok masadaki arkadaşlık ve keyif önemli.")
        ]
    },
    {
        id: "film-turu",
        title: "Hangi film türüsün?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "🎬",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Hayatın komedi mi, dram mı, aksiyon mu, yoksa gerilim mi? Afişin hangisi?",
        questions: [
            q("Pazartesi sabahı alarm çalıyor.", "Gülümsemeyi başarırım.", "Uzun bir gün.", "Fırlar, koşar, yetişirim.", "Neler olacak diye bakarım."),
            q("Arkadaşlarla buluşma planı.", "Komik hikâyeler ve kahkaha.", "Derin sohbet, eski anılar.", "Maceralı bir plan.", "Sürprizli buluşma."),
            q("Kötü bir haber aldın.", "Şaka yaparak toparlarım.", "Yalnız kalıp düşünürüm.", "Harekete geçerim.", "Sebebini düşünürüm."),
            q("Büyük anını nasıl anlatırsın?", "Komik bir başlangıç.", "Derin bir final.", "Yolculuk ve kovalamaca.", "Beklenmedik bir sır."),
            q("Tatilde ne yaparsın?", "Herkesi güldürürüm.", "Manzarayı izlerim.", "Macera ararım.", "Gizemli yer keşfederim."),
            q("Biri seni yarıda bıraktı.", "Gülüp geçerim ama içim sızlar.", "Günlerce düşünürüm.", "Hızla devam ederim.", "Nedenini araştırırım."),
            q("En sevdiğin saat?", "Öğle arası.", "Akşam günbatımı.", "Sabah erken.", "Gece yarısı."),
            q("Sana en çok ne derler?", "\"Çok komiksin.\"", "\"Çok duygusalsın.\"", "\"Hiç durmuyorsun.\"", "\"Gizemlisin.\""),
            q("Hayalindeki iş?", "Sahne / sunum.", "Yazarlık / sanat.", "Spor / saha.", "Araştırma / analiz."),
            q("Final sahnen nasıl olur?", "Hep birlikte gülüyoruz.", "Duygusal müzik yükseliyor.", "Büyük bir hamle.", "Gizemli kapanış.")
        ],
        results: {
            A: r("Komedi", "😂", "#FF9F1C", "%30", "Dram severler", "%12 · Neşeli", "Zor anları bile espriyle hafifletiyorsun."),
            B: r("Dram", "🎭", "#B388FF", "%24", "Komedi severler", "%35 · Duygusal", "Duyguların derin ve gerçek."),
            C: r("Aksiyon", "💥", "#FF5D8F", "%26", "Sabırlı izleyici", "%50 · Hızlı", "Hiç durmuyor, yeni macera arıyorsun."),
            D: r("Gerilim", "🔍", "#3A86FF", "%20", "Açık sözlü biri", "%45 · Gizemli", "Sorular soruyor, detayları analiz ediyorsun.")
        },
        extendedResults: [
            r("Komedi", "😂", "#FF9F1C", "%10", "Dram severler", "%12 · Neşeli", "Zor anları bile espriyle hafifletiyorsun."),
            r("Dram", "🎭", "#B388FF", "%10", "Komedi severler", "%35 · Duygusal", "Duyguların derin ve gerçek."),
            r("Aksiyon", "💥", "#FF5D8F", "%10", "Sabırlı izleyici", "%50 · Hızlı", "Hiç durmuyor, yeni macera arıyorsun."),
            r("Gerilim", "🔍", "#3A86FF", "%10", "Açık sözlü biri", "%45 · Gizemli", "Sorular soruyor, detayları analiz ediyorsun."),
            r("Bilim kurgu", "🚀", "#3A86FF", "%10", "Meraklı biri", "%21 · Vizyoner", "Geleceği, ihtimalleri ve yeni fikirleri kurguluyorsun."),
            r("Belgesel", "🌍", "#7BE0AD", "%10", "Açık biri", "%13 · Gerçekçi", "Gerçek hikâyeler ve arka plan detayları ilgini çekiyor."),
            r("Macera", "🧭", "#C6FF3D", "%10", "Rahat biri", "%27 · Kaşif", "Yeni rotalar ve keşifler senin enerjini yükseltiyor."),
            r("Gizem / dedektiflik", "🕵️", "#B388FF", "%10", "Net biri", "%39 · Sorgulayan", "Parçaları birleştirip perde arkasını görmek istiyorsun."),
            r("Yol filmi", "🛣️", "#FF9F1C", "%10", "Uyumlu yolcu", "%16 · Gezgin", "Yolda geçen anlar ve sohbetler senin için asıl hikâye."),
            r("Bağımsız sinema", "🎞️", "#7BE0AD", "%10", "Samimi biri", "%18 · Özgün", "Klişelerden uzak, kendi tonun olan bir duruşun var.")
        ]
    },
    {
        id: "muzik-turu",
        title: "Hangi müzik türüsün?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "🎧",
        bannerColor: "#C6FF3D",
        duration: "2 dk",
        trending: false,
        desc: "Gece arabada hangi şarkı çalıyor? Playlistin karakterini ele veriyor.",
        questions: [
            q("Yağmurlu günde ne dinlersin?", "Dertli bir şarkı.", "Gürültülü gitar.", "Herkesin bildiği bir hit.", "Sakin bir liste."),
            q("Arabada yalnızken?", "Sesi açıp eşlik ederim.", "Hızlı parça açarım.", "Şarkıları ezbere söylerim.", "Sessiz müzik açıp düşünürüm."),
            q("En çok ne zaman müzik dinlersin?", "Duygusal anlarda.", "Enerjik/sinirli anlarda.", "Her zaman.", "Çalışırken / uykudan önce."),
            q("Konser seçimin?", "Duygusal gece.", "Festival, kalabalık.", "Herkesin eşlik ettiği gece.", "Küçük mekân."),
            q("Şarkı sözleri senin için?", "Her kelimesi anlam.", "Ritim yeter.", "Birlikte söylenmeli.", "Duygu verir."),
            q("Arkadaşların ne der?", "\"Duygusal şarkılar açıyorsun.\"", "\"Gürültülü dinliyorsun.\"", "\"Aynı parçaları açıyorsun.\"", "\"Farklı şeyler dinliyorsun.\""),
            q("Çalan şarkıyı kim seçsin?", "Ben, herkes hissetsin.", "Ben, enerji yükselsin.", "Herkes birlikte.", "Kimse, sakin akalım."),
            q("Müzikle ilgili anın?", "Bir şarkıyla dalıp gitmek.", "Konserde sesimi kaybetmek.", "Sabaha kadar söylemek.", "Bir parçayı tekrarlamak."),
            q("Yeni şarkı keşfettin.", "Hikâye bulurum.", "Tekrarlarım.", "Paylaşırım.", "Listemde saklarım."),
            q("Hayatının film müziği?", "Derin bir parça.", "Tempolu bir parça.", "Akılda kalan hit.", "Sakin enstrümantal.")
        ],
        results: {
            A: r("Duygusal / arabesk", "🎻", "#FF5D8F", "%24", "Sabırlı dinleyici", "%52 · Duygusal", "Hislerini müzikle anlatıyor, gece saatlerinde derinleşiyorsun."),
            B: r("Rock", "🎸", "#3A86FF", "%26", "Sakin dinleyici", "%55 · Tempolu", "Enerjin yüksek, hayata güçlü bir sesle eşlik ediyorsun."),
            C: r("Pop", "🎤", "#FF9F1C", "%28", "Her türlü insan", "%15 · Neşeli", "Ortamda enerjiyi yükselten, herkesle ortak dil kuran."),
            D: r("Indie & lo-fi", "🎹", "#B388FF", "%22", "Meraklı biri", "%25 · İçe dönük", "Kendi dünyanda sakin ve özgün bir ritim kuruyorsun.")
        },
        extendedResults: [
            r("Duygusal / arabesk", "🎻", "#FF5D8F", "%10", "Sabırlı dinleyici", "%52 · Duygusal", "Hislerini müzikle anlatıyor, gece saatlerinde derinleşiyorsun."),
            r("Rock", "🎸", "#3A86FF", "%10", "Sakin dinleyici", "%55 · Tempolu", "Enerjin yüksek, hayata güçlü bir sesle eşlik ediyorsun."),
            r("Pop", "🎤", "#FF9F1C", "%10", "Her türlü insan", "%15 · Neşeli", "Ortamda enerjiyi yükselten, herkesle ortak dil kuran."),
            r("Indie & lo-fi", "🎹", "#B388FF", "%10", "Meraklı biri", "%25 · İçe dönük", "Kendi dünyanda sakin ve özgün bir ritim kuruyorsun."),
            r("Anadolu rock", "⚡", "#C6FF3D", "%10", "Samimi dostlar", "%24 · Kökler", "Hem memleket ruhunu hem güçlü ritimleri bir arada seviyorsun."),
            r("Rap & hip-hop", "🎙️", "#3A86FF", "%10", "Net duruşlu biri", "%31 · Ritimli", "Sözün ritmine, akıcılığına ve net ifadeye önem veriyorsun."),
            r("Akustik & sakin", " acústico", "#7BE0AD", "%10", "Huzurlu biri", "%11 · Dingin", "Yorgunluğu alan, sade ve sıcak tonları seviyorsun."),
            r("Elektronik / synth", "🎛️", "#B388FF", "%10", "Gece kuşu", "%26 · Dinamik", "Gece temposuna ve akıcı ritimlere uyum sağlıyorsun."),
            r("Film müzikleri / soundtrack", "🎬", "#FF9F1C", "%10", "Hayalperest biri", "%15 · Sinematik", "Hayatı sahne sahne, müzik eşliğinde hissetmeyi seviyorsun."),
            r("Klasik & enstrümantal", "🎼", "#7BE0AD", "%10", "Odaklı biri", "%12 · Odaklı", "Sözsüz melodilerle zihnini toparlayıp odaklanıyorsun.")
        ]
    },
    {
        id: "tatil-tipi",
        title: "Hangi tatil tipisin?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "🏖️",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "Program yapan mısın, dinlenmeyi seçen mi, yoksa rotasız gezen mi?",
        questions: [
            q("Tatile çıkmadan önce ne yaparsın?", "Dakika dakika program.", "Valizi son dakika toplarım.", "Bilet alırım, yolda düşünürüm.", "Gezilecek yerleri listelerim."),
            q("Sabah otelde uyandın.", "Program başlıyor.", "Biraz daha yatarım.", "Dışarı çıkıp bakarım.", "Kahve alıp şehri izlerim."),
            q("Yağmur başladı, plan bozuldu.", "Planı güncellerim.", "Otelde dinlenirim.", "Şemsiyeyle çıkarım.", "Kafede vakit geçiririm."),
            q("Yemek konusunda?", "Önceden yer bakarım.", "Ne varsa o.", "Yerel sokak lezzetleri.", "Yöresel lokantalar."),
            q("Fotoğraf çekme?", "Her durak için planlı.", "Az ve doğal.", "Spontane.", "Detaylar ve sokaklar."),
            q("Yanında olmazsa olmaz?", "Program ve şarj.", "Güneş kremi ve rahatlık.", "Rahat ayakkabı ve çanta.", "Kitap ve not."),
            q("Tatilde en sevmeyeceğin şey?", "Planın bozulması.", "Çok yürümek.", "Katı program.", "Aşırı kalabalık."),
            q("Arkadaşınla farklı istekleriniz var.", "Ortak güncelleme yaparım.", "Fark etmez.", "İkisini dengeleriz.", "Kendi keşfime çıkarım."),
            q("Tatil dönüşü?", "Her şeyi yapmanın rahatlığı.", "Keşke biraz daha sürseydi.", "Yeni hikâyeler.", "Yeni şeyler öğrendim."),
            q("Hayalindeki tatil?", "Kusursuz planlı gezi.", "Deniz, güneş, dinlenme.", "Rotasız keşif.", "Tarihi sokaklar.")
        ],
        results: {
            A: r("Planlı gezgin", "📋", "#3A86FF", "%28", "Esnek yol arkadaşı", "%35 · Düzenli", "Her şeyin saati ve sırası var, kaybolmuyorsun."),
            B: r("Dinlenme modunda", "🏖️", "#FF9F1C", "%27", "Dinamik yol arkadaşı", "%10 · Rahat", "Tatil senin için dinlenmek ve şarj olmak."),
            C: r("Rotasız gezgin", "🧭", "#7BE0AD", "%23", "Meraklı yolcu", "%30 · Maceracı", "Plan yok, ne bulursan onu yaşıyorsun."),
            D: r("Kültür & kafe avcısı", "🏛️", "#B388FF", "%22", "Sakin yol arkadaşı", "%18 · Meraklı", "Her sokakta bir hikâye ve keyifli mola arıyorsun.")
        },
        extendedResults: [
            r("Planlı gezgin", "📋", "#3A86FF", "%10", "Esnek yol arkadaşı", "%35 · Düzenli", "Her şeyin saati ve sırası var, kaybolmuyorsun."),
            r("Dinlenme modunda", "🏖️", "#FF9F1C", "%10", "Dinamik yol arkadaşı", "%10 · Rahat", "Tatil senin için dinlenmek ve şarj olmak."),
            r("Rotasız gezgin", "🧭", "#7BE0AD", "%10", "Meraklı yolcu", "%30 · Maceracı", "Plan yok, ne bulursan onu yaşıyorsun."),
            r("Kültür & kafe avcısı", "🏛️", "#B388FF", "%10", "Sakin yol arkadaşı", "%18 · Meraklı", "Her sokakta bir hikâye ve keyifli mola arıyorsun."),
            r("Lezzet rotacısı", "🍽️", "#C6FF3D", "%10", "Keyifli dostlar", "%16 · Gurme", "Gittiğin her yerde en iyi yemeği bulmadan dönmüyorsun."),
            r("Doğa & kampçı", "🌲", "#7BE0AD", "%10", "Sakin biri", "%12 · Doğal", "Kalabalıktan uzak, doğayla iç içe nefes alıyorsun."),
            r("Hızlı şehir kaçamağı", "🏙️", "#3A86FF", "%10", "Enerjik biri", "%24 · Tempolu", "Kısa sürede çok yer görüp dolu dolu anı biriktiriyorsun."),
            r("Esnek akışçı", "🌤️", "#FF9F1C", "%10", "Rahat biri", "%15 · Esnek", "Hava ve ruh haline göre anında yeni plan kurabiliyorsun."),
            r("Memleket & aile tatilcisi", "🏡", "#FF5D8F", "%10", "Vefalı biri", "%11 · Sıcak", "Sevdiklerinle bir arada olmak en güzel tatil."),
            r("Fotoğraf & anı avcısı", "📸", "#B388FF", "%10", "Sabırlı biri", "%19 · Gözlemci", "Işığı, manzarayı ve samimi anları yakalamayı seviyorsun.")
        ]
    },
    {
        id: "is-yeri-tipi",
        title: "İş yerinde hangi tipsin?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "💼",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Toplantı sevdalısı mı, sessiz çalışkan mı, yoksa son dakika kahramanı mı?",
        questions: [
            q("Sabah işe giriyorsun.", "Takvimime bakarım.", "Kulaklığı takıp başlarım.", "Sohbete dalarım.", "E-postalara bakarım."),
            q("Toplantıda ne yaparsın?", "Yönetirim.", "Not alır, gerektiğinde konuşurum.", "Şakayla yumuşatırım.", "Sessiz kalırım."),
            q("Teslim tarihi yarın.", "Önceden hazırdı.", "Zamanında biter.", "Birlikte çözeriz.", "Geceye kadar çalışırım."),
            q("Yeni proje geldi.", "Toplantı çağırırım.", "Sessizce planlarım.", "Ekiple konuşurum.", "Son dakikada yetiştiririm."),
            q("Öğle yemeğinde?", "Toplantı/ekip yemeği.", "Sessiz mola.", "Herkesi toplarım.", "Hızlıca hallederim."),
            q("İş arkadaşın hata yaptı.", "Çözüm üretiriz.", "Sessizce düzeltirim.", "Moral veririm.", "Zaman kalırsa bakarım."),
            q("Seni en çok ne yorar?", "Düzensizlik.", "Gürültü.", "Yalnızlık.", "Zaman baskısı."),
            q("İlerleme için ne yaparsın?", "Görünür olurum.", "İşimi iyi yaparım.", "Uyumlu olurum.", "Büyük iş çıkarırım."),
            q("Hafta sonu işle ilgili aklın?", "Pazartesi planı.", "Hiç düşünmem.", "Arkadaşlarla yazışırım.", "Eksik işlere bakarım."),
            q("Seni nasıl hatırlarlar?", "Yöneten kişi.", "İşi bitiren kişi.", "Herkesin arkadaşı.", "Son anda kurtaran.")
        ],
        results: {
            A: r("Toplantı sevdalısı", "📅", "#3A86FF", "%25", "Sessiz çalışkan", "%48 · Organize", "Takvimin dolu, planların hazır."),
            B: r("Sessiz çalışkan", "🎧", "#7BE0AD", "%29", "Toplantı sevdalısı", "%15 · Odaklı", "Az konuşup işleri zamanında bitiriyorsun."),
            C: r("Kahve makinesi muhabbetçisi", "☕", "#FF9F1C", "%24", "Odaklı çalışan", "%30 · Sosyal", "Ekibin haber ve enerji kaynağı sensin."),
            D: r("Son dakika kahramanı", "🚨", "#FF5D8F", "%22", "Plana bağlı biri", "%58 · Tempolu", "Süre daralınca vites yükseltiyorsun.")
        },
        extendedResults: [
            r("Toplantı sevdalısı", "📅", "#3A86FF", "%10", "Sessiz çalışkan", "%48 · Organize", "Takvimin dolu, planların hazır."),
            r("Sessiz çalışkan", "🎧", "#7BE0AD", "%11", "Toplantı sevdalısı", "%15 · Odaklı", "Az konuşup işleri zamanında bitiriyorsun."),
            r("Kahve makinesi muhabbetçisi", "☕", "#FF9F1C", "%10", "Odaklı çalışan", "%30 · Sosyal", "Ekibin haber ve enerji kaynağı sensin."),
            r("Son dakika kahramanı", "🚨", "#FF5D8F", "%10", "Plana bağlı biri", "%58 · Tempolu", "Süre daralınca vites yükseltiyorsun."),
            r("Problem çözücü", "🛠️", "#3A86FF", "%10", "Sakin biri", "%19 · Pratik", "Kilitlenen noktada pratik çözüm üreten kişi."),
            r("Detay kontrolcüsü", "🔎", "#7BE0AD", "%10", "Hızlı biri", "%24 · Titiz", "Gözden kaçabilecek küçük hataları yakalıyorsun."),
            r("Ekip dengeleyicisi", "🤝", "#FF9F1C", "%10", "İddialı biri", "%14 · Uyumlu", "Ekip içi uyumu ve iletişimi koruyorsun."),
            r("Bağımsız uzman", "🎯", "#B388FF", "%10", "Sosyal biri", "%21 · Bağımsız", "Kendi alanında derinleşip işini tek başına akıtıyorsun."),
            r("Hızlı not alıcı", "📝", "#C6FF3D", "%9", "Rahat biri", "%16 · Düzenli", "Kararları, maddeleri ve aksiyonları netleştiriyorsun."),
            r("Sakin lider", "🧭", "#7BE0AD", "%10", "Aceleci biri", "%17 · Olgun", "Kriz anında ekibe güven ve netlik veriyorsun.")
        ]
    },
    {
        id: "telefon-batarya",
        title: "Telefonun bataryası kaç?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "🔋",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "Gün içinde nasıl şarj ediyorsun? Bu test enerji ve dikkat yönetimini ölçüyor.",
        questions: [
            q("Sabah kalktın, telefonun kaçta?", "%100.", "%80 civarı.", "%50 civarı.", "Düşük / şarja takılmamış."),
            q("Gün içinde kaç kere şarja takarsın?", "Akşam bir kere.", "İhtiyaç olunca.", "Sürekli priz ararım.", "Yanımda taşımıyorum."),
            q("%1 oldu, ne yaparsın?", "Hemen şarja takarım.", "Güç tasarrufu açarım.", "Priz arar, gerilirim.", "Kapanırsa kapansın."),
            q("Günlük ekran süresi?", "2 saatten az.", "3-4 saat.", "5-6 saat.", "6 saatten fazla."),
            q("Bildirimler nasıl?", "Önemliler açık.", "Hepsi açık.", "Çoğu kapalı.", "Sadece arama/mesaj."),
            q("Yeni uygulama?", "Hemen denerim.", "Sonra bakarım.", "İndirip unuturum.", "İndirmem."),
            q("Telefon bozuldu.", "Yenilerim.", "Tamir ettiririm.", "Eskiyle idare ederim.", "Ara veririm."),
            q("Yatmadan önce?", "Uzağa koyarım.", "Biraz bakarım.", "Kaydırırken uyurum.", "Elimde kalır."),
            q("Ulaşılamayınca?", "Hemen dönerim.", "Sonra dönerim.", "Görünce dönerim.", "Sessizde kalmış olur."),
            q("Telefon senin için?", "Pratik araç.", "İyi bir cihaz.", "Fark etmez.", "İhtiyaç kadar.")
        ],
        results: {
            A: r("Düzenli batarya", "🔋", "#7BE0AD", "%29", "Dengeli biri", "%8 · Kontrollü", "Telefonu sen yönetiyorsun, şarjın ve düzenin planlı."),
            B: r("Ortalama kullanıcı", "📱", "#FF9F1C", "%27", "Her türlü insan", "%25 · Dengeli", "İhtiyaç olduğunda kullanıyor, abartmıyorsun."),
            C: r("Şarj avcısı", "🪫", "#FF5D8F", "%23", "Anlayışlı biri", "%55 · Tempolu", "Priz ve powerbank radarın hep açık."),
            D: r("Bağımsız kopan", "🚫", "#B388FF", "%21", "Ulaşabilen biri", "%15 · Bağımsız", "Ekrana bağlı kalmadan kendi ritmindesin.")
        },
        extendedResults: [
            r("Düzenli batarya", "🔋", "#7BE0AD", "%10", "Dengeli biri", "%8 · Kontrollü", "Telefonu sen yönetiyorsun, şarjın ve düzenin planlı."),
            r("Ortalama kullanıcı", "📱", "#FF9F1C", "%10", "Her türlü insan", "%25 · Dengeli", "İhtiyaç olduğunda kullanıyor, abartmıyorsun."),
            r("Şarj avcısı", "🪫", "#FF5D8F", "%10", "Anlayışlı biri", "%55 · Tempolu", "Priz ve powerbank radarın hep açık."),
            r("Bağımsız kopan", "🚫", "#B388FF", "%10", "Ulaşabilen biri", "%15 · Bağımsız", "Ekrana bağlı kalmadan kendi ritmindesin."),
            r("Güç tasarrufu ustası", "⚡", "#3A86FF", "%10", "Rahat biri", "%19 · Tutumlu", "Parlaklık ve ayarlarla bataryayı sonuna kadar götürüyorsun."),
            r("Gece şarj unutkanı", "🌙", "#C6FF3D", "%10", "Sabırlı biri", "%32 · Dalgalı", "Sabah %20 ile uyanıp günü esnek idare ediyorsun."),
            r("Bildirim filtreleyici", "🔕", "#7BE0AD", "%10", "Odaklı biri", "%12 · Odaklı", "Gereksiz bildirimleri kapatıp kafanı rahat tutuyorsun."),
            r("Ekran molacısı", "🌿", "#FF9F1C", "%10", "Samimi biri", "%14 · Huzurlu", "Telefonu bırakıp gerçek hayata dönmeyi biliyorsun."),
            r("Hızlı dönüş yapan", "📞", "#3A86FF", "%10", "Açık biri", "%17 · İlgili", "Cevapsız aramaları ve mesajları aksatmadan dönüyorsun."),
            r("Pratik sade", "📟", "#B388FF", "%10", "Sade biri", "%15 · Sade", "Az uygulama, net işlev ve sade kullanım.")
        ]
    },
    {
        id: "yemek-pisirme",
        title: "Mutfakta hangi aşçısın?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "👨‍🍳",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Tarifi harfiyen uygulayan mı, göz kararı yapan mı, yoksa sipariş veren mi?",
        questions: [
            q("Yemek yapmaya karar verdin.", "Tarif ve ölçü.", "Dolaptakilerle üretirim.", "Sipariş veririm.", "Danışarak yaparım."),
            q("Tarifte olmayan malzeme var.", "Aynen uygularım.", "Yakın bir şeyle değiştiririm.", "Atlarım.", "Kendi versiyonumu yaparım."),
            q("Yemek ocakta, sen?", "Başında beklerim.", "Başka iş de yaparım.", "Dalarım.", "Kendi haline bırakırım."),
            q("Tuzu az.", "Ölçüyle eklerim.", "Göz kararı eklerim.", "Sofrada eklenir.", "Olduğu gibi yerim."),
            q("Misafir gelecek.", "Önceden planlarım.", "Taze malzeme alırım.", "Pratik çözüm bulurum.", "Birlikte hazırlarız."),
            q("Yemek tam tutmadı.", "Sebebini ararım.", "Bir dahakine denerim.", "Güler geçerim.", "Sorun etmem."),
            q("Mutfakta en sevdiğin?", "Düzenli olması.", "Her şeyin el altında olması.", "Yemek ve sohbet.", "Kalabalık hazırlık."),
            q("Bulaşık nasıl?", "Hemen yıkarım.", "Sonra topluca.", "Birikir.", "Makineye atarım."),
            q("Yeni tarif?", "Adım adım.", "Kendi yorumumla.", "Temkinli.", "Arkadaşlarla."),
            q("Yemek sonrası?", "Toplar, temizlerim.", "Biraz dinlenirim.", "Sonraya bırakırım.", "Sırayla.")
        ],
        results: {
            A: r("Tarif ustası", "📖", "#3A86FF", "%26", "Düzenli yardımcı", "%15 · Titiz", "Ölçülü, planlı ve tutarlı sonuçlar alıyorsun."),
            B: r("Göz kararı aşçı", "🥄", "#FF9F1C", "%28", "Esnek yardımcı", "%25 · Yaratıcı", "Kendi dokunuşunla pratik ve lezzetli işler çıkarıyorsun."),
            C: r("Sipariş kralı", "🛵", "#FF5D8F", "%24", "Mutfak sever biri", "%35 · Pratik", "Zaman ve enerjiyi en pratik yoldan yönetiyorsun."),
            D: r("Toplu mutfak", "👥", "#B388FF", "%22", "Sosyal aşçı", "%20 · Paylaşımcı", "Mutfakta sohbeti ve paylaşımı seviyorsun.")
        },
        extendedResults: [
            r("Tarif ustası", "📖", "#3A86FF", "%10", "Düzenli yardımcı", "%15 · Titiz", "Ölçülü, planlı ve tutarlı sonuçlar alıyorsun."),
            r("Göz kararı aşçı", "🥄", "#FF9F1C", "%10", "Esnek yardımcı", "%25 · Yaratıcı", "Kendi dokunuşunla pratik ve lezzetli işler çıkarıyorsun."),
            r("Sipariş kralı", "🛵", "#FF5D8F", "%10", "Mutfak sever biri", "%35 · Pratik", "Zaman ve enerjiyi en pratik yoldan yönetiyorsun."),
            r("Toplu mutfak", "👥", "#B388FF", "%10", "Sosyal aşçı", "%20 · Paylaşımcı", "Mutfakta sohbeti ve paylaşımı seviyorsun."),
            r("Hızlı tava ustası", "🍳", "#7BE0AD", "%10", "Aç dostlar", "%16 · Hızlı", "On dakikada sıcak ve doyurucu bir şeyler çıkarıyorsun."),
            r("Baharat & sos denemecisi", "🌶️", "#C6FF3D", "%10", "Meraklı damak", "%23 · Deneysel", "Tat dengesini kurcalamaktan çekinmiyorsun."),
            r("Temiz mutfak şefi", "🧼", "#3A86FF", "%10", "Düzenli biri", "%11 · Düzenli", "Pişirirken bile etrafı toplu tutuyorsun."),
            r("Gece atıştırmacısı", "🌙", "#FF9F1C", "%10", "Gece kuşu", "%21 · Rahat", "Gece yarısı dolaptan harikalar yaratabiliyorsun."),
            r("Klasik lezzet koruyucusu", "🍲", "#7BE0AD", "%10", "Samimi biri", "%13 · Geleneksel", "Bilinen, sevilen ve güven veren tariflerden şaşmıyorsun."),
            r("Sunum ve keyif insanı", "🍽️", "#B388FF", "%10", "Keyifli biri", "%18 · Özenli", "Yemeğin tadı kadar masadaki keyfe de özeniyorsun.")
        ]
    },
    {
        id: "spor-tipi",
        title: "Spor salonunda hangi tipsin?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "💪",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Programlı çalışan mı, aynaya bakan mı, yoksa sohbet eden mi?",
        questions: [
            q("Salona girdin, ilk ne?", "Isınma ve program.", "Aynaya bakarım.", "Müzik açarım.", "Hocaya danışırım."),
            q("Yanına biri geldi.", "Devam ederim.", "Tempo artırırım.", "Sıra veririm.", "Form konuşurum."),
            q("Antrenman sonrası?", "Soğuma ve esneme.", "Son bir bakış.", "Hemen çıkarım.", "İçecek ve sohbet."),
            q("Tanıdık gördün.", "Selam verir devam ederim.", "Sohbet ederim.", "Odaklanırım.", "Beraber çalışalım derim."),
            q("Hangi bölge?", "Dengeli tüm vücut.", "Üst bölge.", "Merkez/karın.", "Alt bölge/bacak."),
            q("Süre ne kadar?", "45 dk planlı.", "1 saat.", "Esnek.", "30 dk yoğun."),
            q("Beslenme?", "Takip ederim.", "Dengeli.", "Esnek.", "Pratik."),
            q("En sevmeyeceğin şey?", "Düzensizlik.", "Kalabalık.", "Havalandırmasızlık.", "Alet işgali."),
            q("Arkadaşın spora başladı.", "Program veririm.", "Beraber gideriz.", "Motivasyon veririm.", "Kendi hızında bırakırım."),
            q("Aynaya bakar mısın?", "Gelişimi görmek için.", "Arada.", "Pek değil.", "Kısa bir kontrol.")
        ],
        results: {
            A: r("Disiplinli sporcu", "📋", "#7BE0AD", "%27", "Programlı biri", "%10 · Kararlı", "Planlı, düzenli ve istikrarlı ilerliyorsun."),
            B: r("Ayna sporcusu", "🪞", "#FF9F1C", "%24", "Rahat biri", "%40 · Odaklı", "Formu ve görünümü takip ediyorsun."),
            C: r("Sosyal sporcu", "🗣️", "#FF5D8F", "%26", "Odaklı biri", "%35 · Sosyal", "Antrenman ile sohbeti bir arada yürütüyorsun."),
            D: r("Yoğun programcı", "⏱️", "#3A86FF", "%23", "Sabırlı biri", "%25 · Verimli", "Kısa sürede tempolu iş çıkarıyorsun.")
        },
        extendedResults: [
            r("Disiplinli sporcu", "📋", "#7BE0AD", "%10", "Programlı biri", "%10 · Kararlı", "Planlı, düzenli ve istikrarlı ilerliyorsun."),
            r("Ayna sporcusu", "🪞", "#FF9F1C", "%10", "Rahat biri", "%40 · Odaklı", "Formu ve görünümü takip ediyorsun."),
            r("Sosyal sporcu", "🗣️", "#FF5D8F", "%10", "Odaklı biri", "%35 · Sosyal", "Antrenman ile sohbeti bir arada yürütüyorsun."),
            r("Yoğun programcı", "⏱️", "#3A86FF", "%10", "Sabırlı biri", "%25 · Verimli", "Kısa sürede tempolu iş çıkarıyorsun."),
            r("Kulaklık & odak modu", "🎧", "#7BE0AD", "%10", "Sakin biri", "%12 · Odaklı", "Müziğe girip kendi setlerini sessizce tamamlıyorsun."),
            r("Kardiyo & kondisyoncu", "🏃", "#3A86FF", "%10", "Enerjik biri", "%15 · Dayanıklı", "Temponu ve nefesini yukarıda tutmayı seviyorsun."),
            r("Yeni başlayan hevesli", "🌱", "#C6FF3D", "%10", "Sabırlı hoca", "%18 · Hevesli", "Adım adım öğrenip alışkanlık oturtmaya çalışıyorsun."),
            r("Esneklik & toparlanma", "🧘", "#FF9F1C", "%10", "Dengeli biri", "%11 · Huzurlu", "Kasları rahatlatmak ve esnemek senin için değerli."),
            r("Partnerle çalışan", "🤝", "#B388FF", "%10", "Uyumlu biri", "%16 · Destekçi", "Birlikte gitmenin motivasyonuna güveniyorsun."),
            r("Kendi hızında takılan", "🍃", "#7BE0AD", "%10", "Rahat biri", "%14 · Rahat", "Kasmadan, keyif alarak düzenli hareket ediyorsun.")
        ]
    },
    {
        id: "kitap-tipi",
        title: "Hangi kitap tipsin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "📚",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Roman mı, klasik mi, araştırma mı, yoksa kısa metinler mi?",
        questions: [
            q("Kitapçıda ilk nereye?", "Yeni romanlara.", "Klasiklere.", "Araştırma / biyografi.", "Dergi ve kısa okumalar."),
            q("Kitabı nasıl seçersin?", "Adı ve kapağı.", "Öneri ve yorum.", "İlk sayfa akıcılığı.", "Arkadaş tavsiyesi."),
            q("Okurken ortamın?", "Sessiz ve tek.", "Arka planda müzik.", "Kafe.", "Yatakta."),
            q("Kitap bitince?", "Yeni kitaba geçerim.", "Etkisinde kalırım.", "Not çıkarırım.", "Tavsiye ederim."),
            q("En sevdiğin tür?", "Roman / hikâye.", "Biyografi / gerçek.", "Deneme / şiir.", "Psikoloji / inceleme."),
            q("Yarıda bırakmak?", "Nadiren.", "Sıkılırsam bırakırım.", "Genelde bitiririm.", "Merak edersem dönerim."),
            q("Kütüphanen?", "Düzenli.", "Dağınık ama canlı.", "Seçici.", "Sırasını bekleyenler var."),
            q("Okurken telefon?", "Uzağa koyarım.", "Sessizde.", "Arada bakarım.", "Yavaşlatabiliyor."),
            q("Öneri istenince?", "Liste yaparım.", "Favorimi söylerim.", "Türe göre seçerim.", "Okuma alışkanlığına göre."),
            q("Format tercihin?", "Basılı.", "E-kitap.", "Fark etmez.", "Sesli.")
        ],
        results: {
            A: r("Roman kurdu", "📖", "#3A86FF", "%28", "Hikâye seven biri", "%15 · Hayalperest", "Yeni dünyalara ve karakterlere dalmayı seviyorsun."),
            B: r("Klasik avcısı", "🏛️", "#FF9F1C", "%24", "Derin düşünen biri", "%20 · Ciddi", "Zamana direnen metinler ilgini çekiyor."),
            C: r("İnceleme & gelişim okuru", "📈", "#7BE0AD", "%25", "Meraklı biri", "%30 · Hedefli", "Altını çizip not çıkaran, öğrenmeye dönük okur."),
            D: r("Dergi & kısa metin", "🗞️", "#FF5D8F", "%23", "Rahat biri", "%18 · Pratik", "Kısa, öz ve çarpıcı metinler senin tarzın.")
        },
        extendedResults: [
            r("Roman kurdu", "📖", "#3A86FF", "%10", "Hikâye seven biri", "%15 · Hayalperest", "Yeni dünyalara ve karakterlere dalmayı seviyorsun."),
            r("Klasik avcısı", "🏛️", "#FF9F1C", "%10", "Derin düşünen biri", "%20 · Ciddi", "Zamana direnen metinler ilgini çekiyor."),
            r("İnceleme & gelişim okuru", "📈", "#7BE0AD", "%10", "Meraklı biri", "%30 · Hedefli", "Altını çizip not çıkaran, öğrenmeye dönük okur."),
            r("Dergi & kısa metin", "🗞️", "#FF5D8F", "%10", "Rahat biri", "%18 · Pratik", "Kısa, öz ve çarpıcı metinler senin tarzın."),
            r("Sesli kitap dinleyicisi", "🎧", "#3A86FF", "%10", "Yürüyüşçü biri", "%14 · Pratik", "Yolda veya işte dinleyerek okumayı seviyorsun."),
            r("Biyografi & tarih okuru", "📜", "#C6FF3D", "%10", "Meraklı biri", "%17 · Araştırmacı", "Gerçek hayat hikâyeleri ve dönemler ilgini çekiyor."),
            r("Gece yarısı okuru", "🌙", "#B388FF", "%10", "Sakin biri", "%16 · Dingin", "Uykudan önce birkaç sayfa ile kafanı boşaltıyorsun."),
            r("Altı çizili defterci", "✏️", "#7BE0AD", "%10", "Odaklı biri", "%19 · Dikkatli", "Beğendiğin cümleleri mutlaka işaretliyorsun."),
            r("Kafe okuru", "☕", "#FF9F1C", "%10", "Keyifli biri", "%13 · Keyifli", "Kahve ve sessiz bir masa eşliğinde okumayı seviyorsun."),
            r("Seçici okur", "📚", "#3A86FF", "%10", "Sabırlı biri", "%21 · Seçici", "Her kitabı okumuyor, gerçekten içine sineni seçiyorsun.")
        ]
    },
    {
        id: "alisveris-tipi",
        title: "Alışverişte hangi tipsin?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🛒",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "Listeyle giden mi, fiyatları karşılaştıran mı, yoksa spontane alan mı?",
        questions: [
            q("Alışveriş öncesi?", "Liste ve bütçe.", "Kabaca fikir.", "Spontane.", "Fiyat karşılaştırma."),
            q("Markete girince ilk?", "Listeye göre.", "İndirimlere bakarım.", "Atıştırmalık.", "Gözüme çarpanlara."),
            q("İndirimde ihtiyaç dışı ürün?", "Almam.", "Lazım olur diye düşünürüm.", "Tartar, karar veririm.", "Fırsatı değerlendiririm."),
            q("Kasada tutar yüksek çıktı.", "Gereksizi çıkarırım.", "Öderim.", "Kartla geçerim.", "Şaşırır, öderim."),
            q("Alışveriş sonrası?", "Kontrol ederim.", "Yerleştiririm.", "Bir süre bekler.", "Denerim."),
            q("Online mı mağaza mı?", "Mağaza.", "Online.", "İkisi de.", "Karşılaştırarak."),
            q("Beğendin ama pahalı.", "Alternatif ararım.", "Düşünürüm.", "İndirim beklerim.", "Bütçeme uydururum."),
            q("Kiminle alışveriş?", "Yalnız.", "Arkadaşla.", "Kalabalıkla.", "Fark etmez."),
            q("Beğenmezsen?", "İade/değişim.", "Alışmaya çalışırım.", "Kenarda kalır.", "İhtiyacı olana veririm."),
            q("Alışveriş sonrası his?", "Rahat.", "Düşünceli.", "Memnun.", "Yorgun.")
        ],
        results: {
            A: r("Liste ustası", "📝", "#3A86FF", "%28", "Düzenli alışverişçi", "%10 · Planlı", "Listen hazır, bütçen belli, net ilerliyorsun."),
            B: r("İndirim avcısı", "🏷️", "#FF9F1C", "%26", "Fırsatçı biri", "%35 · Ekonomik", "İyi fırsatları ve kampanyaları yakalıyorsun."),
            C: r("Spontane alışverişçi", "🎲", "#FF5D8F", "%23", "Kararsız biri", "%45 · Spontane", "Anlık isteklere göre karar verebiliyorsun."),
            D: r("Online karşılaştırmacı", "💻", "#B388FF", "%23", "Sabırlı biri", "%30 · Pratik", "Fiyat ve yorum bakarak karar veriyorsun.")
        },
        extendedResults: [
            r("Liste ustası", "📝", "#3A86FF", "%10", "Düzenli alışverişçi", "%10 · Planlı", "Listen hazır, bütçen belli, net ilerliyorsun."),
            r("İndirim avcısı", "🏷️", "#FF9F1C", "%10", "Fırsatçı biri", "%35 · Ekonomik", "İyi fırsatları ve kampanyaları yakalıyorsun."),
            r("Spontane alışverişçi", "🎲", "#FF5D8F", "%10", "Kararsız biri", "%45 · Spontane", "Anlık isteklere göre karar verebiliyorsun."),
            r("Online karşılaştırmacı", "💻", "#B388FF", "%10", "Sabırlı biri", "%30 · Pratik", "Fiyat ve yorum bakarak karar veriyorsun."),
            r("Hızlı bitirici", "⚡", "#7BE0AD", "%10", "Sabırlı dostlar", "%14 · Hızlı", "Ne alacağını bilir, vakit kaybetmeden çıkarsın."),
            r("Kalite & ömür odaklı", "🛡️", "#3A86FF", "%10", "Dengeli biri", "%13 · Seçici", "Uzun ömürlü ve sağlam olanı tercih ediyorsun."),
            r("Atıştırmalık & ikramcı", "🍫", "#C6FF3D", "%10", "Paylaşımcı biri", "%18 · Cömert", "Sepete mutlaka paylaşmalık bir şeyler ekliyorsun."),
            r("Sepet bekletici", "🛒", "#FF9F1C", "%10", "Analitik biri", "%22 · Temkinli", "Sepete atıp bir gün bekleten, öyle karar veren."),
            r("Mağaza gezgini", "🛍️", "#B388FF", "%10", "Rahat biri", "%20 · Gezgin", "Dokunarak, görerek seçmeyi seviyorsun."),
            r("Minimalist alıcı", "🍃", "#7BE0AD", "%10", "Sade biri", "%11 · Sade", "Az ama işe yarar şeylerle yetiniyorsun.")
        ]
    },
    {
        id: "kafe-tipi",
        title: "Kafede hangi müşterisin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "☕",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Köşede odaklanan mı, arkadaşlarıyla sohbet eden mi, yoksa ortamı izleyen mi?",
        questions: [
            q("Kafede nereye oturursun?", "Pencere / sakin köşe.", "Ortada, görünür yerde.", "Priz yakınında.", "Boş olan yere."),
            q("Siparişin?", "Filtre kahve / sade.", "Sütlü / özel kahve.", "Tatlı eşlikçi.", "Ruh halime göre."),
            q("Kafede ne yaparsın?", "Okur / çalışırım.", "Sohbet ederim.", "Fotoğraf / telefon.", "İnsanları izlerim."),
            q("Ne kadar kalırsın?", "1-2 saat.", "Uzun sohbet.", "Kısa mola.", "Sohbet akarsa uzar."),
            q("Hesap gelince?", "Hemen öderim.", "Sohbet bitince.", "İncelik bırakırım.", "Paylaşırız."),
            q("Wi-Fi / priz?", "İşim varsa bakarım.", "Sohbet için geldim.", "Ara sıra.", "Gerekirse."),
            q("Yan masa gürültülü.", "Rahatsız olurum ama idare ederim.", "Yer değiştiririm.", "Sakinlik ararım.", "Güler geçerim."),
            q("Çıkarken?", "Masayı toplu bırakırım.", "Teşekkür ederim.", "Hızlı çıkarım.", "Anı bırakırım."),
            q("En sevdiğin kafe?", "Sakin ve çalışılabilir.", "Canlı ve sohbetlik.", "Ferah ve estetik.", "Samimi mahalle kafesi."),
            q("Tanıdık gördün.", "Selam verir geçerim.", "Yanına otururum.", "Görmezden gelmem ama kısa.", "El sallar geçerim.")
        ],
        results: {
            A: r("Sakin köşe", "📖", "#7BE0AD", "%27", "Sessiz biri", "%10 · İçe dönük", "Kendi dünyanda sakin ve odaklı vakit geçiriyorsun."),
            B: r("Sosyal kafe", "🗣️", "#FF9F1C", "%26", "Sohbet eden biri", "%30 · Dışa dönük", "Kahve ve uzun muhabbet senin için en keyifli ikili."),
            C: r("Estetik & an avcısı", "📸", "#FF5D8F", "%23", "Rahat biri", "%35 · Görsel", "Mekânın atmosferini ve detaylarını yakalıyorsun."),
            D: r("Rahat müşteri", "🪑", "#3A86FF", "%24", "Her türlü insan", "%15 · Rahat", "Kafede bulunmanın ve anın tadını çıkarıyorsun.")
        },
        extendedResults: [
            r("Sakin köşe", "📖", "#7BE0AD", "%10", "Sessiz biri", "%10 · İçe dönük", "Kendi dünyanda sakin ve odaklı vakit geçiriyorsun."),
            r("Sosyal kafe", "🗣️", "#FF9F1C", "%10", "Sohbet eden biri", "%30 · Dışa dönük", "Kahve ve uzun muhabbet senin için en keyifli ikili."),
            r("Estetik & an avcısı", "📸", "#FF5D8F", "%10", "Rahat biri", "%35 · Görsel", "Mekânın atmosferini ve detaylarını yakalıyorsun."),
            r("Rahat müşteri", "🪑", "#3A86FF", "%10", "Her türlü insan", "%15 · Rahat", "Kafede bulunmanın ve anın tadını çıkarıyorsun."),
            r("Çalışkan masacı", "💻", "#7BE0AD", "%10", "Sakin biri", "%14 · Odaklı", "Notlarını ve işlerini kafede akıtmayı seviyorsun."),
            r("Tatlı & kahve ikilisi", "🍰", "#C6FF3D", "%10", "Keyifli dostlar", "%16 · Keyifli", "Kahvenin yanına mutlaka tatlı bir eşlikçi seçiyorsun."),
            r("Gözlemci misafir", "👀", "#B388FF", "%10", "Samimi biri", "%18 · Gözlemci", "Şehrin akışını cam kenarından izlemek sana iyi geliyor."),
            r("Hızlı mola veren", "⏱️", "#3A86FF", "%10", "Tempolu biri", "%19 · Pratik", "Kısa bir mola alıp yoluna devam ediyorsun."),
            r("Mahalle kafesi müdavimi", "☕", "#FF9F1C", "%10", "Sıcak biri", "%12 · Samimi", "Samimi ve bildik yerleri seviyorsun."),
            r("Akşamüstü kahvecisi", "🌇", "#C6FF3D", "%10", "Huzurlu biri", "%15 · Dingin", "Günün yorgunluğunu akşamüstü kahvesiyle atıyorsun.")
        ]
    },
    {
        id: "hafta-sonu-tipi",
        title: "Hafta sonu hangi tipsin?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "🎉",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Evde dinlenen mi, gezen mi, yoksa akışa bırakan mı?",
        questions: [
            q("Cuma akşamı?", "Dışarı planı.", "Ev ve film/dizi.", "Arkadaşlarla haberleşirim.", "Rahat takılırım."),
            q("Cumartesi sabahı?", "Erken kalkarım.", "Geç uyanırım.", "Yorgunluk atarım.", "Keyfime göre."),
            q("Hafta sonu planı?", "Dolu dolu.", "Esnek plan.", "Spontane.", "Kendi halimde."),
            q("Hava güzel.", "Dışarı çıkarım.", "Balkon / açık hava.", "Pencere / serinlik.", "Kısa yürüyüş."),
            q("Arkadaşlar buluşuyor.", "Giderim.", "Erken dönerim.", "Evde kalırım.", "Moduma göre."),
            q("Pazar günü?", "Aktif / gezi.", "Sakin ev günü.", "Haftaya hazırlık.", "Dinlenme."),
            q("En sevdiğin şey?", "Özgürlük.", "Uyku.", "Sohbet.", "Hiçbir şey yapmamak."),
            q("Cumartesi akşamı davet?", "Kabul ederim.", "Duruma göre.", "Reddederim.", "Kısa kalırım."),
            q("Hafta sonu iş?", "Asla.", "Acilse.", "Eksik varsa.", "Ufak tefek."),
            q("Pazar akşamı hissi?", "Haftaya hazır.", "Biraz daha sürse.", "Yarın başlıyor.", "Sakin.")
        ],
        results: {
            A: r("Aktif gezgin", "🏃", "#FF5D8F", "%28", "Sakin arkadaş", "%15 · Enerjik", "Hafta sonunu dolu dolu değerlendiriyorsun."),
            B: r("Ev kuşu", "🏠", "#7BE0AD", "%26", "Dışarı çıkan biri", "%10 · Rahat", "Ev ve dinlenme senin şarj kaynağın."),
            C: r("Sosyal kelebek", "🦋", "#FF9F1C", "%24", "Evde kalan biri", "%35 · Sosyal", "Arkadaş ve buluşma trafiğin canlı."),
            D: r("Esnek dinlenmeci", "🛋️", "#B388FF", "%22", "Tempolu biri", "%20 · Dengeli", "Hafta içi tempodan sonra kendi hızına dönüyorsun.")
        },
        extendedResults: [
            r("Aktif gezgin", "🏃", "#FF5D8F", "%10", "Sakin arkadaş", "%15 · Enerjik", "Hafta sonunu dolu dolu değerlendiriyorsun."),
            r("Ev kuşu", "🏠", "#7BE0AD", "%10", "Dışarı çıkan biri", "%10 · Rahat", "Ev ve dinlenme senin şarj kaynağın."),
            r("Sosyal kelebek", "🦋", "#FF9F1C", "%10", "Evde kalan biri", "%35 · Sosyal", "Arkadaş ve buluşma trafiğin canlı."),
            r("Esnek dinlenmeci", "🛋️", "#B388FF", "%10", "Tempolu biri", "%20 · Dengeli", "Hafta içi tempodan sonra kendi hızına dönüyorsun."),
            r("Pazar hazırlıkçısı", "🗓️", "#3A86FF", "%10", "Spontane biri", "%16 · Düzenli", "Pazar akşamı haftayı toparlayıp pazartesiye hazır giriyorsun."),
            r("Geç uyanan keyifçi", "☀️", "#C6FF3D", "%10", "Erken kalkan biri", "%14 · Rahat", "Alarm kurmadan uyanmanın tadını çıkarıyorsun."),
            r("Kısa kaçamakçı", "🚗", "#FF9F1C", "%10", "Ev kuşu", "%21 · Gezgin", "Yakın bir yere gidip gün içinde tazeleniyorsun."),
            r("Hobi & üretimci", "🛠️", "#7BE0AD", "%10", "Rahat biri", "%17 · Üretken", "Hafta sonu kendi sevdiğin işlere vakit ayırıyorsun."),
            r("Dizi & oyun maratoncusu", "🎮", "#B388FF", "%10", "Sosyal biri", "%25 · Keyifli", "Ekran başında keyifli bir hafta sonu kuruyorsun."),
            r("Sakin yürüyüşçü", "🌿", "#3A86FF", "%10", "Tempolu biri", "%12 · Huzurlu", "Temiz hava ve sakin yürüyüşle kafanı boşaltıyorsun.")
        ]
    },
    {
        id: "sinav-tipi",
        title: "Sınavda hangi tipsin?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "📝",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Önceden hazırlanan mı, dengeli giden mi, yoksa son gece toparlayan mı?",
        questions: [
            q("Sınav belli oldu.", "Hemen plan yaparım.", "Bir hafta önce başlarım.", "Son gece başlarım.", "Önceki derste toparlarım."),
            q("Sınav sabahı?", "Erken tekrar.", "Sakin kahvaltı.", "Son notlara bakarım.", "Hızlı çıkış."),
            q("Zor soru gördün.", "Atlar, dönerim.", "Bildiğimle yazarım.", "Mantık yürütürüm.", "Dikkatle okurum."),
            q("Sınav bitti.", "Kontrol ederim.", "Tartışırım.", "Bitti, geçerim.", "Sonucu beklerim."),
            q("Sonuç açıklandı.", "Beklediğim gibi.", "Fena değil.", "Sürpriz.", "Hedefime bakarım."),
            q("Çalışma ortamı?", "Sessiz ve düzenli.", "Kütüphane.", "Evde rahat.", "Kafe."),
            q("Çalışırken?", "Not/özet çıkarırım.", "Okur, anlarım.", "Ara veririm.", "Müzikle."),
            q("Önceki gece?", "Erken uyurum.", "Tekrar yaparım.", "Gece çalışırım.", "Sakin kalırım."),
            q("Not/yardım istenince?", "Paylaşırım.", "Duruma göre.", "Beraber bakarız.", "Elimden geleni yaparım."),
            q("Sınav stresi?", "Planla çözerim.", "Sakin kalırım.", "Konuşarak atlatırım.", "Çalışarak azaltırım.")
        ],
        results: {
            A: r("Planlı öğrenci", "📚", "#7BE0AD", "%27", "Rahat arkadaş", "%5 · Disiplinli", "Önceden hazırlanıyor, düzeni koruyorsun."),
            B: r("Dengeli öğrenci", "⚖️", "#3A86FF", "%25", "Her türlü arkadaş", "%20 · Dengeli", "Çalışma ve dinlenme dengesini kuruyorsun."),
            C: r("Son gece kahramanı", "🌙", "#FF9F1C", "%26", "Sabırlı arkadaş", "%45 · Tempolu", "Süre daralınca hızlanıyor, toparlamaya çalışıyorsun."),
            D: r("Soğukkanlı sınava giren", "😎", "#FF5D8F", "%22", "Çalışkan arkadaş", "%25 · Sakin", "Panik yapmadan elindekiyle en iyisini çıkarmaya bakıyorsun.")
        },
        extendedResults: [
            r("Planlı öğrenci", "📚", "#7BE0AD", "%10", "Rahat arkadaş", "%5 · Disiplinli", "Önceden hazırlanıyor, düzeni koruyorsun."),
            r("Dengeli öğrenci", "⚖️", "#3A86FF", "%10", "Her türlü arkadaş", "%20 · Dengeli", "Çalışma ve dinlenme dengesini kuruyorsun."),
            r("Son gece kahramanı", "🌙", "#FF9F1C", "%10", "Sabırlı arkadaş", "%45 · Tempolu", "Süre daralınca hızlanıyor, toparlamaya çalışıyorsun."),
            r("Soğukkanlı sınava giren", "😎", "#FF5D8F", "%10", "Çalışkan arkadaş", "%25 · Sakin", "Panik yapmadan elindekiyle en iyisini çıkarmaya bakıyorsun."),
            r("Özet & not çıkarıcı", "✍️", "#7BE0AD", "%10", "Sakin dostlar", "%12 · Sistemli", "Kendi notlarınla konuları sadeleştiriyorsun."),
            r("Kütüphane müdavimi", "🏛️", "#3A86FF", "%10", "Odaklı biri", "%14 · Odaklı", "Ortama girince odaklanman açılıyor."),
            r("Çıkmış soru analizcisi", "🎯", "#C6FF3D", "%10", "Pratik biri", "%16 · Stratejik", "Soru mantığını ve kalıpları çözerek ilerliyorsun."),
            r("Grup tekrarçısı", "👥", "#FF9F1C", "%10", "Sosyal biri", "%18 · Paylaşımcı", "Birlikte konuşup tartışarak konuyu pekiştiriyorsun."),
            r("Zaman yönetimcisi", "⏱️", "#B388FF", "%10", "Rahat biri", "%15 · Kontrollü", "Sınav süresini ve soru dağılımını iyi ayarlıyorsun."),
            r("Sabah tekrarçısı", "☀️", "#7BE0AD", "%10", "Akşamcı biri", "%19 · Sabahçı", "Sabah zihninin açıldığını hissedip son tekrarı o zaman yapıyorsun.")
        ]
    },
 {
        id: "absurt-hangi-hayvansin",
        title: "Hangi Hayvansın?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🦊",
        bannerColor: "#F6DDD3",
        duration: "2 dk",
        trending: true,
        desc: "Doğada veya mahallede dolaşsan hangi canlı olurdun? İçgüdülerine bakalım.",
        questions: [
            q("Ormanda veya kalabalıkta ilk tepkin?", "Etrafı koklar, en akıllı yolu seçerim.", "Sessizce yüksek bir yerden izlerim.", "Enerjim varsa ortama dalarım.", "Kendi sakin alanımda dinlenirim."),
            q("Yiyecek veya fırsat görünce?", "Hızlı ve akıllıca hamle yaparım.", "Sabırla doğru anı beklerim.", "Hemen ilk ben atlarım.", "Paylaşır veya keyfime bakarım."),
            q("Tehlike veya gerginlik anında?", "Kurnazca yön değiştiririm.", "Dikkat kesilir, tetikte dururum.", "Sesimi/duruşumu yükseltirim.", "Gözden kaybolup sakinleşirim."),
            q("Uyku ve dinlenme düzenin?", "Gece aktif, gündüz esnek.", "Kısa ama derin molalar.", "Enerji bitince birden uyku.", "Uzun ve rahat keyif."),
            q("Sürü / grup içindeki yerin?", "Yolu bulan akıl.", "Gözcü / koruyucu.", "Neşeli ve hareketli üye.", "Kendi halinde takılan."),
            q("Merak duygun ne durumda?", "Her köşeyi incelerim.", "Ses ve hareket yakalarım.", "Yeni şeylere atlarım.", "Sadece ilgimi çekene bakarım."),
            q("Hava yağmurlu ve serin.", "Kürkü kabartıp yürürüm.", "Kuytu bir yerde beklerim.", "Islanmaktan çekinmem.", "Sıcak bir köşeye kıvrılırım."),
            q("Arkadaşların seni neye benzetir?", "Kurnaz ve pratik.", "Dikkatli ve çevik.", "Enerjik ve hareketli.", "Sakin ve keyifli."),
            q("Özgürlük senin için ne demek?", "Kendi rotamı çizmek.", "Kimseye bağlı olmamak.", "Koşmak ve keşfetmek.", "Rahatça uzanmak."),
            q("Günün sonunda en güzel an?", "Avı/işi bitirip rahatlamak.", "Gözlem yapıp dinlenmek.", "Yorulup keyif yapmak.", "Sıcak bir köşede huzur.")
        ],
        results: {
            A: r("Kurnaz tilki", "🦊", "#F6DDD3", "%25", "Dikkatli baykuş", "%36 · Kurnaz", "Her durumun çıkış yolunu bulan, pratik ve uyanık bir zekâ."),
            B: r("Gece gözlü baykuş", "🦉", "#E8DDF2", "%24", "Sakin vaşak", "%18 · Gözlemci", "Sessizce izliyor, en doğru anda hamle yapıyorsun."),
            C: r("Enerjik golden", "🐕", "#F2E2A9", "%27", "Neşeli dostlar", "%12 · Neşeli", "Ortamı ısıtan, sıcakkanlı ve hareketli bir enerji."),
            D: r("Güneşlenen kedi", "🐈", "#D5E6EE", "%24", "Rahat dostlar", "%20 · Keyifli", "Keyfin yerindeyse dünyadaki en tatlı canlı, istemezsen ulaşılmaz.")
        },
        extendedResults: [
            r("Kurnaz tilki", "🦊", "#F6DDD3", "%10", "Dikkatli baykuş", "%36 · Kurnaz", "Her durumun çıkış yolunu bulan, pratik ve uyanık bir zekâ."),
            r("Gece gözlü baykuş", "🦉", "#E8DDF2", "%10", "Sakin vaşak", "%18 · Gözlemci", "Sessizce izliyor, en doğru anda hamle yapıyorsun."),
            r("Enerjik golden", "🐕", "#F2E2A9", "%10", "Neşeli dostlar", "%12 · Neşeli", "Ortamı ısıtan, sıcakkanlı ve hareketli bir enerji."),
            r("Güneşlenen kedi", "🐈", "#D5E6EE", "%10", "Rahat dostlar", "%20 · Keyifli", "Keyfin yerindeyse dünyadaki en tatlı canlı, istemezsen ulaşılmaz."),
            r("Sabırlı kurt", "🐺", "#D9E8D4", "%10", "Sadık sürü", "%24 · Stratejik", "Sürüsüne bağlı, sabırlı ve uzun vadeli düşünen."),
            r("Yüksekten bakan kartal", "🦅", "#D5E6EE", "%10", "Odaklı ruhlar", "%22 · Bağımsız", "Büyük resmi gören, özgürlüğüne düşkün."),
            r("Çalışkan sincap", "🐿️", "#F2E2A9", "%10", "Pratik dostlar", "%15 · Hareketli", "Hızlı, tedbirli ve her şeye hazırlıklı."),
            r("Sakin panda", "🐼", "#D9E8D4", "%10", "Rahat ruhlar", "%9 · Huzurlu", "Yemek, uyku ve sakinlik senin mutluluk formülün."),
            r("Meraklı yunus", "🐬", "#E8DDF2", "%10", "Sosyal dostlar", "%13 · Oyuncu", "Zeki, sosyal ve etrafına neşe saçan."),
            r("İnatçı keçi", "🐐", "#F6D5D0", "%10", "Azimli tipler", "%44 · İnatçı", "En dik yokuşlara bile tırmanan, vazgeçmeyen ruh.")
        ]
    },
    {
        id: "absurt-hangi-meyvesin",
        title: "Hangi meyvesin?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🍓",
        bannerColor: "#F2E2A9",
        duration: "2 dk",
        trending: false,
        desc: "Tatlı mı, ekşi mi, ferah mı yoksa mevsiminde ortalığı sallayan mı? Meyve sepetindeki yerin belli.",
        questions: [
            q("İnsanların sende ilk fark ettiği şey?", "Tatlı ve sıcak yaklaşımım.", "Ferahlatıcı ve dengeli tavrım.", "Ekşi ama karakterli çıkışlarım.", "Dikkat çeken ve renkli halim."),
            q("Hangi mevsim seni daha iyi anlatır?", "Yaz ve güneş.", "İlkbahar ve tazelik.", "Sonbahar ve olgunluk.", "Her mevsim bulunabilen denge."),
            q("Kalabalık bir sofrada nasıl durursun?", "Herkesin uzanmak istediği yerde.", "Tam ortada, ferahlatıcı.", "Az ama öz, tadı damakta.", "Renk ve neşe katarak."),
            q("Biri sana ters yapınca?", "Tatlılığımı korurum ama mesafe koyarım.", "Sakin kalır, dengeyi bozmam.", "Ekşi yüzümü hemen gösteririm.", "Kendi halime dönerim."),
            q("Arkadaşların seni nasıl tarif eder?", "İç açıcı ve tatlı.", "Ferah ve sade.", "Farklı ve çarpıcı.", "Doyurucu ve keyifli."),
            q("Tatlı mı tuzlu/ekşi mi?", "Tatlıya yakın.", "Taze ve hafif.", "Ekşi ve iddialı.", "Dengeli."),
            q("Yeni ortamlara girerken?", "Sıcak ve sevimli.", "Doğal ve uyumlu.", "Önce nabız ölçerim.", "Dikkat çekerim."),
            q("Seni yoran şey ne?", "Yapaylık ve bayatlık.", "Ağırlık ve bunaltıcılık.", "Sıradanlık.", "Acelecilik."),
            q("En iyi eşlikçin hangisi?", "Soğuk bir içecek / güneş.", "Temiz hava ve sohbet.", "Kahve veya çay.", "Güzel bir masa."),
            q("Tadın nasıl kalsın istersin?", "Unutulmayan tatlı bir iz.", "Ferah ve temiz bir his.", "Keskin ama akılda kalıcı.", "Sıcak ve samimi.")
        ],
        results: {
            A: r("Çilek", "🍓", "#F6D5D0", "%26", "Ferah kavun", "%16 · Tatlı", "Sevimli, dikkat çeken ve insanın içini açan bir enerji."),
            B: r("Karpuz / kavun", "🍉", "#D9E8D4", "%25", "Tatlı çilek", "%11 · Ferah", "Sıcak günlerde insanı ferahlatan, paylaşımı bol."),
            C: r("Ekşi limon", "🍋", "#F2E2A9", "%23", "Tatlı bal/şeker", "%38 · Çarpıcı", "Sıradan değil; tek dokunuşla tadı ve havayı değiştiriyor."),
            D: r("Nar", "🌺", "#E8DDF2", "%26", "Ferah meyveler", "%21 · Zengin", "Dışı ayrı, içi ayrı dolu; her tanesinde farklı bir hikâye var.")
        },
        extendedResults: [
            r("Çilek", "🍓", "#F6D5D0", "%10", "Ferah kavun", "%16 · Tatlı", "Sevimli, dikkat çeken ve insanın içini açan bir enerji."),
            r("Karpuz / kavun", "🍉", "#D9E8D4", "%10", "Tatlı çilek", "%11 · Ferah", "Sıcak günlerde insanı ferahlatan, paylaşımı bol."),
            r("Ekşi limon", "🍋", "#F2E2A9", "%10", "Tatlı bal/şeker", "%38 · Çarpıcı", "Sıradan değil; tek dokunuşla tadı ve havayı değiştiriyor."),
            r("Nar", "🌺", "#E8DDF2", "%10", "Ferah meyveler", "%21 · Zengin", "Dışı ayrı, içi ayrı dolu; her tanesinde farklı bir hikâye var."),
            r("Yeşil elma", "🍏", "#D9E8D4", "%10", "Tatlı armut", "%17 · Taze", "Net, taze ve insanı kendine getiren bir duruş."),
            r("Şeftali", "🍑", "#F6DDD3", "%10", "Yaz güneşi", "%13 · Sıcak", "Yumuşak, sıcak ve samimi bir hava yayıyor."),
            r("Kiraz", "🍒", "#F6D5D0", "%10", "Arkadaş masaları", "%15 · Neşeli", "Küçük ama sevinci büyük, yaz akşamlarının klasiği."),
            r("Portakal", "🍊", "#F2E2A9", "%10", "Sabah güneşi", "%12 · Canlı", "Enerji veren, tazeleyen ve günün temposunu açan."),
            r("İncir", "💜", "#E8DDF2", "%10", "Olgun sohbetler", "%18 · Derin", "Mevsimi gelince değerini iki kat hissettiren özel tat."),
            r("Muz", "🍌", "#F2E2A9", "%10", "Pratik dostlar", "%10 · Pratik", "Her an el altında, pratik ve besleyici klasik.")
        ]
    },

    {
        id: "trafik-tipi",
        title: "Trafikte hangi sürücüsün?",
        category: "absurt",
        categoryLabel: "Absürt",
        emoji: "🚗",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Sakin sürücü mü, tempolu sürücü mü, yoksa yolcu mu?",
        questions: [
            q("Trafikte sıkıştın.", "Müzik açar, beklerim.", "Sabırsızlanırım.", "Telefon/müzik.", "Alternatif bakarım."),
            q("Önüne kırdı.", "Sakin kalırım.", "Tepki veririm.", "Mesafe koyarım.", "Kafamda geçerim."),
            q("Kırmızı ışıkta?", "Sabırla beklerim.", "Hazır beklerim.", "Etrafı izlerim.", "Sakin dururum."),
            q("Yolculuk arkadaşı konuşuyor.", "Dinler, sohbet ederim.", "Kısa cevaplar.", "Müzik açarım.", "Akışına bırakırım."),
            q("Navigasyon ters yön dedi.", "Geri döner, düzeltirim.", "Sinirlenirim.", "Yeni rota açarım.", "Kendi yolumu bulurum."),
            q("Park yeri yok.", "Döner, beklerim.", "Sabırsızlanırım.", "Biraz uzağa park ederim.", "Yol bulurum."),
            q("Uzun yolda?", "Müzik ve keyif.", "Tempolu sürüş.", "Mola veririm.", "Sohbet ederim."),
            q("Araçta ufak ses/sorun?", "Hemen baktırırım.", "İdare ederim.", "Takip ederim.", "Ustasına sorarım."),
            q("Yolculuk bitince?", "Toparlarım.", "Dinlenirim.", "Bir şeyler yerim.", "Yolu anlatırım."),
            q("Rota planı?", "Önceden bakarım.", "Kabaca bakarım.", "Yolda karar.", "Ortak karar.")
        ],
        results: {
            A: r("Sakin sürücü", "🧘", "#7BE0AD", "%28", "Sabırlı yolcu", "%5 · Huzurlu", "Trafik seni germiyor, sakinliğini koruyorsun."),
            B: r("Tempolu sürücü", "⚡", "#FF5D8F", "%24", "Sakin yolcu", "%55 · Tempolu", "Akıcı ve hızlı bir sürüş tarzın var."),
            C: r("Yolcu koltuğu", "💺", "#3A86FF", "%26", "Sürücü biri", "%25 · Rahat", "Yolculuğun keyfini yan koltukta çıkarıyorsun."),
            D: r("Rota bulucu", "🗺️", "#FF9F1C", "%22", "Planlı yolcu", "%30 · Pratik", "Yol değişse de alternatif bulmayı biliyorsun.")
        },
        extendedResults: [
            r("Sakin sürücü", "🧘", "#7BE0AD", "%10", "Sabırlı yolcu", "%5 · Huzurlu", "Trafik seni germiyor, sakinliğini koruyorsun."),
            r("Tempolu sürücü", "⚡", "#FF5D8F", "%10", "Sakin yolcu", "%55 · Tempolu", "Akıcı ve hızlı bir sürüş tarzın var."),
            r("Yolcu koltuğu", "💺", "#3A86FF", "%10", "Sürücü biri", "%25 · Rahat", "Yolculuğun keyfini yan koltukta çıkarıyorsun."),
            r("Rota bulucu", "🗺️", "#FF9F1C", "%10", "Planlı yolcu", "%30 · Pratik", "Yol değişse de alternatif bulmayı biliyorsun."),
            r("Mola & manzara şoförü", "🌇", "#C6FF3D", "%10", "Keyifli yolcu", "%12 · Keyifli", "Acele etmeden molalarla yolculuğu keyfe çeviriyorsun."),
            r("DJ koltuğu", "🎧", "#B388FF", "%10", "Müzik severler", "%18 · Enerjik", "Arabadaki çalma listesinin sorumlusu sensin."),
            r("Dikkatli gözlemci", "👀", "#3A86FF", "%10", "Rahat yolcu", "%11 · Dikkatli", "Aynaları ve etrafı sürekli kontrol eden temkinli sürücü."),
            r("Uzun yol dostu", "🛣️", "#7BE0AD", "%10", "Sohbetçi yolcu", "%14 · Dayanıklı", "Uzun yolda direksiyon başında yorulmadan ilerliyorsun."),
            r("Park ustası", "🅿️", "#FF9F1C", "%10", "Sabırlı biri", "%16 · Pratik", "En dar yerlere bile sakinlikle park edebiliyorsun."),
            r("Rahat gezgin", "🚗", "#7BE0AD", "%10", "Planlı biri", "%15 · Rahat", "Yolculuğu stres değil, keyifli bir geçiş olarak görüyorsun.")
        ]
    },
    {
        id: "dizi-tipi",
        title: "Dizi izlerken hangi tipsin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "📺",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: false,
        desc: "Bölüm bölüm giden mi, sezon bitiren mi, yoksa spoiler meraklısı mı?",
        questions: [
            q("Yeni diziye başladın.", "Bir bölüm bakarım.", "Sezon bitiririm.", "Birkaç bölüm denerim.", "Yorumlara bakarım."),
            q("Heyecanlı yerde bölüm bitti.", "Bir bölüm daha.", "Yarın devam.", "Sonunu merak ederim.", "Arkadaşla konuşurum."),
            q("Sevdiğin karakter gitti.", "Etkisinde kalırım.", "Üzülür, devam ederim.", "Tahmin etmiştim.", "Sohbetini açarım."),
            q("Spoiler gördün.", "Kaydırır geçerim.", "Okurum.", "Bazen merakıma yenilirim.", "Detayına bakarım."),
            q("Dizi bitince?", "Yeni dizi ararım.", "Finali düşünürüm.", "Tartışırız.", "Hayata dönerim."),
            q("İzlerken telefon?", "Uzağa koyarım.", "Sessizde.", "Arada bakarım.", "Bazen bölünür."),
            q("Dizi önerisi?", "Liste yaparım.", "Favorimi söylerim.", "Türe göre seçerim.", "Zevke göre öneririm."),
            q("Kiminle izlersin?", "Yalnız.", "Aileyle.", "Arkadaşlarla.", "Fark etmez."),
            q("İlerletir misin?", "Asla.", "Bazen.", "Nadiren.", "Uykum gelirse."),
            q("Final hayal kırıklığı.", "Yorum yaparım.", "Kabul ederim.", "Kafamda kurgularım.", "Geçer gider.")
        ],
        results: {
            A: r("Kontrollü izleyici", "⏱️", "#3A86FF", "%27", "Sabırlı biri", "%10 · Dengeli", "Kendi hızında ve ölçülü izliyorsun."),
            B: r("Binge-watcher", "🍿", "#FF9F1C", "%25", "Aynı tempoda biri", "%45 · Tempolu", "Sarınca sezonları art arda bitirebiliyorsun."),
            C: r("Meraklı spoiler'cı", "🔍", "#FF5D8F", "%24", "Sabırlı izleyici", "%35 · Meraklı", "Sonunu ve gizemleri erkenden öğrenmek istiyorsun."),
            D: r("Sosyal izleyici", "👥", "#7BE0AD", "%24", "Yalnız izleyen biri", "%20 · Paylaşımcı", "Bölümleri tartışmak ve teori üretmek en keyifli kısmı.")
        },
        extendedResults: [
            r("Kontrollü izleyici", "⏱️", "#3A86FF", "%10", "Sabırlı biri", "%10 · Dengeli", "Kendi hızında ve ölçülü izliyorsun."),
            r("Binge-watcher", "🍿", "#FF9F1C", "%10", "Aynı tempoda biri", "%45 · Tempolu", "Sarınca sezonları art arda bitirebiliyorsun."),
            r("Meraklı spoiler'cı", "🔍", "#FF5D8F", "%10", "Sabırlı izleyici", "%35 · Meraklı", "Sonunu ve gizemleri erkenden öğrenmek istiyorsun."),
            r("Sosyal izleyici", "👥", "#7BE0AD", "%10", "Yalnız izleyen biri", "%20 · Paylaşımcı", "Bölümleri tartışmak ve teori üretmek en keyifli kısmı."),
            r("Teori üreticisi", "🧠", "#B388FF", "%10", "Dikkatli biri", "%22 · Analitik", "İpuçlarını yakalayıp sonraki bölümü tahmin ediyorsun."),
            r("Gece yarısı izleyici", "🌙", "#3A86FF", "%10", "Sabahçı biri", "%28 · Gececi", "Gece sessizliğinde bölümleri peş peşe açıyorsun."),
            r("Seçici başlayıcı", "🎯", "#C6FF3D", "%10", "Hızlı biri", "%16 · Seçici", "İlk bölümden sararsa devam ediyor, sarmazsa bırakıyorsun."),
            r("Klasik tekrarlayıcı", "🔄", "#FF9F1C", "%10", "Yenilikçi biri", "%15 · Nostaljik", "Sevdiğin dizilere geri dönmek sana iyi geliyor."),
            r("Akşam yemeği eşlikçisi", "🍝", "#7BE0AD", "%10", "Rahat biri", "%13 · Rahat", "Yemek ve dinlenme saatlerinin keyifli eşlikçisi."),
            r("Final eleştirmeni", "🎬", "#B388FF", "%10", "Uyumlu izleyici", "%24 · Eleştirel", "Karakter gelişimini ve finali en ince detayına kadar değerlendiriyorsun.")
        ]
    },
    {
        id: "dogum-gunu-tipi",
        title: "Doğum gününde hangi tipsin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🎂",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Kutlama seven mi, sakin akşamı seçen mi, yoksa abartısız geçen mi?",
        questions: [
            q("Doğum günün yaklaşıyor.", "Kutlama planlarım.", "Yakın çevreyle küçük buluşma.", "Abartısız normal gün.", "Aileyle sakin akşam."),
            q("Sürpriz yapıldı.", "Çok mutlu olurum.", "Şaşırır, sevinirim.", "Biraz çekinirim.", "İçtenlikle teşekkür ederim."),
            q("Hediye yaklaşımın?", "Düşünülmüş şeyler.", "İşe yarar şeyler.", "Zorunlu değil.", "Birlikte vakit geçirmek."),
            q("Pasta / tatlı?", "Keyifli bir kutlama.", "Sade ve lezzetli.", "Fark etmez.", "Küçük bir detay."),
            q("Mesajlar?", "Tek tek dönerim.", "Teşekkür mesajı yazarım.", "Beğenirim / kısa dönerim.", "Zamanla dönerim."),
            q("Nasıl geçsin istersin?", "Kalabalık keyif.", "Sevdiklerimle sakin.", "Kendi halimde.", "Normal gün gibi."),
            q("Arkadaşın doğum günü.", "Kutlar, özen gösteririm.", "Mesaj atarım.", "Unutmamaya çalışırım.", "Arar konuşurum."),
            q("Yeni yaş hissi?", "Heyecan.", "Normal.", "Düşünceli.", "Sade."),
            q("Fotoğraflar?", "Anı olarak çekerim.", "Birkaç kare.", "Az çekerim.", "Anı yaşamaya bakarım."),
            q("Dileğin?", "Sağlık ve huzur.", "Sevdiklerimle mutluluk.", "Başarı ve bereket.", "Sakinlik.")
        ],
        results: {
            A: r("Kutlama yıldızı", "🎉", "#FF5D8F", "%28", "Sakin arkadaş", "%10 · Dışa dönük", "Özel günleri paylaşmayı ve kutlamayı seviyorsun."),
            B: r("Sakin kutlayan", "🕯️", "#7BE0AD", "%26", "Kalabalık seven biri", "%15 · Dengeli", "Küçük, samimi ve sıcak anlar seni mutlu ediyor."),
            C: r("Abartısız geçen", "🚫", "#3A86FF", "%22", "Kutlama seven biri", "%20 · Sade", "Gürültülü kutlamalar yerine sade geçirmeyi seçiyorsun."),
            D: r("Aile ve vefa odaklı", "👨‍👩‍👧", "#FF9F1C", "%24", "Arkadaş canlısı biri", "%10 · Vefalı", "Aile ve yakın çevreyle sıcak bir akşam önceliğin.")
        },
        extendedResults: [
            r("Kutlama yıldızı", "🎉", "#FF5D8F", "%10", "Sakin arkadaş", "%10 · Dışa dönük", "Özel günleri paylaşmayı ve kutlamayı seviyorsun."),
            r("Sakin kutlayan", "🕯️", "#7BE0AD", "%10", "Kalabalık seven biri", "%15 · Dengeli", "Küçük, samimi ve sıcak anlar seni mutlu ediyor."),
            r("Abartısız geçen", "🚫", "#3A86FF", "%10", "Kutlama seven biri", "%20 · Sade", "Gürültülü kutlamalar yerine sade geçirmeyi seçiyorsun."),
            r("Aile ve vefa odaklı", "👨‍👩‍👧", "#FF9F1C", "%10", "Arkadaş canlısı biri", "%10 · Vefalı", "Aile ve yakın çevreyle sıcak bir akşam önceliğin."),
            r("İnce mesaj cevaplayıcısı", "💌", "#C6FF3D", "%10", "İlgili dostlar", "%12 · Nazik", "Gelen her tebriği tek tek önemseyip karşılık veriyorsun."),
            r("Sürprizden çekinen", "🙈", "#B388FF", "%10", "Anlayışlı biri", "%22 · Çekingen", "Kalabalık ilginin ortasında kalınca biraz çekinebiliyorsun."),
            r("Tatlı & kahve kutlamacısı", "🍰", "#FF9F1C", "%10", "Keyifli biri", "%14 · Keyifli", "Küçük bir pasta veya kahve ile günü tatlandırıyorsun."),
            r("Anı biriktirici", "📸", "#3A86FF", "%10", "Samimi biri", "%15 · Anı odaklı", "O günkü güzel anları ve sohbetleri saklıyorsun."),
            r("Kendi halinde geçiren", "🌿", "#7BE0AD", "%10", "Dışa dönük biri", "%16 · Sakin", "Özel bir beklenti kurmadan akışında yaşıyorsun."),
            r("Yeni yaş planlayıcısı", "🧭", "#C6FF3D", "%10", "Hedefli biri", "%18 · İleri bakan", "Yeni yaşla birlikte kendine yeni hedefler koyuyorsun.")
        ]
    },
    {
        id: "yolculuk-tipi",
        title: "Yolculukta hangi tipsin?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "✈️",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Valizi önceden hazırlayan mı, son dakika toplayan mı, yoksa yolda çözen mi?",
        questions: [
            q("Yolculuk ne zaman belli oldu?", "Hemen hazırlanırım.", "Birkaç gün önce.", "Son gece.", "Yolda/pratik çözerim."),
            q("Valizde ne var?", "Planlı ve eksiksiz.", "Az ve öz.", "Son dakika topladıklarım.", "Sırt çantası."),
            q("Terminal/gar/havalimanına?", "Erken giderim.", "Makul sürede.", "Tam zamanında.", "Hızlı ve pratik."),
            q("Gecikme yaşandı.", "Sakin beklerim.", "Bilgi alırım.", "Atıştırmalık/mola.", "Alternatif bakarım."),
            q("Yolda olmazsa olmaz?", "Kulaklık / kitap.", "Telefon / şarj.", "Atıştırmalık.", "Yastık / uyku."),
            q("Yeni yere varınca?", "Rota çizerim.", "Çevreyi keşfederim.", "Dinlenirim.", "Yerel öneri alırım."),
            q("Yol arkadaşıyla fark?", "Konuşup uzlaşırız.", "Kendi planımı yaparım.", "Sakin kalırım.", "Ortak yol buluruz."),
            q("Dönüşte?", "Toparlarım.", "Dinlenirim.", "Yeni plan bakarım.", "Rutine dönerim."),
            q("Yolculukta en sevdiğin?", "Yeni yerler.", "Dinlenmek.", "Yeni insanlar.", "Yerel lezzetler."),
            q("Hayalindeki yolculuk?", "Kültür / şehir turu.", "Deniz ve dinlenme.", "Doğa ve macera.", "Keyifli kaçamak.")
        ],
        results: {
            A: r("Planlı gezgin", "🗺️", "#7BE0AD", "%27", "Spontane yol arkadaşı", "%5 · Düzenli", "Her şeyi önceden ayarlayıp rahat ediyorsun."),
            B: r("Dengeli yolcu", "⚖️", "#3A86FF", "%26", "Her türlü yol arkadaşı", "%15 · Dengeli", "Hazırlık ve esneklik dengesini iyi kuruyorsun."),
            C: r("Son dakika yolcusu", "🏃", "#FF9F1C", "%23", "Sabırlı yol arkadaşı", "%45 · Spontane", "Hızlı toparlanıp yola çıkmayı seviyorsun."),
            D: r("Rahat yolcu", "😎", "#FF5D8F", "%24", "Planlı yol arkadaşı", "%30 · Rahat", "Yolculuğu kasmadan, akışında yaşıyorsun.")
        },
        extendedResults: [
            r("Planlı gezgin", "🗺️", "#7BE0AD", "%10", "Spontane yol arkadaşı", "%5 · Düzenli", "Her şeyi önceden ayarlayıp rahat ediyorsun."),
            r("Dengeli yolcu", "⚖️", "#3A86FF", "%10", "Her türlü yol arkadaşı", "%15 · Dengeli", "Hazırlık ve esneklik dengesini iyi kuruyorsun."),
            r("Son dakika yolcusu", "🏃", "#FF9F1C", "%10", "Sabırlı yol arkadaşı", "%45 · Spontane", "Hızlı toparlanıp yola çıkmayı seviyorsun."),
            r("Rahat yolcu", "😎", "#FF5D8F", "%10", "Planlı yol arkadaşı", "%30 · Rahat", "Yolculuğu kasmadan, akışında yaşıyorsun."),
            r("Sırt çantalı pratik", "🎒", "#7BE0AD", "%10", "Esnek dostlar", "%14 · Pratik", "Az eşyayla her yere hızlıca hareket edebiliyorsun."),
            r("Cam kenarı hayalperesti", "🪟", "#3A86FF", "%10", "Sakin biri", "%12 · Hayalperest", "Yol boyunca dışarıyı izlemek ve düşünmek sana iyi geliyor."),
            r("Yol uykucusu", "😴", "#C6FF3D", "%10", "Konuşkan yolcu", "%13 · Rahat", "Koltukta uyuyup varışta dinç uyanabiliyorsun."),
            r("Yerel keşifçi", "🧭", "#FF9F1C", "%10", "Meraklı biri", "%18 · Kaşif", "Turistik kalıpların dışındaki yerleri merak ediyorsun."),
            r("Bilet & saat takipçisi", "🎫", "#B388FF", "%10", "Tempolu biri", "%17 · Düzenli", "Saatleri, kapıları ve bağlantıları aksatmadan takip ediyorsun."),
            r("Sohbetçi yolcu", "🗣️", "#7BE0AD", "%10", "Sakin yolcu", "%16 · Sosyal", "Yolculuk boyunca muhabbetle vakti akıtıyorsun.")
        ]
    },
    {
        id: "sinema-tipi",
        title: "Sinemada hangi tipsin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "🎥",
        bannerColor: "#7BE0AD",
        duration: "2 dk",
        trending: false,
        desc: "Film öncesi konuşan mı, filmden sonra tartışan mı, yoksa rahat izleyen mi?",
        questions: [
            q("Film başlamadan önce?", "Sessiz beklerim.", "Sohbet ederim.", "Telefon/hazırlık.", "Yiyecek/içecek alırım."),
            q("Yanındaki konuşuyor.", "Nazikçe uyarırım.", "Görmezden gelirim.", "Kısa konuşurum.", "Yer değiştiririm."),
            q("Telefon geldi.", "Kapatırım.", "Sessize alırım.", "Acilse bakarım.", "Zaten sessizde."),
            q("Film çok güzeldi.", "Hemen tartışırım.", "Etkisinde kalırım.", "Tekrar izlerim.", "Keyifliydi."),
            q("Film beklentiyi karşılamadı.", "Yorum yaparım.", "Sonuna kadar izlerim.", "Dinlenirim.", "Espriye vururum."),
            q("Film seçimi?", "Ben öneririm.", "Ortak karar.", "Arkadaşım seçer.", "Fark etmez."),
            q("Film sonrası?", "Kafe ve sohbet.", "Düşünürüm.", "Paylaşırım.", "Eve geçerim."),
            q("Hangi tür?", "Dram / derin.", "Aksiyon / heyecan.", "Komedi.", "Ruh halime göre."),
            q("Sinemada atıştırmalık?", "Klasik patlamış mısır.", "Su/içecek.", "Tatlı bir şey.", "Hiçbir şey."),
            q("Uykun gelirse?", "Direnmeye çalışırım.", "Yorgunsam olur.", "Uzun filmlerde.", "Sakin kalırım.")
        ],
        results: {
            A: r("Film yorumcusu", "🎬", "#3A86FF", "%27", "Sakin izleyici", "%10 · Analitik", "Sahneleri ve hikâyeyi detaylarıyla değerlendiriyorsun."),
            B: r("Sosyal izleyici", "👥", "#FF9F1C", "%25", "Yalnız izleyen biri", "%15 · Paylaşımcı", "Film sonrası sohbet ve paylaşım senin için önemli."),
            C: r("Rahat izleyici", "😴", "#7BE0AD", "%24", "Dikkatli izleyici", "%20 · Rahat", "Kasıntısız, kendi rahatlığında izliyorsun."),
            D: r("Esnek izleyici", "🎭", "#FF5D8F", "%24", "Seçici izleyici", "%25 · Esnek", "Türe takılmadan o günkü ruh haline göre seçiyorsun.")
        },
        extendedResults: [
            r("Film yorumcusu", "🎬", "#3A86FF", "%10", "Sakin izleyici", "%10 · Analitik", "Sahneleri ve hikâyeyi detaylarıyla değerlendiriyorsun."),
            r("Sosyal izleyici", "👥", "#FF9F1C", "%10", "Yalnız izleyen biri", "%15 · Paylaşımcı", "Film sonrası sohbet ve paylaşım senin için önemli."),
            r("Rahat izleyici", "😴", "#7BE0AD", "%10", "Dikkatli izleyici", "%20 · Rahat", "Kasıntısız, kendi rahatlığında izliyorsun."),
            r("Esnek izleyici", "🎭", "#FF5D8F", "%10", "Seçici izleyici", "%25 · Esnek", "Türe takılmadan o günkü ruh haline göre seçiyorsun."),
            r("Orta sıra koltukçusu", "🎟️", "#3A86FF", "%10", "Rahat biri", "%12 · Düzenli", "Görüntü ve ses açısı en iyi koltuğu seçiyorsun."),
            r("Mısır & içecek tutkunu", "🍿", "#C6FF3D", "%10", "Sade biri", "%16 · Keyifli", "Sinema salonunun klasik ritüelini seviyorsun."),
            r("Tam odak izleyici", "🤫", "#7BE0AD", "%10", "Konuşkan biri", "%14 · Odaklı", "Film boyunca tamamen hikâyeye odaklanıyorsun."),
            r("Kapanış jeneriği bekleyen", "🎶", "#B388FF", "%10", "Aceleci biri", "%13 · Sabırlı", "Müziği ve son sahneleri sindirmeden kalkmıyorsun."),
            r("Spontane bilet alan", "🎲", "#FF9F1C", "%10", "Planlı biri", "%21 · Spontane", "O an seansı yakalayıp içeri giriyorsun."),
            r("Kadro ve yönetmen takipçisi", "🎥", "#3A86FF", "%10", "Rahat biri", "%18 · Meraklı", "Yönetmen, oyuncu ve müzik detaylarına dikkat ediyorsun.")
        ]
    },
    {
        id: "oyun-gecesi",
        title: "Oyun gecesinde hangi tipsin?",
        category: "oyun",
        categoryLabel: "Oyun",
        emoji: "🎮",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: false,
        desc: "Organize eden mi, dengeli oynayan mı, sosyal gırgır mı, yoksa izleyen mi?",
        questions: [
            q("Oyun gecesi planlanıyor.", "Organize ederim.", "Katılırım.", "İzlemeyi de severim.", "Moduma göre."),
            q("Hangi oyun?", "Öneri sunarım.", "Ortak karar.", "Fark etmez.", "İzleyici olurum."),
            q("Kaybediyorsun.", "Hırslanırım.", "Güler geçerim.", "Biraz sinirlenirim.", "Keyfime bakarım."),
            q("Hile şüphesi?", "Söylerim.", "Görmezden gelirim.", "Espriye vururum.", "Takılmam."),
            q("Oyun bitti.", "Kazananı kutlarım.", "Şans/strateji konuşuruz.", "Önemli değil.", "Güleriz."),
            q("Atıştırmalık?", "Klasik.", "Dengeli.", "Odaklanırım.", "Ne varsa."),
            q("Süre ne kadar?", "Uzun gece.", "Birkaç saat.", "Kısa.", "Akışına göre."),
            q("Oyun sonrası?", "Rövanş konuşulur.", "Vedalaşırız.", "Dinlenirim.", "Sohbete geçeriz."),
            q("En sevdiğin tür?", "Strateji / zeka.", "Hızlı / aksiyon.", "Kart / parti.", "İzleme / sohbet."),
            q("Davet gelince?", "Hemen bakarım.", "Duruma göre.", "Katılırım.", "Kısa kalırım.")
        ],
        results: {
            A: r("Oyun lideri", "🎯", "#FF5D8F", "%28", "Takipçi oyuncu", "%45 · Rekabetçi", "Organize eden, tempoyu yükselten kişi."),
            B: r("Dengeli oyuncu", "⚖️", "#3A86FF", "%26", "Her türlü oyuncu", "%15 · Dengeli", "Kazanmak ve kaybetmek arasında dengelisin."),
            C: r("Sosyal oyuncu", "👥", "#FF9F1C", "%23", "Rekabetçi oyuncu", "%20 · Sosyal", "Muhabbet ve gırgır önceliğin."),
            D: r("İzleyici / yorumcu", "👀", "#7BE0AD", "%23", "Oynayan biri", "%10 · Mesafeli", "Kenardan takip edip yorum yapmayı seviyorsun.")
        },
        extendedResults: [
            r("Oyun lideri", "🎯", "#FF5D8F", "%10", "Takipçi oyuncu", "%45 · Rekabetçi", "Organize eden, tempoyu yükselten kişi."),
            r("Dengeli oyuncu", "⚖️", "#3A86FF", "%10", "Her türlü oyuncu", "%15 · Dengeli", "Kazanmak ve kaybetmek arasında dengelisin."),
            r("Sosyal oyuncu", "👥", "#FF9F1C", "%10", "Rekabetçi oyuncu", "%20 · Sosyal", "Muhabbet ve gırgır önceliğin."),
            r("İzleyici / yorumcu", "👀", "#7BE0AD", "%10", "Oynayan biri", "%10 · Mesafeli", "Kenardan takip edip yorum yapmayı seviyorsun."),
            r("Parti oyunu neşesi", "🃏", "#C6FF3D", "%10", "Ciddi oyuncu", "%16 · Neşeli", "Kart ve parti oyunlarında ortamı hareketlendiriyorsun."),
            r("Soğukkanlı taktikçi", "♟️", "#3A86FF", "%10", "Aceleci oyuncu", "%19 · Stratejik", "Sakin kalıp doğru hamleyi bekliyorsun."),
            r("Kol / kumanda kaptanı", "🕹️", "#B388FF", "%10", "Rahat oyuncu", "%24 · Tempolu", "Ekran başındaki heyecana kolayca kapılıyorsun."),
            r("Atıştırmalık dağıtıcısı", "🍿", "#FF9F1C", "%10", "Hırslı biri", "%12 · Paylaşımcı", "Oyunun keyfini ikram ve sohbetle birleştiriyorsun."),
            r("Rövanş isteyen", "🔄", "#FF5D8F", "%10", "Rahat biri", "%31 · Hırslı", "Tek elde bırakmayan, rövanş arayan tip."),
            r("Sakin eşlikçi", "🌿", "#7BE0AD", "%10", "Rekabetçi biri", "%11 · Uyumlu", "Gerginlik olmadan oyunun keyfine varıyorsun.")
        ]
    },
    {
        id: "kutuphane-tipi",
        title: "Kütüphanede hangi tipsin?",
        category: "kultur",
        categoryLabel: "Kültür",
        emoji: "📚",
        bannerColor: "#FF9F1C",
        duration: "2 dk",
        trending: false,
        desc: "Odaklanarak çalışan mı, kitap okuyan mı, sessizlik arayan mı, yoksa buluşan mı?",
        questions: [
            q("Neden gidersin?", "Çalışmak için.", "Okumak için.", "Sessizlik için.", "Buluşmak için."),
            q("Nereye oturursun?", "Pencere / sakin.", "Köşe.", "Ortada.", "Boş yere."),
            q("Yanındaki gürültülü.", "Nazikçe söylerim.", "Kulaklık takarım.", "Yer değiştiririm.", "İdare ederim."),
            q("Yiyecek/içecek?", "Kurala uyarım.", "Su/termos.", "Dışarıda yerim.", "Dikkatli olurum."),
            q("Kaynak bulamadın.", "Görevliye sorarım.", "Sisteme bakarım.", "Rafları ararım.", "Alternatif bulurum."),
            q("Ne kadar kalırsın?", "İş bitene kadar.", "Birkaç saat.", "Kısa süre.", "Akışına göre."),
            q("Telefonun?", "Sessiz ve kapalı.", "Sessizde.", "Titreşimde.", "Arada bakarım."),
            q("Çıkarken?", "Düzenli bırakırım.", "Yerine koyarım.", "Sessiz çıkarım.", "Teşekkür ederim."),
            q("Arkadaşın konuşuyor.", "Sessizce uyarırım.", "Kısık cevap veririm.", "Notla anlaşırım.", "Dışarı çıkarız."),
            q("En sevdiğin şey?", "Sessizlik.", "Odaklanma.", "Düzen.", "Sakin atmosfer.")
        ],
        results: {
            A: r("Odaklı çalışan", "📖", "#7BE0AD", "%28", "Sakin arkadaş", "%5 · Disiplinli", "Sessiz ve düzenli bir tempoda işini bitiriyorsun."),
            B: r("Kitap kurdu", "📚", "#3A86FF", "%26", "Sohbet eden biri", "%10 · İçe dönük", "Sayfaların içinde saatlerce keyifle kalabiliyorsun."),
            C: r("Sessizlik avcısı", "🤫", "#FF9F1C", "%23", "Gürültülü arkadaş", "%15 · Sakin", "Kafayı toparlamak için sessiz bir ortam arıyorsun."),
            D: r("Sosyal kütüphaneci", "👥", "#FF5D8F", "%23", "Yalnız çalışan biri", "%20 · Sosyal", "Kısa molalar ve ortak çalışma ritmi seni besliyor.")
        },
        extendedResults: [
            r("Odaklı çalışan", "📖", "#7BE0AD", "%10", "Sakin arkadaş", "%5 · Disiplinli", "Sessiz ve düzenli bir tempoda işini bitiriyorsun."),
            r("Kitap kurdu", "📚", "#3A86FF", "%10", "Sohbet eden biri", "%10 · İçe dönük", "Sayfaların içinde saatlerce keyifle kalabiliyorsun."),
            r("Sessizlik avcısı", "🤫", "#FF9F1C", "%10", "Gürültülü arkadaş", "%15 · Sakin", "Kafayı toparlamak için sessiz bir ortam arıyorsun."),
            r("Sosyal kütüphaneci", "👥", "#FF5D8F", "%10", "Yalnız çalışan biri", "%20 · Sosyal", "Kısa molalar ve ortak çalışma ritmi seni besliyor."),
            r("Masa düzenleyicisi", "📐", "#C6FF3D", "%10", "Dağınık biri", "%8 · Düzenli", "Kalem, defter ve kaynakları düzenli dizip başlıyorsun."),
            r("Araştırma gezgini", "🔎", "#3A86FF", "%10", "Pratik biri", "%13 · Araştırmacı", "Aradığın kaynağı bulana kadar sabırla inceliyorsun."),
            r("Mola zamanlayıcısı", "⏱️", "#FF9F1C", "%10", "Tempolu biri", "%14 · Kontrollü", "Çalışma ve kısa mola sürelerini dengeli tutuyorsun."),
            r("Cam kenarı okuru", "🌤️", "#7BE0AD", "%10", "Gürültülü biri", "%11 · Dingin", "Gündüz ışığında sessizce okumak sana iyi geliyor."),
            r("Not defteri ustası", "📓", "#B388FF", "%10", "Unutkan biri", "%12 · Titiz", "Okuduklarını ve fikirlerini düzenli not alıyorsun."),
            r("Sakin katılımcı", "🌿", "#7BE0AD", "%10", "Hızlı biri", "%10 · Huzurlu", "Ortama saygılı, sessiz ve uyumlu bir duruşun var.")
        ]
    },
    // ==========================================
    // İLİŞKİ KATEGORİSİ — YENİ EKLENEN TESTLER
    // ==========================================
    {
        id: "iliski-ne-kadar-overthinkersin",
        title: "Ne kadar overthinker'sın?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🌀",
        bannerColor: "#B388FF",
        duration: "2 dk",
        trending: true,
        desc: "Tek bir 'tamam' mesajından üç farklı senaryo yazanlardan mısın, yoksa kafanı yastığa koyunca uyuyanlardan mı?",
        questions: [
            q("Sevgilin sadece 'tamam.' yazdı (noktalı). İlk aklına gelen ne?", "Kesin bir şeye bozuldu, az önce ne dedim ben?", "Muhtemelen meşgul, işine bakıyor.", "Kısa bir cevap vermiş işte, büyütmeye gerek yok.", "Geceye kadar kafamda beş ayrı ihtimal sıralarım."),
            q("Buluşma bittikten sonra eve dönerken ne düşünürsün?", "Acaba orada o şakayı yapmasaydım mıydı?", "Güzel geçti, keyifliydi.", "Yarın ne yapsak acaba?", "Konuşulan her cümleyi satır satır analiz ederim."),
            q("Karşı taraf mesajı okudu ama 40 dakikadır yazmıyor.", "Bir şey oldu ya da işi çıktı.", "Acaba yanlış bir şey mi yazdım?", "Birazdan döner, sorun değil.", "Taslakta yazıp siliyor olabilir mi diye kurarım."),
            q("İlişkideki en yorucu şey sence hangisi?", "Kafamın içindeki bitmeyen senaryolar.", "Belirsizlik ve yarım kalan cümleler.", "İletişimsizlik.", "Zamanlama sorunları."),
            q("Söylenmemiş bir şeyi nasıl okursun?", "Ses tonundan ve duraksamasından hemen yakalarım.", "Söylenmediyse yoktur, fazladan anlam yüklemem.", "Belli olursa konuşuruz.", "Küçük bir duraksamayı bile saatlerce tartarım."),
            q("Gece uykuya dalarken zihnin nasıl çalışır?", "Geçmiş konuşmaları ve gelecek ihtimalleri tarar.", "Yorgunsam hemen kapanır.", "Yarının basit planını yapar.", "En ufak detayı bile büyütüp uyanık tutar."),
            q("Biri sana 'seninle bir şey konuşmam lazım' dedi.", "İçim sıkılır, kafamda tüm ihtimalleri sayarım.", "Hayırdır, ne oldu diye sorarım.", "Sakin kalıp konuşana kadar beklerim.", "Konuşana kadar kafamda on farklı senaryo biter."),
            q("İlişkide güvenin sarsıldığında nasıl tepki verirsin?", "Her ayrıntıyı sorgulamaya başlarım.", "Net konuşup sınır çizerim.", "Mesafe koyup gözlemlerim.", "Kafamda sürekli aynı filmi oynatırım."),
            q("Arkadaşların sana ne der?", "\"Kafanda kurduğun şeyin yarısı bile yok.\"", "\"Gayet gerçekçi ve sakinsin.\"", "\"Net ve kararlısın.\"", "\"Çok fazla detaya takılıyorsun.\""),
            q("Overthink modundan nasıl çıkarsın?", "Açıkça konuşup netlik alınca.", "Başka bir işle kafamı dağıtınca.", "Zamanla kendiliğinden geçer.", "Yazarak ya da birine anlatarak.")
        ],
        results: {
            A: r("Senaryo fabrikası", "🌀", "#B388FF", "%14", "Net ve açık konuşan biri", "%67 · Zihinsel yorgun", "Küçük bir kıvılcımdan koca bir film kurgulayabiliyorsun."),
            B: r("Satır arası okuyucu", "🔎", "#3A86FF", "%13", "Şeffaf ve tutarlı biri", "%58 · Detaycı", "Ton değişimlerini ve duraksamaları anında yakalıyorsun."),
            C: r("Gerçekçi sakin", "🌿", "#7BE0AD", "%15", "Duygusal olarak uyumlu biri", "%16 · Dengeli", "Olmayan şeylere enerji harcamayı sevmiyorsun."),
            D: r("Gece mesaisi kurgucusu", "🌙", "#FF9F1C", "%12", "Sabırlı ve anlayışlı biri", "%62 · Düşünceli", "Özellikle akşam saatlerinde tek bir cümleyi büyütme eğilimin var.")
        },
        extendedResults: [
            r("Senaryo fabrikası", "🌀", "#B388FF", "%10", "Net ve açık konuşan biri", "%67 · Zihinsel yorgun", "Küçük bir kıvılcımdan koca bir film kurgulayabiliyorsun."),
            r("Satır arası okuyucu", "🔎", "#3A86FF", "%10", "Şeffaf ve tutarlı biri", "%58 · Detaycı", "Ton değişimlerini ve duraksamaları anında yakalıyorsun."),
            r("Gerçekçi sakin", "🌿", "#7BE0AD", "%10", "Duygusal olarak uyumlu biri", "%16 · Dengeli", "Olmayan şeylere enerji harcamayı sevmiyorsun."),
            r("Gece mesaisi kurgucusu", "🌙", "#FF9F1C", "%10", "Sabırlı ve anlayışlı biri", "%62 · Düşünceli", "Özellikle akşam saatlerinde tek bir cümleyi büyütme eğilimin var."),
            r("Geçmiş sahne sarıcı", "⏪", "#FF5D8F", "%10", "Şimdiye odaklanan biri", "%64 · Tekrarlayıcı", "Yaşanmış bir anı kafanda defalarca başa sarıp inceliyorsun."),
            r("İhtimal hesaplayıcı", "♟️", "#3A86FF", "%10", "Rahat ve net biri", "%53 · Tedbirli", "Her şeye hazırlıklı olmak için olası tüm senaryoları diziyorsun."),
            r("Netlik isteyerek kurtulan", "🎯", "#C6FF3D", "%10", "Açık sözlü biri", "%24 · Çözümcü", "Kafanda kurmak yerine tek bir soruyla sis perdesini kaldırıyorsun."),
            r("Sessizce kurgulayan", "🤐", "#B388FF", "%10", "Empatik biri", "%59 · İçe dönük", "Fırtınayı dışarı vurmadan zihninin içinde yaşıyorsun."),
            r("Anı yakalayan rahat", "☀️", "#7BE0AD", "%10", "Derin düşünen biri", "%14 · Akışta", "Fazla kurcalamadan günün getirdiği gibi yaşamayı seçiyorsun."),
            r("Analizle rahatlayan", "🧠", "#FF9F1C", "%10", "Sıcak ve açık biri", "%39 · Analitik", "Düşünerek çözmeye çalışıyor, bazen dozunu kaçırabiliyorsun.")
        ]
    },
    {
        id: "iliski-aldatmaya-ne-kadar-meyillisin",
        title: "Aldatmaya ne kadar meyillisin?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🧭",
        bannerColor: "#FF5D8F",
        duration: "2 dk",
        trending: true,
        desc: "Sınırların ne kadar net, ilgi azaldığında veya heyecan düştüğünde rotan nereye kırılıyor?",
        questions: [
            q("İlişkide heyecan azaldığında ilk ne yaparsın?", "Açıkça konuşur, ortak bir yenilik ararım.", "Dışarıdan ilgi ve heyecan aramaya başlarım.", "Kafamda mesafe koyar, netleşmeye çalışırım.", "Sabırla emeği büyütmeye bakarım."),
            q("İlişkin varken başkası aşırı ilgi gösterirse?", "Sınırımı net koyar, konuyu kapatırım.", "Hoşuma gider ama çizgimi bozmam.", "İlişkimde ne eksik diye düşünürüm.", "Aklım kolayca çelinebilir."),
            q("Gizli yazışmalar ve saklanan detaylar sence?", "Güveni bitiren en temel yanlış.", "İlişkinin bittiğinin işareti.", "Bana göre değil, net olmak lazım.", "Heyecan arayışının sonucu."),
            q("Tartışma ve soğukluk dönemlerinde?", "Önce konuşup çözmeye çalışırım.", "Başkasından anlayış aramak tehlikeli gelir.", "Kopmak üzereysem dürüstçe bitiririm.", "Duygusal olarak savunmasız kalabilirim."),
            q("Sadakat senin için ne ifade eder?", "Sözün ve bağın omurgası.", "Karşılıklı saygı ve dürüstlük.", "İlişkinin vazgeçilmez şartı.", "Samimiyet ve vefa."),
            q("Sıkıldığın veya ihmal edildiğin bir ilişkide?", "Önce bunu dile getiririm, olmazsa ayrılırım.", "Çizgimi korumaya çalışırım.", "Uzatmadan net karar alırım.", "Sınırlarımı zorlayabilirim."),
            q("Flörtöz mesajlaşmalar sence nerede başlar?", "Niyet ve sınır çizgisi bozulduğu an.", "Karşı tarafın hoşlandığını bildiğin an.", "Saklama ihtiyacı doğduğu an.", "İlişkide saygı eksildiğinde."),
            q("Ayrılmak yerine oyalanmak sence nasıl?", "İki tarafa da haksızlık.", "Sorunu büyütür.", "Netlikten kaçmaktır.", "Zor durumlarda sık görülür."),
            q("Kendi karakterindeki en güçlü fren hangisi?", "Vicdanım ve dürüstlüğüm.", "Sınırlarım ve saygım.", "Netliğim.", "Bağlılığım."),
            q("İlişkide en doğru adım sence hangisi?", "Olmuyorsa açıkça bitirmek.", "Emek verip onarmak.", "Dürüst iletişim kurmak.", "Saygıyı korumak.")
        ],
        results: {
            A: r("Sınırları net sadık", "🛡️", "#7BE0AD", "%15", "Dürüst ve açık biri", "%12 · Sağlam sınır", "Sadakat ve dürüstlük senin için tartışmasız temel."),
            B: r("Duygusal arayışa açık", "🌊", "#FF9F1C", "%11", "İlgili ve şeffaf biri", "%46 · Dikkatli", "İlgisizlik ve soğuklukta dışarıdan anlayış aramaya dikkat etmelisin."),
            C: r("Bitirmeden kopmayan net", "✂️", "#3A86FF", "%14", "Açık ve kararlı biri", "%15 · Net", "Sarmıyorsa saklamak yerine açıkça bitirmeyi seçiyorsun."),
            D: r("Heyecan arayışına yenilen", "⚡", "#FF5D8F", "%10", "Net ve sadık biri", "%58 · Sınır zorlayan", "Rutin ve heyecan kaybı sınırlarını esnetme riski doğurabiliyor.")
        },
        extendedResults: [
            r("Sınırları net sadık", "🛡️", "#7BE0AD", "%10", "Dürüst ve açık biri", "%12 · Sağlam sınır", "Sadakat ve dürüstlük senin için tartışmasız temel."),
            r("Duygusal arayışa açık", "🌊", "#FF9F1C", "%10", "İlgili ve şeffaf biri", "%46 · Dikkatli", "İlgisizlik ve soğuklukta dışarıdan anlayış aramaya dikkat etmelisin."),
            r("Bitirmeden kopmayan net", "✂️", "#3A86FF", "%10", "Açık ve kararlı biri", "%15 · Net", "Sarmıyorsa saklamak yerine açıkça bitirmeyi seçiyorsun."),
            r("Heyecan arayışına yenilen", "⚡", "#FF5D8F", "%10", "Net ve sadık biri", "%58 · Sınır zorlayan", "Rutin ve heyecan kaybı sınırlarını esnetme riski doğurabiliyor."),
            r("Vicdan pusulası", "🧭", "#C6FF3D", "%10", "Samimi biri", "%11 · Dürüst", "Vicdanın ve değerlerin her türlü geçici hevesin önünde."),
            r("Önce konuşan onarıcı", "💬", "#3A86FF", "%10", "Emek veren biri", "%14 · Yapıcı", "Soğuma başlamadan önce masaya yatırıp çözmeye çalışıyorsun."),
            r("İlgiye kolay kapılan", "✨", "#FF9F1C", "%10", "Net sınır çizen biri", "%49 · Hevesli", "İlgi ve övgü geldiğinde çizgini korumakta zorlanabiliyorsun."),
            r("Vefa bekçisi", "⚓", "#7BE0AD", "%10", "Sadık biri", "%13 · Vefalı", "Verdiğin söze ve kurduğun bağa sadık kalmak önceliğin."),
            r("Gizliliğe tahammülsüz", "🔍", "#C6FF3D", "%10", "Şeffaf biri", "%15 · Açık", "Saklı kapaklı işleri sevmiyor, ilişkide tam açıklık istiyorsun."),
            r("Mesafe koyup düşünen", "🌿", "#B388FF", "%10", "Sabırlı biri", "%22 · Kontrollü", "Aklın karıştığında dışa açılmak yerine kendi içine çekiliyorsun.")
        ]
    },
    {
        id: "iliski-askta-ne-kadar-ulasilmazsin",
        title: "Aşkta ne kadar ulaşılmazsın?",
        category: "iliski",
        categoryLabel: "İlişki",
        emoji: "🏔️",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: false,
        desc: "Kalede surlar mı var, seçici mi davranıyorsun, yoksa doğru kişiye kapıyı sonuna kadar mı açıyorsun?",
        questions: [
            q("Biri senden hoşlandığını belli edince ilk tepkin?", "Temkinli yaklaşır, hemen açılmam.", "Hoşuma giderse doğal ve sıcak olurum.", "Biraz mesafe koyup gözlemlerim.", "Kendi hızımda ilerlerim."),
            q("Aşkta 'ulaşılmazlık' sence nasıl olmalı?", "Yapay taktik değil, doğal bir duruş.", "Kimse kolay harcanmamalı ama buz da olmamalı.", "Çok da zorlaştırmamak lazım.", "Güven verene kadar temkinli."),
            q("Hemen her mesajda ulaşılabilir misin?", "Müsaitsem dönerim, kasmam.", "Bazen kendi işime/alanıma odaklanırım.", "İstediğim kişiye ulaşılırım.", "Yoğun tempoda gecikebilirim."),
            q("Duygularını açmak senin için ne kadar kolay?", "Güven oluşunca rahat açılırım.", "Zaman alır, kabuk kırmak gerekir.", "Kolayca ifade ederim.", "Önce karşındakinin samimiyetini tartarım."),
            q("İlgisizlik görünce ne yaparsın?", "Peşinden koşmam, geri çekilirim.", "Sebebini sorup netleşirim.", "Umursamaz görünürüm.", "Ağırdan alırım."),
            q("Aşkta seni en çok etkileyen duruş?", "Tutarlılık, samimiyet ve netlik.", "Gizem ve merak uyandırma.", "Sıcaklık ve içtenlik.", "Kendi ayakları üzerinde durmak."),
            q("İlk aşamalarda mesafe koyma sebebin?", "Hayal kırıklığı yaşamamak.", "Tanımadan bağlanmamak.", "Kendi alanımı korumak.", "Acele etmemek."),
            q("Gerçekten sevdiğinde ulaşılmazlığın ne olur?", "Büyük oranda erir, sıcaklaşırım.", "Yine de kendi sınırlarımı korurum.", "Tamamen açılırım.", "Daha özenli ama yakın olurum."),
            q("Flört oyunları sence nasıl?", "Uzun sürmesi yorucu.", "Başta tatlı ama fazlası yapay.", "Samimiyet daha değerli.", "Zamanında karar verilmeli."),
            q("Aşkta genel çizgin hangisi?", "Seçici ama sıcak.", "Temkinli ama samimi.", "Doğal ve net.", "Mesafeli ama vefalı.")
        ],
        results: {
            A: r("Seçici ve sağlam kale", "🏔️", "#3A86FF", "%14", "Sabırlı ve tutarlı biri", "%28 · Seçici", "Kolay açılmıyorsun ama güven verdiğinde kıymetli bir bağ kuruyorsun."),
            B: r("Doğal akışta sıcak", "☀️", "#FF9F1C", "%15", "Samimi ve net biri", "%14 · Doğal", "Yapay oyunlara girmeden, karşılık bulduğunda sıcak davranıyorsun."),
            C: r("Temkinli gözlemci", "🔐", "#B388FF", "%13", "Güven veren biri", "%33 · Temkinli", "Önce tanıyor, tutarlılık gördükçe gardını indiriyorsun."),
            D: r("Mesafeli ama vefalı", "🧊", "#7BE0AD", "%12", "Anlayışlı ve sabırlı biri", "%36 · Mesafeli", "İlk adımda mesafeli dursan da içine aldığın kişiye sadıksın.")
        },
        extendedResults: [
            r("Seçici ve sağlam kale", "🏔️", "#3A86FF", "%10", "Sabırlı ve tutarlı biri", "%28 · Seçici", "Kolay açılmıyorsun ama güven verdiğinde kıymetli bir bağ kuruyorsun."),
            r("Doğal akışta sıcak", "☀️", "#FF9F1C", "%10", "Samimi ve net biri", "%14 · Doğal", "Yapay oyunlara girmeden, karşılık bulduğunda sıcak davranıyorsun."),
            r("Temkinli gözlemci", "🔐", "#B388FF", "%10", "Güven veren biri", "%33 · Temkinli", "Önce tanıyor, tutarlılık gördükçe gardını indiriyorsun."),
            r("Mesafeli ama vefalı", "🧊", "#7BE0AD", "%10", "Anlayışlı ve sabırlı biri", "%36 · Mesafeli", "İlk adımda mesafeli dursan da içine aldığın kişiye sadıksın."),
            r("Peşinden koşturmayan net", "🎯", "#FF5D8F", "%10", "İlgisini gösteren biri", "%25 · Net", "Belirsizlik ve soğukluk görünce yormadan geri çekiliyorsun."),
            r("Kademeli açılan", "🌱", "#C6FF3D", "%10", "Sabırlı biri", "%22 · Kademeli", "Güveni yavaş yavaş inşa edip sağlamlaşınca kalbini açıyorsun."),
            r("Kendi dünyasında güçlü", "🦅", "#3A86FF", "%10", "Saygılı ve bağımsız biri", "%30 · Bağımsız", "İlişki hayatının tamamı değil; kendi dengeni korumayı biliyorsun."),
            r("Samimiyet radarı", "📡", "#FF9F1C", "%10", "Dürüst biri", "%20 · Sezgisel", "Yapaylığı hemen fark ediyor, sahici olana yaklaşıyorsun."),
            r("Ağırdan alan", "⏳", "#B388FF", "%10", "Acele etmeyen biri", "%27 · Ağırbaşlı", "Aşkta acele etmiyor, taşların yerine oturmasını bekliyorsun."),
            r("Doğru kişiye kapı açan", "🔑", "#7BE0AD", "%10", "Güvenilir biri", "%17 · Açık", "Dışarıdan zor görünse de doğru kişiye kapıyı içtenlikle açıyorsun.")
        ]
    },

    // ==========================================
    // KARAKTER KATEGORİSİ — GELECEKTEKİ MESLEK
    // ==========================================
    {
        id: "karakter-gelecekteki-meslegin-ne",
        title: "Gelecekte ki mesleğin ne?",
        category: "karakter",
        categoryLabel: "Karakter",
        emoji: "💼",
        bannerColor: "#3A86FF",
        duration: "2 dk",
        trending: true,
        desc: "Masada mı, sahada mı, üretimde mi yoksa analizde mi? Seni en iyi taşıyacak meslek profiline bakalım.",
        questions: [
            q("Çalışırken seni en çok motive eden şey hangisi?", "Somut bir sorunu çözüp sonuç almak.", "İnsanlarla iletişim kurmak ve yönlendirmek.", "Kendi düzenimde derinleşip üretmek.", "Yeni fikirler ve farklı senaryolar kurmak."),
            q("Sence iş ortamı nasıl olmalı?", "Net kurallı, adil ve düzenli.", "Dinamik, hareketli ve etkileşimli.", "Esnek, üretken ve odaklı.", "Yaratıcı ve değişime açık."),
            q("Zor bir karar gerektiğinde ilk ne yaparsın?", "Verileri, ihtimalleri ve kuralları tartarım.", "Deneyim ve sezgimle hızlı adım atarım.", "Danışıp ortak bir yol ararım.", "Farklı bir açıdan çözüm üretirim."),
            q("Hangi tempoda daha verimli çalışırsın?", "Odaklı ve derinlikli işlerde.", "Hareketli ve yoğun günlerde.", "Kendi hızımı ayarlayabildiğimde.", "Proje bazlı sprint dönemlerinde."),
            q("Seni en çok ne yorar?", "Boş kalmak ve belirsizlik.", "Sürekli tekrarlayan rutinler.", "Gereksiz gerginlik ve kaos.", "Yavaş ilerleyen süreçler."),
            q("İnsanların senden en çok destek istediği konu?", "Akıl danışma, analiz veya yön bulma.", "Organizasyon ve ikna.", "Pratik çözüm üretme.", "Yeni bir fikir ya da bakış açısı."),
            q("Çalışma hayatında olmazsa olmazın?", "Emek karşılığı ve saygı.", "Özgürlük ve gelişim alanı.", "Güven ve istikrar.", "Üretme ve iz bırakma hissi."),
            q("Takım içinde en rahat hissettiğin yer?", "Strateji ve çözüm kuran rol.", "İletişimi ve koordinasyonu sağlayan rol.", "Kendi parçasını kusursuz yapan rol.", "Yeni fikir getiren rol."),
            q("Gelecekte mesleğinde seni mutlu edecek tablo?", "Kendi ayakları üzerinde duran sağlam bir konum.", "Sürekli öğrenen ve büyüyen bir çizgi.", "Hem kazanç hem huzur dengesi.", "Kendi işini ya da alanını yönetmek."),
            q("Boş vaktinde bile seni çeken işler hangisi?", "Araştırma, planlama veya sistem kurma.", "İnsan hikâyeleri, sohbet ve organizasyon.", "Tasarım, üretim veya deneme.", "Yeni araçlar, teknolojiler ve fikirler.")
        ],
        results: {
            A: r("Strateji & Analiz Uzmanı", "📊", "#3A86FF", "%14", "Düzenli ve net tipler", "%18 · Analitik", "Olayların arka planını okuyor, taşları mantıkla yerine oturtuyorsun."),
            B: r("İletişim & Yönetim Lideri", "🤝", "#FF9F1C", "%13", "Sakin ve uyumlu tipler", "%24 · Lider", "İnsanlarla bağ kurma, yönlendirme ve süreci toparlama sende güçlü."),
            C: r("Bağımsız Üretici & Tasarımcı", "🛠️", "#7BE0AD", "%14", "Sabırlı ve destekleyici tipler", "%19 · Üretken", "Kendi ritminde derinleşip ortaya somut ve özgün işler koyuyorsun."),
            D: r("Yeni Nesil Girişimci & Kaşif", "🚀", "#B388FF", "%12", "Güvenilir ve gerçekçi tipler", "%29 · Vizyoner", "Fırsatları erken yakalıyor, kalıpların dışına çıkmaktan çekinmiyorsun.")
        },
        extendedResults: [
            r("Strateji & Analiz Uzmanı", "📊", "#3A86FF", "%10", "Düzenli ve net tipler", "%18 · Analitik", "Olayların arka planını okuyor, taşları mantıkla yerine oturtuyorsun."),
            r("İletişim & Yönetim Lideri", "🤝", "#FF9F1C", "%10", "Sakin ve uyumlu tipler", "%24 · Lider", "İnsanlarla bağ kurma, yönlendirme ve süreci toparlama sende güçlü."),
            r("Bağımsız Üretici & Tasarımcı", "🛠️", "#7BE0AD", "%10", "Sabırlı ve destekleyici tipler", "%19 · Üretken", "Kendi ritminde derinleşip ortaya somut ve özgün işler koyuyorsun."),
            r("Yeni Nesil Girişimci & Kaşif", "🚀", "#B388FF", "%10", "Güvenilir ve gerçekçi tipler", "%29 · Vizyoner", "Fırsatları erken yakalıyor, kalıpların dışına çıkmaktan çekinmiyorsun."),
            r("Hukuk, Hak & Müzakere Uzmanı", "⚖️", "#3A86FF", "%10", "Açık sözlü tipler", "%21 · İlkesel", "Kuralları, hakları ve ince ayrıntıları bir arada değerlendiriyorsun."),
            r("Teknoloji & Ürün Kurucusu", "💻", "#C6FF3D", "%10", "Sabırlı tipler", "%22 · Sistemci", "Fikri ürüne ve çalışan bir sisteme dönüştürmeyi seviyorsun."),
            r("Eğitim, Rehberlik & Mentorluk", "🎓", "#7BE0AD", "%10", "Meraklı tipler", "%13 · Rehber", "Anlatmak, yol göstermek ve birinin gelişimine katkı sunmak sana iyi geliyor."),
            r("Medya, İçerik & Hikâye Anlatıcısı", "🎙️", "#FF5D8F", "%10", "Dikkatli tipler", "%25 · İfade gücü yüksek", "Dikkat çeken hikâyeler kurmak ve kitleyle bağ kurmak sende doğal."),
            r("Operasyon & Kriz Yöneticisi", "🧭", "#FF9F1C", "%10", "Soğukkanlı tipler", "%20 · Pratik", "İşler sıkıştığında soğukkanlı kalıp en hızlı çözümü buluyorsun."),
            r("Araştırma & Keşif Uzmanı", "🔬", "#B388FF", "%10", "Net tipler", "%16 · Meraklı", "Derine inmeyi, soru sormayı ve gerçek bilgiye ulaşmayı seviyorsun.")
        ]
    }
];
