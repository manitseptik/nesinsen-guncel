(function () {
    const EMOJI_QUESTIONS = [
        // TÜRK DİZİLERİ (Konu & İkonik Sahnelerle Birebir Anlatım)
        { id: "td1", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🐺🔫🕶️💼🇹🇷", answer: "Kurtlar Vadisi", aliases: ["kurtlar vadisi pusu"], hint: "2003 · Polat Alemdar, Çakır ve konsey." },
        { id: "td2", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "💔👵🏼🎹🏡🐍", answer: "Aşk-ı Memnu", aliases: ["aski memnu"], hint: "2008 · Bihter, Behlül ve Adnan Ziyagil yalısı." },
        { id: "td3", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🎭🔪🎰🃏🔥", answer: "Ezel", aliases: ["ezel dizisi"], hint: "2009 · Ömer Uçar'ın yüzünü değiştirip intikam alması." },
        { id: "td4", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🏜️🌙🚐☕🪐", answer: "Leyla ile Mecnun", aliases: ["leyla mecnun"], hint: "2011 · Kireçburnu sahili, İsmail Abi ve Aksakallı Dede." },
        { id: "td5", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🕵️‍♂️🍺🚔🔫🧣", answer: "Behzat Ç.", aliases: ["behzat c", "behzat ce", "bir ankara polisiyesi"], hint: "2010 · Ankara Cinayet Büro ve Gençlerbirliği atkısı." },
        { id: "td6", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "📰👗☕💅🏙️", answer: "Avrupa Yakası", aliases: ["avrupa yakasi"], hint: "2004 · Nişantaşı, Burhan Altıntop ve Sütçüoğlu Muhallebicisi." },
        { id: "td7", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🍂🏠👨‍👧‍👧💔😢", answer: "Yaprak Dökümü", aliases: ["yaprak dokumu"], hint: "2006 · Ali Rıza Bey'in ağzının tadının kaçması." },
        { id: "td8", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "👑🕌⚔️💎👸", answer: "Muhteşem Yüzyıl", aliases: ["muhtesem yuzyil"], hint: "2011 · Kanuni Sultan Süleyman ve Hürrem Sultan." },
        { id: "td9", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🥖🥊👬💔⚖️", answer: "Kuzey Güney", aliases: ["kuzey guney"], hint: "2011 · Boksör kardeş ve Makara fırını." },
        { id: "td10", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🕳️🏘️🔫🦁🎶", answer: "Çukur", aliases: ["cukur"], hint: "2017 · Koçovalı ailesi ve duvar yazıları." },
        { id: "td11", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "👮‍♂️🚓📻🏙️🏃‍♂️", answer: "Arka Sokaklar", aliases: ["arka sokaklar"], hint: "2006 · Rıza Baba ve hiç yaşlanmayan ekip." },
        { id: "td12", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🎓🏫📚🔔🚌", answer: "Hayat Bilgisi", aliases: ["hayat bilgisi"], hint: "2003 · Afet Öğretmen, Kopil ve Ortega." },
        { id: "td13", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🧚‍♀️✨👩‍👧‍👦🔮🏠", answer: "Sihirli Annem", aliases: ["sihirli annem"], hint: "2003 · Betüş, Sadık ve konuşan köpek Taci." },
        { id: "td14", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🩺🏥🚑💔👨‍⚕️", answer: "Doktorlar", aliases: ["doktorlar"], hint: "2006 · Levent, Ela ve Zenan'ın hastane maceraları." },
        { id: "td15", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "👶🍼🏠👵🏻😂", answer: "Çocuklar Duymasın", aliases: ["cocuklar duymasin"], hint: "2002 · Taş fırın erkeği Haluk ve Meltem." },
        { id: "td16", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🕵️‍♂️👮‍♂️👬🍝🔫", answer: "İçerde", aliases: ["icerde"], hint: "2016 · Polis akademisinden çıkan iki gizli kardeş: Sarp ve Mert." },
        { id: "td17", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "⚔️🛡️🏕️🐎🇹🇷", answer: "Diriliş Ertuğrul", aliases: ["dirilis ertugrul", "ertugrul"], hint: "2014 · Kayı Obası ve Süleyman Şah oğlu." },
        { id: "td18", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🚢⚓💔👨‍👩‍👧‍👦⏳", answer: "Öyle Bir Geçer Zaman Ki", aliases: ["oyle bir gecer zaman ki"], hint: "2010 · Ali Kaptan, Cemile ve Küçük Osman." },
        { id: "td19", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🤫🧒🧒🧒⚖️💔", answer: "Suskunlar", aliases: ["suskunlar"], hint: "2012 · Çocukluk travmasının intikamını alan dört arkadaş." },
        { id: "td20", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "👠👗🍎🏢💘", answer: "Kiralık Aşk", aliases: ["kiralik ask"], hint: "2015 · Defne, Ömer İplikçi ve ayakkabı tasarımı." },
        { id: "td21", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🩺🧠👦🏻🏥❤️", answer: "Mucize Doktor", aliases: ["mucize doktor"], hint: "2019 · Otizmli cerrah Ali Vefa." },
        { id: "td22", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "📻📼🏘️👖📺", answer: "Seksenler", aliases: ["seksenler"], hint: "2012 · Çınaraltı Mahallesi, Pastacı Sami ve Ergun Plak." },
        { id: "td23", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🏡🍷🔪💅🕵️‍♀️", answer: "Ufak Tefek Cinayetler", aliases: ["ufak tefek cinayetler"], hint: "2017 · Sarmaşık sitesindeki dört kadın ve bir cinayet." },
        { id: "td24", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "👑🏰🤡🗡️😂", answer: "Prens", aliases: ["prens dizisi"], hint: "2023 · Bongomia Krallığı'nın ciddiye alınmayan ortanca prensi." },
        { id: "td25", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🤷‍♂️🛋️🍵📺🤪", answer: "Gibi", aliases: ["gibi dizisi"], hint: "2021 · Yılmaz, İlkkan ve Ersoy'un absürt tartışmaları." },
        { id: "td26", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🧹🏠💔😢📝", answer: "Masumlar Apartmanı", aliases: ["masumlar apartmani"], hint: "2020 · Safiye, Gülben ve çöp daire." },
        { id: "td27", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "⚖️🕵️‍♂️📁💔🔍", answer: "Yargı", aliases: ["yargi"], hint: "2021 · Savcı Ilgaz ve Avukat Ceylin." },
        { id: "td28", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🍯🐝🏫👩‍🏫📖", answer: "Çalıkuşu", aliases: ["calikusu"], hint: "Reşat Nuri Güntekin romanı · Feride ve Kamran." },
        { id: "td29", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🌹🏰🔥💔👰", answer: "Kızılcık Şerbeti", aliases: ["kizilcik serbeti"], hint: "2022 · Doğa ve Fatih'in iki zıt ailesi." },
        { id: "td30", cat: "turk-dizi", catLabel: "Türk Dizisi", emojis: "🚕📻😂👨‍👩‍👧‍👦🏘️", answer: "Çiçek Taksi", aliases: ["cicek taksi"], hint: "1995 · Ramazan, Tirbuson ve sarı taksi durağı." },

        // TÜRK FİLMLERİ (Konu & Sahneyle Net Anlatım)
        { id: "tf1", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🏫🍏🔔👨‍🏫😂", answer: "Hababam Sınıfı", aliases: ["hababam sinifi"], hint: "1975 · Mahmut Hoca, İnek Şaban ve Özel Çamlıca Lisesi." },
        { id: "tf2", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🛸👽 carpets 🕌😂", answer: "G.O.R.A.", aliases: ["gora"], hint: "2004 · Halı satıcısı Arif'in uzaylılar tarafından kaçırılması." },
        { id: "tf3", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🦖🦕🌲🏹😂", answer: "A.R.O.G", aliases: ["arog"], hint: "2008 · Arif'in taş devrine gönderilip futbol maçı yapması." },
        { id: "tf4", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🧣🚚💔👩🏻👦🏻", answer: "Selvi Boylum Al Yazmalım", aliases: ["selvi boylum al yazmalim"], hint: "1977 · 'Sevgi neydi? Sevgi emekti.' İlyas, Asya ve Cemşit." },
        { id: "tf5", cat: "turk-film", catLabel: "Türk Filmi", emojis: "⚽🏆🏘️🤝😂", answer: "Vizontele", aliases: ["vizontele"], hint: "2001 · Hakkari'ye ilk televizyonun gelişi ve Deli Emin." },
        { id: "tf6", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🎺🎶🎺🔥😂", answer: "Babam ve Oğlum", aliases: ["babam ve oglum"], hint: "2005 · Sadık'ın oğlu Deniz'i dedesinin çiftliğine bırakması. (Not: Emojide aile dramı)" },
        { id: "tf7", cat: "turk-film", catLabel: "Türk Filmi", emojis: "💍👰🤵🏃‍♂️💒", answer: "Düğün Dernek", aliases: ["dugun dernek"], hint: "2013 · Sivas'ta imece usulü düğün yapmaya çalışan dört arkadaş." },
        { id: "tf8", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🥛🐄🏃‍♂️💨😂", answer: "Süt Kardeşler", aliases: ["sut kardesler"], hint: "1976 · Gulyabani, Şaban ve Ramazan'ın konak macerası." },
        { id: "tf9", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🤠🏜️🚂💰😂", answer: "Yahşi Batı", aliases: ["yahsi bati"], hint: "2010 · Padişahın elmasını Amerika'ya götüren iki Osmanlı elçisi." },
        { id: "tf10", cat: "turk-film", catLabel: "Türk Filmi", emojis: "👨‍👧⚖️🔒7️⃣💔", answer: "7. Koğuştaki Mucize", aliases: ["7 kogustaki mucize", "yedinci kogustaki mucize"], hint: "2019 · Memo ve kızı Ova'nın 'Lingo Lingo' vedası." },
        { id: "tf11", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🎖️🇰🇷👧🏻🇹🇷💔", answer: "Ayla", aliases: ["ayla filmi"], hint: "2017 · Kore Savaşı'nda Süleyman Astsubay'ın bulduğu küçük kız." },
        { id: "tf12", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🎤💔🥃🌹🎶", answer: "Müslüm", aliases: ["muslum", "muslum baba"], hint: "2018 · Müslüm Gürses'in hayatını anlatan biyografi filmi." },
        { id: "tf13", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🏋️‍♂️🥇🇹🇷🏆💪", answer: "Cep Herkülü: Naim Süleymanoğlu", aliases: ["naim suleymanoglu", "cep herkulu", "naim"], hint: "2019 · Kendi ağırlığının üç katını kaldıran efsane halterci." },
        { id: "tf14", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🧙‍♂️🔮💍😂🏰", answer: "Kolpaçino", aliases: ["kolpacino"], hint: "2009 · Özgür, Sabri Abi ve 'Bana bir şey mi ima ediyorsun?'" },
        { id: "tf15", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🧔🏻🏨🏖️😂🍔", answer: "Recep İvedik", aliases: ["recep ivedik"], hint: "2008 · Cüzdanı sahibine teslim etmek için Antalya'ya giden agresif adam." },
        { id: "tf16", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🚪🏘️💰😡😂", answer: "Kibar Feyzo", aliases: ["kibar feyzo"], hint: "1978 · Maho Ağa, başlık parası ve 'Faşo ağa'." },
        { id: "tf17", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🥒🍋💔👨‍👩‍👧‍👦🏡", answer: "Neşeli Günler", aliases: ["neseli gunler"], hint: "1978 · Turşu suyu limonla mı sirkeyle mi yapılır kavgası." },
        { id: "tf18", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🏔️❄️🏨🕵️‍♂️💬", answer: "Kış Uykusu", aliases: ["kis uykusu"], hint: "2014 · Nuri Bilge Ceylan'ın Altın Palmiye ödüllü Kapadokya filmi." },
        { id: "tf19", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🚗👮‍♂️🔦🌾🕵️‍♂️", answer: "Bir Zamanlar Anadolu'da", aliases: ["bir zamanlar anadoluda"], hint: "2011 · Bozkırda gece boyu ceset arayan savcı, doktor ve komiser." },
        { id: "tf20", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🎸🎶💔🌊🌅", answer: "Issız Adam", aliases: ["issiz adam"], hint: "2008 · Alper, Ada ve 'Anlamazdın' şarkısı." },
        { id: "tf21", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🏴‍☠️⚔️🏰🇹🇷🦅", answer: "Battal Gazi", aliases: ["battal gazi", "battalgazi"], hint: "Cüneyt Arkın'ın tek başına kale fethettiği tarihi aksiyon." },
        { id: "tf22", cat: "turk-film", catLabel: "Türk Filmi", emojis: "💃🌹🎤💔😢", answer: "Bergen", aliases: ["bergen filmi"], hint: "2022 · 'Acıların Kadını' lakaplı şarkıcının hayat hikâyesi." },
        { id: "tf23", cat: "turk-film", catLabel: "Türk Filmi", emojis: "🏡👴🏻👦🏻💔🌳", answer: "Babam ve Oğlum", aliases: ["babam ve oglum"], hint: "2005 · 'Ona bir oda ver baba, gidecek yeri yok.'" },
        { id: "tf24", cat: "turk-film", catLabel: "Türk Filmi", emojis: "💰🎰🃏🔫🕶️", answer: "Organize İşler", aliases: ["organize isler"], hint: "2005 · Asım Noyan ve İstanbul'daki dolandırıcılık çetesi." },
        { id: "tf25", cat: "turk-film", catLabel: "Türk Filmi", emojis: "👨‍⚖️💰🕵️‍♂️😂📄", answer: "Eyyvah Eyvah", aliases: ["eyvah eyvah", "eyyvah eyvah"], hint: "2010 · Geyikli'den İstanbul'a babasını aramaya gelen klarnetçi Hüseyin." },

        // YABANCI DİZİ & FİLM (Konu & İkonik Unsurlarla)
        { id: "yf1", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🧪🚐💊💵🌵", answer: "Breaking Bad", aliases: ["breaking bad"], hint: "2008 · Kimya öğretmeni Walter White'ın karavanda başlayan hikâyesi." },
        { id: "yf2", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🐉❄️⚔️👑🐺", answer: "Game of Thrones", aliases: ["game of thrones", "got", "taht oyunlari"], hint: "2011 · Westeros, ejderhalar ve Demir Taht savaşı." },
        { id: "yf3", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "⚡👓🧙‍♂️🏰🦉", answer: "Harry Potter", aliases: ["harry potter"], hint: "Hogwarts Cadılık ve Büyücülük Okulu." },
        { id: "yf4", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "💍🌋🧙‍♂️🧝‍♂️🗡️", answer: "Yüzüklerin Efendisi", aliases: ["yuzuklerin efendisi", "lord of the rings", "lotr"], hint: "Tek Yüzük'ü Hüküm Dağı'na götüren Frodo ve dostları." },
        { id: "yf5", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🚢🧊💑🎻🌊", answer: "Titanic", aliases: ["titanik", "titanic"], hint: "1997 · Buz dağına çarpan dev gemi, Jack ve Rose." },
        { id: "yf6", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🎭🏦💰🔫🇪🇸", answer: "La Casa de Papel", aliases: ["la casa de papel", "money heist"], hint: "2017 · Profesör, Salvador Dali maskeleri ve İspanya Kraliyet Darphanesi." },
        { id: "yf7", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🟢🔺⭕🟩💰", answer: "Squid Game", aliases: ["squid game"], hint: "2021 · Çocuk oyunlarıyla hayatta kalma yarışması, 456 numara." },
        { id: "yf8", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "💤🌀🏙️⏳ Spinning", answer: "Başlangıç", aliases: ["inception", "baslangic"], hint: "2010 · Rüya içinde rüya ve dönen topaç." },
        { id: "yf9", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🚀🕳️🌌⏰👨‍👧", answer: "Yıldızlararası", aliases: ["interstellar", "yildizlararasi"], hint: "2014 · Kara delik, zaman genişlemesi ve kütüphane sahnesi." },
        { id: "yf10", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🕶️💊🟢💻🥋", answer: "The Matrix", aliases: ["matrix", "the matrix"], hint: "1999 · Mavi hap mı kırmızı hap mı? Neo." },
        { id: "yf11", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "☕🛋️🗽👫👫", answer: "Friends", aliases: ["friends"], hint: "1994 · Central Perk kafesi ve New York'taki altı arkadaş." },
        { id: "yf12", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "☂️🟡🍺🎺📖", answer: "How I Met Your Mother", aliases: ["himym", "how i met your mother"], hint: "2005 · Sarı şemsiye, mavi korna ve MacLaren's Pub." },
        { id: "yf13", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "📄🏢☕😂👔", answer: "The Office", aliases: ["the office", "office"], hint: "2005 · Dunder Mifflin kağıt şirketi ve Michael Scott." },
        { id: "yf14", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🦁👑🐗🐒🌅", answer: "Aslan Kral", aliases: ["aslan kral", "lion king", "the lion king"], hint: "Simba, Mufasa ve Hakuna Matata." },
        { id: "yf15", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🐀👨‍🍳🍲🇫🇷⭐", answer: "Ratatuy", aliases: ["ratatouille", "ratatuy"], hint: "Paris'te aşçı olmak isteyen şirin fare Remy." },
        { id: "yf16", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🎈🏠👴🏻👦🏻🐕", answer: "Yukarı Bak", aliases: ["up", "yukari bak"], hint: "Evinin çatısına binlerce balon bağlayıp uçan yaşlı adam." },
        { id: "yf17", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🚲🔦👾🧇🙃", answer: "Stranger Things", aliases: ["stranger things"], hint: "2016 · Hawkins kasabası, Eleven ve Ters Dünya." },
        { id: "yf18", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🏴‍☠️🧭🚢🍾🐙", answer: "Karayip Korsanları", aliases: ["karayip korsanlari", "pirates of the caribbean"], hint: "Kaptan Jack Sparrow ve Siyah İnci gemisi." },
        { id: "yf19", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🤡🃏🦇🌃💥", answer: "Kara Şövalye", aliases: ["the dark knight", "kara sovalye", "batman"], hint: "2008 · Batman ve Heath Ledger'ın unutulmaz Joker performansı." },
        { id: "yf20", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🏃‍♂️🍫🍤🏓🎖️", answer: "Forrest Gump", aliases: ["forrest gump"], hint: "1994 · 'Hayat bir kutu çikolata gibidir.' Koş Forrest koş!" },
        { id: "yf21", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🧟‍♂️🔫🪓🏥🚶‍♂️", answer: "The Walking Dead", aliases: ["the walking dead", "twd", "walking dead"], hint: "2010 · Komadan uyanan Şerif Rick Grimes ve zombi kıyameti." },
        { id: "yf22", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🕵️‍♂️🎻🇬🇧🔍🧥", answer: "Sherlock", aliases: ["sherlock", "sherlock holmes"], hint: "Baker Sokağı 221B ve Dr. Watson." },
        { id: "yf23", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🥊🧼🤫🏢💥", answer: "Dövüş Kulübü", aliases: ["fight club", "dovus kulubu"], hint: "1999 · İlk kuralı hakkında konuşmamak olan gizli kulüp." },
        { id: "yf24", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🍝🌹🐈🤵🔫", answer: "Baba", aliases: ["the godfather", "godfather", "baba"], hint: "1972 · Don Vito Corleone ve 'Ona reddedemeyeceği bir teklif yapacağım.'" },
        { id: "yf25", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🕷️🕸️🏙️📸🦸‍♂️", answer: "Örümcek Adam", aliases: ["spiderman", "spider-man", "orumcek adam"], hint: "Peter Parker: 'Büyük güç, büyük sorumluluk getirir.'" },
        { id: "yf26", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🚗⚡🕰️🔥👨‍🔬", answer: "Geleceğe Dönüş", aliases: ["back to the future", "gelecege donus"], hint: "1985 · Marty McFly, Doktor Brown ve DeLorean zaman makinesi." },
        { id: "yf27", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🦖🌴🚙🧬🦴", answer: "Jurassic Park", aliases: ["jurassic park", "jurassic world"], hint: "1993 · DNA'dan yeniden üretilen dinozorların adası." },
        { id: "yf28", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "🧠😊😢😡🤢😨", answer: "Ters Yüz", aliases: ["inside out", "ters yuz"], hint: "Neşe, Üzüntü, Öfke, Tiksinti ve Korku duygularının hikâyesi." },
        { id: "yf29", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "❄️👸⛄🏰🎶", answer: "Karlar Ülkesi", aliases: ["frozen", "karlar ulkesi"], hint: "Elsa, Anna ve kardan adam Olaf." },
        { id: "yf30", cat: "yabanci", catLabel: "Yabancı Dizi/Film", emojis: "💣☢️🎩🔬💥", answer: "Oppenheimer", aliases: ["oppenheimer"], hint: "2023 · Atom bombasının babası J. Robert Oppenheimer." },

        // ŞARKILAR (Şarkı Adı & Sözleriyle Net Anlatım)
        { id: "s1", cat: "sarki", catLabel: "Şarkı", emojis: "🐑💋🎶💃🕺", answer: "Kuzu Kuzu", aliases: ["tarkan kuzu kuzu"], hint: "Tarkan (2001) · 'İşte kuzu kuzu geldim...'" },
        { id: "s2", cat: "sarki", catLabel: "Şarkı", emojis: "☕4️⃣0️⃣🗓️❤️", answer: "Bir Fincan Kahve", aliases: ["bir fincan kahve olsam", "40 yil hatiri"], hint: "'Bir fincan kahve olsam kırk yıl hatırım vardı...'" },
        { id: "s3", cat: "sarki", catLabel: "Şarkı", emojis: "💋💋💋🔥💃", answer: "Şımarık", aliases: ["simarik", "tarkan simarik"], hint: "Tarkan (1997) · Nakaratında öpücük sesi olan dünya hiti." },
        { id: "s4", cat: "sarki", catLabel: "Şarkı", emojis: "🌧️🏙️🚶‍♂️💔🎶", answer: "Yağmurlar", aliases: ["yagmurlar", "sebnem ferah yagmurlar"], hint: "Şebnem Ferah · 'Yağmurlar yağar üstüme...'" },
        { id: "s5", cat: "sarki", catLabel: "Şarkı", emojis: "🌹💔🥀😢🎶", answer: "Gül Pembe", aliases: ["gulpembe", "baris manco gulpembe"], hint: "Barış Manço · 'Sen gülünce güller açar...'" },
        { id: "s6", cat: "sarki", catLabel: "Şarkı", emojis: "🍋🌶️🍅🥒🥗", answer: "Domates Biber Patlıcan", aliases: ["domates biber patlican"], hint: "Barış Manço · Sebze isimleriyle efsaneleşmiş şarkı." },
        { id: "s7", cat: "sarki", catLabel: "Şarkı", emojis: "🌊🚢💔😭⚓", answer: "Gesi Bağları", aliases: ["gesi baglari"], hint: "Kayseri yöresine ait hüzünlü türkü." },
        { id: "s8", cat: "sarki", catLabel: "Şarkı", emojis: "🌙⭐🇹🇷❤️🎶", answer: "Memleketim", aliases: ["bir baskadir benim memleketim"], hint: "Ayten Alpman · 'Bir başkadır benim memleketim...'" },
        { id: "s9", cat: "sarki", catLabel: "Şarkı", emojis: "🔥❤️‍🔥🚒🚨🎶", answer: "Yangın Var", aliases: ["yangin var"], hint: "Athena veya Çelik · 'İçimde yangın var...'" },
        { id: "s10", cat: "sarki", catLabel: "Şarkı", emojis: "🦋🌸☀️🌈🎶", answer: "Kelebek", aliases: ["kelebek"], hint: "Mabel Matiz veya Müslüm Gürses · 'Bir günlük ömrü olan...'" },
        { id: "s11", cat: "sarki", catLabel: "Şarkı", emojis: "👑👸👑🎶💃", answer: "Kraliçe", aliases: ["kralice", "hande yener kralice"], hint: "Hande Yener · 'Tahtım yıkılmaz...'" },
        { id: "s12", cat: "sarki", catLabel: "Şarkı", emojis: "🍷💔🥃🌙😢", answer: "Unutamazsın", aliases: ["unutamazsin", "muslum gurses unutamazsin"], hint: "Müslüm Gürses klasiği." },
        { id: "s13", cat: "sarki", catLabel: "Şarkı", emojis: "🎈🎈🎈☁️🎶", answer: "Uçan Balon", aliases: ["ucan balon", "balon"], hint: "Gökyüzüne yükselen renkli balonlar." },
        { id: "s14", cat: "sarki", catLabel: "Şarkı", emojis: "🌞🌻😊💛🎶", answer: "Sarı Çizmeli Mehmet Ağa", aliases: ["sari cizmeli mehmet aga"], hint: "Barış Manço · 'Yaz dostum, güzel sevmeyene adam denir mi?'" },
        { id: "s15", cat: "sarki", catLabel: "Şarkı", emojis: "🚂🛤️👋😢💔", answer: "Kara Tren", aliases: ["kara tren gecikir"], hint: "'Kara tren gecikir, belki hiç gelmez...'" },
        { id: "s16", cat: "sarki", catLabel: "Şarkı", emojis: "👻🎃🌙🕺🧟‍♂️", answer: "Thriller", aliases: ["michael jackson thriller"], hint: "Michael Jackson (1982) · Zombi dansıyla tarihe geçen klip." },
        { id: "s17", cat: "sarki", catLabel: "Şarkı", emojis: "👑🎸🎤👨🏻🇬🇧", answer: "Bohemian Rhapsody", aliases: ["bohemian rhapsody", "queen"], hint: "Queen · 'Mama, just killed a man...'" },
        { id: "s18", cat: "sarki", catLabel: "Şarkı", emojis: "☂️🌧️💃🎶🎤", answer: "Umbrella", aliases: ["rihanna umbrella"], hint: "Rihanna · 'Under my umbrella, ella, ella, eh, eh...'" },
        { id: "s19", cat: "sarki", catLabel: "Şarkı", emojis: "🐯👁️🥊🔥🎶", answer: "Eye of the Tiger", aliases: ["eye of the tiger", "rocky"], hint: "Survivor · Rocky filminin efsane antrenman şarkısı." },
        { id: "s20", cat: "sarki", catLabel: "Şarkı", emojis: "💎✨🌌🎤🎶", answer: "Diamonds", aliases: ["rihanna diamonds"], hint: "Rihanna · 'Shine bright like a diamond...'" },
        { id: "s21", cat: "sarki", catLabel: "Şarkı", emojis: "❤️🚢🎶🌊😢", answer: "My Heart Will Go On", aliases: ["my heart will go on", "celine dion"], hint: "Celine Dion · Titanic filminin unutulmaz müziği." },
        { id: "s22", cat: "sarki", catLabel: "Şarkı", emojis: "🚕🟡🏙️🎶🎤", answer: "Sarı Taksi", aliases: ["sari taksi"], hint: "İstanbul trafiğinin simgesi üzerine şarkı." },
        { id: "s23", cat: "sarki", catLabel: "Şarkı", emojis: "🌊🧜‍♀️💔🎶🌙", answer: "Deniz Üstü Köpürür", aliases: ["deniz ustu kopurur"], hint: "Cem Karaca yorumuyla hafızalara kazınan türkü." },
        { id: "s24", cat: "sarki", catLabel: "Şarkı", emojis: "🐺🌕🎸🔥🎶", answer: "Resimdeki Gözyaşları", aliases: ["resimdeki gozyaslari", "cem karaca"], hint: "Cem Karaca · 'Bir gün belki hayattan geçmişteki günlerden...'" },
        { id: "s25", cat: "sarki", catLabel: "Şarkı", emojis: "💔📞🚫😢🎶", answer: "Arama", aliases: ["arama", "tarkan arama"], hint: "Tarkan · 'Arama sorma beni...'" }
    ];

    // Metin normalizasyonu: Büyük/küçük harf, Türkçe karakter ve noktalama farklarını kaldırır
    function normalizeText(str) {
        return String(str || "")
            .toLocaleLowerCase("tr-TR")
            .replace(/ı/g, "i")
            .replace(/İ/g, "i")
            .replace(/ş/g, "s")
            .replace(/ğ/g, "g")
            .replace(/ü/g, "u")
            .replace(/ö/g, "o")
            .replace(/ç/g, "c")
            .replace(/[^a-z0-9]/g, "");
    }

    class NesinsenEmojiGame {
        constructor() {
            this.modal = document.getElementById("emojiModal");
            this.openBtn = document.getElementById("openEmojiBtn");
            this.closeBtn = document.getElementById("closeEmojiBtn");
            this.catPills = document.getElementById("emCategoryPills");

            this.streakEl = document.getElementById("emCurrentStreak");
            this.bestEl = document.getElementById("emBestStreak");
            this.livesEl = document.getElementById("emLivesDisplay");

            this.stageCard = document.getElementById("emStageCard");
            this.catTagEl = document.getElementById("emCatTag");
            this.qNumEl = document.getElementById("emQuestionNum");
            this.emojisEl = document.getElementById("emEmojisDisplay");
            this.hintBoxEl = document.getElementById("emHintBox");
            this.feedbackBoxEl = document.getElementById("emFeedbackBox");

            this.inputForm = document.getElementById("emInputForm");
            this.answerInput = document.getElementById("emAnswerInput");
            this.optionsGrid = document.getElementById("emOptionsGrid");
            this.helperBar = document.getElementById("emHelperBar");

            this.btnHint = document.getElementById("btnEmHint");
            this.btnChoices = document.getElementById("btnEmChoices");
            this.btnSkip = document.getElementById("btnEmSkip");

            this.gameOverBar = document.getElementById("emGameOverBar");
            this.btnRestart = document.getElementById("btnEmRestart");
            this.btnShare = document.getElementById("btnEmShare");

            if (!this.modal || !this.openBtn) return;

            this.activeCategory = "all";
            this.streak = 0;
            this.lives = 3;
            this.questionCounter = 0;
            this.usedIds = new Set();
            this.currentQ = null;
            this.roundLocked = false;
            this.gameOver = false;

            this.bindEvents();
            this.startNewGame();
        }

        getBestKey() {
            return `ns_emoji_best_${this.activeCategory}`;
        }

        getBestScore() {
            return Number(localStorage.getItem(this.getBestKey()) || 0);
        }

        saveBestScore(score) {
            if (score > this.getBestScore()) {
                localStorage.setItem(this.getBestKey(), String(score));
            }
            this.updateStatsUI();
        }

        updateStatsUI() {
            if (this.streakEl) this.streakEl.textContent = String(this.streak);
            if (this.bestEl) this.bestEl.textContent = String(this.getBestScore());
            if (this.livesEl) {
                const full = "❤️".repeat(Math.max(0, this.lives));
                const empty = "🖤".repeat(Math.max(0, 3 - this.lives));
                this.livesEl.textContent = full + empty;
            }
        }

        getPool() {
            if (this.activeCategory === "all") return EMOJI_QUESTIONS;
            return EMOJI_QUESTIONS.filter((q) => q.cat === this.activeCategory);
        }

        pickNextQuestion() {
            const pool = this.getPool();
            let available = pool.filter((q) => !this.usedIds.has(q.id));
            if (available.length === 0) {
                this.usedIds.clear();
                available = pool.slice();
            }
            const picked = available[Math.floor(Math.random() * available.length)];
            this.usedIds.add(picked.id);
            return picked;
        }

        startNewGame() {
            this.streak = 0;
            this.lives = 3;
            this.questionCounter = 0;
            this.usedIds.clear();
            this.gameOver = false;
            this.roundLocked = false;

            this.gameOverBar.classList.add("hidden");
            this.helperBar.classList.remove("hidden");
            this.updateStatsUI();
            this.nextRound();
        }

        nextRound() {
            this.roundLocked = false;
            this.questionCounter++;
            this.currentQ = this.pickNextQuestion();

            this.stageCard.classList.remove("is-correct", "is-wrong");
            this.catTagEl.textContent = this.currentQ.catLabel;
            this.qNumEl.textContent = `Soru #${this.questionCounter}`;
            this.emojisEl.textContent = this.currentQ.emojis;

            this.hintBoxEl.classList.add("hidden");
            this.hintBoxEl.textContent = "";
            this.feedbackBoxEl.classList.add("hidden");
            this.feedbackBoxEl.textContent = "";

            this.inputForm.classList.remove("hidden");
            this.answerInput.value = "";
            this.answerInput.disabled = false;
            this.optionsGrid.classList.add("hidden");
            this.optionsGrid.innerHTML = "";

            this.btnHint.disabled = false;
            this.btnChoices.disabled = false;
            this.btnSkip.disabled = false;

            if (!this.modal.classList.contains("hidden")) {
                setTimeout(() => this.answerInput.focus(), 50);
            }
        }

        revealHint() {
            if (this.roundLocked || !this.currentQ) return;
            const masked = this.currentQ.answer
                .split(" ")
                .map((word) => word[0] + "•".repeat(Math.max(1, word.length - 1)))
                .join(" ");
            this.hintBoxEl.textContent = `💡 İpucu: ${this.currentQ.hint} | Harf düzeni: ${masked}`;
            this.hintBoxEl.classList.remove("hidden");
            this.btnHint.disabled = true;
        }

        activateMultipleChoice() {
            if (this.roundLocked || !this.currentQ) return;
            const sameCatPool = EMOJI_QUESTIONS.filter(
                (q) => q.cat === this.currentQ.cat && q.id !== this.currentQ.id
            );
            const fallbackPool = EMOJI_QUESTIONS.filter((q) => q.id !== this.currentQ.id);
            const sourcePool = sameCatPool.length >= 3 ? sameCatPool : fallbackPool;

            const shuffledDistractors = sourcePool
                .slice()
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map((q) => q.answer);

            const choices = [this.currentQ.answer, ...shuffledDistractors].sort(() => Math.random() - 0.5);

            this.inputForm.classList.add("hidden");
            this.optionsGrid.innerHTML = "";
            choices.forEach((choiceText) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "em-choice-btn";
                btn.textContent = choiceText;
                btn.addEventListener("click", () => {
                    this.handleChoiceClick(btn, choiceText);
                });
                this.optionsGrid.appendChild(btn);
            });

            this.optionsGrid.classList.remove("hidden");
            this.btnChoices.disabled = true;
        }

        handleChoiceClick(clickedBtn, selectedText) {
            if (this.roundLocked) return;
            const isCorrect = normalizeText(selectedText) === normalizeText(this.currentQ.answer);

            this.optionsGrid.querySelectorAll(".em-choice-btn").forEach((b) => {
                b.disabled = true;
                if (normalizeText(b.textContent) === normalizeText(this.currentQ.answer)) {
                    b.classList.add("correct");
                }
            });

            if (!isCorrect) {
                clickedBtn.classList.add("wrong");
            }

            this.resolveRound(isCorrect, isCorrect ? "Doğru bildin!" : `Yanlış! Doğrusu: ${this.currentQ.answer}`);
        }

        checkTypedAnswer(rawInput) {
            if (this.roundLocked || !this.currentQ) return;
            const cleaned = normalizeText(rawInput);
            if (!cleaned) return;

            const validList = [this.currentQ.answer, ...(this.currentQ.aliases || [])].map(normalizeText);
            const isCorrect = validList.includes(cleaned);

            if (isCorrect) {
                this.resolveRound(true, `Helal! Cevap: ${this.currentQ.answer}`);
            } else {
                this.lives--;
                this.updateStatsUI();
                if (this.lives <= 0) {
                    this.resolveRound(false, `Canın bitti! Doğru cevap: ${this.currentQ.answer}`);
                } else {
                    this.stageCard.classList.add("is-wrong");
                    this.feedbackBoxEl.textContent = `"${rawInput}" değil! Kalan can: ${this.lives} — Tekrar dene veya ipucu aç.`;
                    this.feedbackBoxEl.classList.remove("hidden");
                    this.answerInput.select();
                    setTimeout(() => this.stageCard.classList.remove("is-wrong"), 450);
                }
            }
        }

        skipQuestion() {
            if (this.roundLocked || !this.currentQ) return;
            this.lives--;
            this.updateStatsUI();
            this.resolveRound(false, `Pas geçildi! Cevap: ${this.currentQ.answer}`);
        }

        resolveRound(isCorrect, message) {
            this.roundLocked = true;
            this.answerInput.disabled = true;
            this.btnHint.disabled = true;
            this.btnChoices.disabled = true;
            this.btnSkip.disabled = true;

            this.feedbackBoxEl.textContent = message;
            this.feedbackBoxEl.classList.remove("hidden");

            if (isCorrect) {
                this.streak++;
                this.saveBestScore(this.streak);
                this.stageCard.classList.remove("is-wrong");
                this.stageCard.classList.add("is-correct");
                setTimeout(() => this.nextRound(), 1200);
            } else {
                this.stageCard.classList.remove("is-correct");
                this.stageCard.classList.add("is-wrong");

                if (this.lives <= 0) {
                    this.gameOver = true;
                    this.helperBar.classList.add("hidden");
                    this.gameOverBar.classList.remove("hidden");
                    if (typeof window.trackGameEvent === "function") {
                        window.trackGameEvent("game_complete", "emoji_bulmaca", {
                            score_or_result: this.streak
                        });
                    }
                } else {
                    setTimeout(() => this.nextRound(), 1600);
                }
            }
        }

        copyShareScore() {
            const catNames = {
                all: "Karışık",
                "turk-dizi": "Türk Dizisi",
                "turk-film": "Türk Filmi",
                yabanci: "Yabancı Dizi/Film",
                sarki: "Şarkı"
            };
            const catLabel = catNames[this.activeCategory] || "Karışık";
            const text = `nesinsen.com.tr · Emoji Bulmaca (${catLabel})\n🎬 Serim: ${this.streak} (Rekorum: ${this.getBestScore()})\n\nSen emojilerden kaçını tanırsın? https://nesinsen.com.tr`;

            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(text).then(() => {
                if (typeof showToast === "function") {
                    showToast("Skor panoya kopyalandı!");
                }
            });
        }

        bindEvents() {
            this.openBtn.addEventListener("click", () => {
                this.modal.classList.remove("hidden");
                setTimeout(() => this.answerInput.focus(), 60);
                if (typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_open", "emoji_bulmaca", { source: "modal" });
                }
            });

            this.closeBtn.addEventListener("click", () => {
                if (!this.gameOver && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_exit", "emoji_bulmaca");
                }
                this.modal.classList.add("hidden");
            });

            this.modal.addEventListener("click", (e) => {
                if (e.target === this.modal) {
                    if (!this.gameOver && typeof window.trackGameEvent === "function") {
                        window.trackGameEvent("game_exit", "emoji_bulmaca");
                    }
                    this.modal.classList.add("hidden");
                }
            });

            this.catPills.addEventListener("click", (e) => {
                const btn = e.target.closest(".em-cat-btn");
                if (!btn) return;
                this.catPills.querySelectorAll(".em-cat-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                this.activeCategory = btn.dataset.cat;
                this.startNewGame();
            });

            this.inputForm.addEventListener("submit", (e) => {
                e.preventDefault();
                this.checkTypedAnswer(this.answerInput.value.trim());
            });

            this.btnHint.addEventListener("click", () => this.revealHint());
            this.btnChoices.addEventListener("click", () => this.activateMultipleChoice());
            this.btnSkip.addEventListener("click", () => this.skipQuestion());
            this.btnRestart.addEventListener("click", () => this.startNewGame());
            this.btnShare.addEventListener("click", () => this.copyShareScore());

            document.addEventListener("keydown", (e) => {
                if (this.modal.classList.contains("hidden")) return;
                if (e.key === "Escape") {
                    this.modal.classList.add("hidden");
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        new NesinsenEmojiGame();
    });
})();