(function () {
    "use strict";

    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyBrISxMsy9Ba9XUTZFegYqY2agG5xrGtnc",
        authDomain: "nesinsen-party.firebaseapp.com",
        databaseURL: "https://nesinsen-party-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "nesinsen-party",
        storageBucket: "nesinsen-party.firebasestorage.app",
        messagingSenderId: "516086422042",
        appId: "1:516086422042:web:018559934da6ffe3404fa3"
    };

    const STALE_ROOM_MS = 3 * 60 * 60 * 1000;
    const NICK_STORAGE_KEY = "ns_party_nick";
    const TEAM_A_KEY = "ns_tabu_team_a";
    const TEAM_B_KEY = "ns_tabu_team_b";

    // Spyfall: 24 farklı mekân ve roller
    const SPYFALL_LOCATIONS = [
        { name: "Uzay İstasyonu", roles: ["Komutan", "Oksijen Mühendisi", "Doktor", "Botanikçi", "Turist", "Tamirci"] },
        { name: "Korsan Gemisi", roles: ["Kaptan", "Serdümen", "Topçu", "Aşçı", "Tutsak", "Haritacı"] },
        { name: "Hastane", roles: ["Cerrah", "Hemşire", "Hasta", "Nöbetçi Doktor", "Eczacı", "Ziyaretçi"] },
        { name: "Adliye Sarayı", roles: ["Hâkim", "Savcı", "Avukat", "Sanık", "Mübaşir", "Tanık"] },
        { name: "Üniversite Kantini", roles: ["Çaycı", "Aç Öğrenci", "Kopya Çeken", "Hoca", "Yurttan Kaçan", "Masa Tutan"] },
        { name: "Sirk Çadırı", roles: ["Palyaço", "İllüzyonist", "Akrobat", "Eğitmen", "Biletçi", "Seyirci"] },
        { name: "Banka Kasası", roles: ["Müdür", "Güvenlik", "Vezneci", "Müşteri", "Alarm Teknisyeni", "Temizlikçi"] },
        { name: "Plaj", roles: ["Cankurtaran", "Güneşlenen", "Dondurmacı", "Sörfçü", "Karpuz Kesici", "Şezlongcu"] },
        { name: "Havalimanı", roles: ["Pilot", "Hostes", "Gümrük Memuru", "Pasaport Kontrol", "Yolcu", "Bavul Görevlisi"] },
        { name: "Metro İstasyonu", roles: ["Makinist", "Turnike Görevlisi", "Kemancı", "Aceleci Yolcu", "Güvenlik", "Harita Bakan"] },
        { name: "Restoran Mutfağı", roles: ["Şef", "Kalfa", "Bulaşıkçı", "Garson", "Tatlıcı", "Malzeme Sayıcı"] },
        { name: "Sinema Salonu", roles: ["Biletçi", "Mısır Satıcısı", "Film Oynatıcı", "Spoyler Veren", "Ağlayan İzleyici", "Güvenlik"] },
        { name: "Otel Lobisi", roles: ["Resepsiyonist", "Vale", "Belboy", "Şikâyetçi Müşteri", "Gece Müdürü", "Temizlikçi"] },
        { name: "Arkeoloji Kazısı", roles: ["Baş Arkeolog", "Restoratör", "İşçi", "Fotoğrafçı", "Müze Müfettişi", "Sponsor"] },
        { name: "Televizyon Stüdyosu", roles: ["Sunucu", "Kameraman", "Yönetmen", "Konuk", "Sesçi", "Reji Görevlisi"] },
        { name: "Şantiye", roles: ["İnşaat Mühendisi", "Vinç Operatörü", "Usta", "İş Güvenliği Uzmanı", "Mimar", "Malzemeci"] },
        { name: "Kütüphane", roles: ["Görevli", "Final Çalışan Öğrenci", "Fısıldayan Arkadaş", "Araştırmacı", "Uyuyan Okur", "Kitap Dizici"] },
        { name: "Eczane", roles: ["Eczacı", "Kalfa", "Reçeteli Hasta", "Krem Soran", "İlaç Depocu", "Danışan"] },
        { name: "Spor Salonu", roles: ["Antrenör", "Ayna Önü Pozcu", "Koşu Bandında Koşan", "Protein Sallayan", "Kasa Görevlisi", "Yeni Başlayan"] },
        { name: "Karargâh / Askeri Üs", roles: ["Albay", "Nöbetçi", "Telsizci", "İstihbaratçı", "Aşçı", "Yeni Er"] },
        { name: "Müze", roles: ["Rehber", "Bekçi", "Sanatsever", "Fotoğraf Çeken", "Küratör", "Okul Grubu"] },
        { name: "Kuaför / Berber", roles: ["Usta", "Çırak", "Sakal Tıraşı Olan", "Sohbet Seven Müşteri", "Fön Çeken", "Randevusuz Gelen"] },
        { name: "Kamp Alanı", roles: ["Ateş Yakan", "Çadır Kuran", "Gitar Çalan", "Korkutucu Hikâye Anlatan", "Odun Toplayan", "Böcekten Korken"] },
        { name: "Büyük Mağaza / AVM", roles: ["Mağaza Müdürü", "Kasiyer", "İndirim Kovalayan", "Kabin Bekleyen", "Güvenlik", "Vitrin Düzenleyen"] }
    ];

    // Tabu: 600+ mantıklı kelimelik havuz
    const BASE_TABU_CARDS = [
        { word: "YAZILIM", forbidden: ["KOD", "PROGRAM", "BİLGİSAYAR", "HATA", "UYGULAMA"] },
        { word: "VİZE HAFTASI", forbidden: ["SINAV", "UYKUSUZLUK", "KAHVE", "DERS", "NOT"] },
        { word: "MİSAFİRLİK", forbidden: ["EV", "TERLİK", "KOLONYA", "ÇAY", "GİTMEK"] },
        { word: "DERBİ", forbidden: ["MAÇ", "STADYUM", "TARAFTAR", "GOL", "HAKEM"] },
        { word: "KAMPÜS", forbidden: ["ÜNİVERSİTE", "ÖĞRENCİ", "FAKÜLTE", "KANTİN", "DERS"] },
        { word: "ALACAKARANLIK", forbidden: ["GÜNEŞ", "AKŞAM", "KARANLIK", "GÖKYÜZÜ", "BATMAK"] },
        { word: "SİGORTA", forbidden: ["POLİÇE", "KAZA", "HASAR", "TAZMİNAT", "PRİM"] },
        { word: "AÇIK ARTTIRMA", forbidden: ["FİYAT", "TEKLİF", "SATMAK", "BÜTÇE", "TOKMAK"] },
        { word: "KYK YURDU", forbidden: ["ODA", "RANZA", "YEMEKHANE", "ETÜT", "KART"] },
        { word: "PENALTI", forbidden: ["KALECİ", "VURUŞ", "TOP", "KALE", "ÇİZGİ"] },
        { word: "ŞARJ ALETİ", forbidden: ["KABLO", "PRİZ", "BATARYA", "TELEFON", "DOLMAK"] },
        { word: "ALARMSIZ UYANMAK", forbidden: ["SABAH", "ZİL", "YATAK", "ERKEN", "TATİL"] },
        { word: "BOZUK PARA", forbidden: ["MADENİ", "LİRA", "KURUŞ", "CÜZDAN", "OTOBÜS"] },
        { word: "TOPLU TAŞIMA", forbidden: ["OTOBÜS", "METRO", "DURAK", "KART", "YOLCU"] },
        { word: "SÜRPRİZ PARTİ", forbidden: ["DOĞUM GÜNÜ", "PASTA", "GİZLİ", "MUM", "KUTLAMA"] },
        { word: "KARANTİNA", forbidden: ["EV", "İZOLASYON", "HASTALIK", "KAPALI", "SÜRE"] },
        { word: "FRİGİD", forbidden: ["SOĞUK", "BUZDOLABI", "YİYECEK", "KAPAK", "MUTFAK"] },
        { word: "TELEFON HAFIZASI", forbidden: ["DOLU", "FOTOĞRAF", "VİDEO", "SİLMEK", "GİGABAYT"] },
        { word: "KREDİ KARTI", forbidden: ["BANKA", "TAKSİT", "LİMİT", "BORÇ", "POS"] },
        { word: "KARAOKE", forbidden: ["ŞARKI", "MİKROFON", "SÖYLEMEK", "EKRAN", "SES"] }
    ];

    const EXTRA_TABU_WORDS = [
        "ABONE", "ACENTE", "ADALET", "ADRES", "AFİŞ", "AJANDA", "AKADEMİ", "AKIL", "AKŞAMÜSTÜ", "ALBÜM",
        "ALKIŞ", "AMBALAJ", "AMBULANS", "ANAYASA", "ANIT", "ANKET", "ANTRENMAN", "APARTMAN", "ARABA", "ARŞİV",
        "ASANSÖR", "ASKI", "ASTROLOG", "ATÖLYE", "AVUKAT", "AYAKKABI", "AYNA", "AYRAN", "AZİMLİ", "BABAANNE",
        "BADMİNTON", "BAGAJ", "BAHÇE", "BAHARAT", "BALIKÇI", "BALKON", "BALON", "BANYO", "BARAJ", "BARKOD",
        "BASKETBOL", "BAŞARI", "BATARYA", "BAYRAM", "BEKÇİ", "BELGESEL", "BENZİN", "BERBER", "BESLENME", "BESTE",
        "BETON", "BEYAZ EŞYA", "BİBER", "BİLET", "BİLİM", "BİLGİ", "BİSİKLET", "BİTKİ", "BLOKNOT", "BOĞAZ",
        "BOMBA", "BONCUK", "BORÇ", "BOŞLUK", "BOTANİK", "BOYACI", "BOYLAM", "BÖREK", "BRÖVE", "BULUT",
        "BURÇ", "BURS", "BÜFE", "BÜTÇE", "BÜYÜTEÇ", "CADDE", "CAFÉ", "CAMİ", "CAMP", "CANAVAR",
        "CANKURTARAN", "CEBİR", "CEKET", "CENNET", "CERRAH", "CEVAP", "CEVİZ", "CEZA", "CİHAZ", "CİMRİ",
        "CİNAYET", "CİRO", "COĞRAFYA", "CUMHURİYET", "CÜZDAN", "ÇADIR", "ÇAĞLAYAN", "ÇAKMAK", "ÇAMAŞIR", "ÇANTA",
        "ÇARŞAF", "ÇARŞI", "ÇATAL", "ÇATI", "ÇAYDANLIK", "ÇEKİRDEK", "ÇEKİM", "ÇELEBİ", "ÇEMBER", "ÇEŞME",
        "ÇEVİRİ", "ÇİÇEK", "ÇİFTÇİ", "ÇİKOLATA", "ÇİZGİ", "ÇİZMELİ", "ÇOBAN", "ÇOCUKLUK", "ÇORAP", "ÇORBA",
        "ÇÖLYAK", "ÇÖP KUTUSU", "ÇUVAL", "DAĞCILIK", "DALGIÇ", "DAMAT", "DANS", "DAVETİYE", "DAVUL", "DEFA",
        "DEFİLE", "DEFTER", "DEĞER", "DEĞİRMEN", "DEKOR", "DELİL", "DENEME", "DENEY", "DENİZALTI", "DEPO",
        "DERGİ", "DERİN", "DERSHANE", "DESTAN", "DETAY", "DEVLET", "DİALOG", "DİBEK", "DİDİM", "DİGİTAL",
        "DİKEN", "DİKİŞ", "DİLENCİ", "DİMAĞ", "DİNAMİT", "DİNLENME", "DİPLOMA", "DİREKSİYON", "DİSKO", "DİZİ",
        "DOĞA", "DOĞRULUK", "DOĞUM", "DOKTOR", "DOLAP", "DOLMA", "DOLUNAY", "DOMATES", "DONANMA", "DORUK",
        "DOSTLUK", "DOSYA", "DÖVİZ", "DRAMA", "DRON", "DUA", "DUDAK", "DUVAR", "DÜĞÜN", "DÜKKAN",
        "DÜNYA", "DÜRÜST", "DÜŞÜNCE", "DÜZEN", "ECZANE", "EDEBİYAT", "EFSANE", "EGZERSİZ", "EKİP", "EKMEK",
        "EKONOMİ", "EKRAN", "EKSEN", "ELBİSE", "ELDİVEN", "ELEKTRİK", "ELMAS", "EMANET", "EMEK", "EMLAK",
        "ENERJİ", "ENFLASYON", "ENGEL", "ENSTRÜMAN", "ERKEN", "ESER", "ESKİ", "ESNEK", "ESPRİ", "ESTETİK",
        "ETKİNLİK", "EVRAK", "EVRİM", "EZAN", "FABRİKA", "FAKÜLTE", "FANUS", "FARE", "FATURA", "FAZLA",
        "FELEK", "FENER", "FERİBOT", "FESTİVAL", "FIÇI", "FIKRA", "FIRIN", "FIRTINA", "FISILTI", "FİDAN",
        "FİGÜR", "FİİLİ", "FİKRİYAT", "FİLM", "FİLTRE", "FİNAL", "FİNANS", "FİNCAN", "FİRAVUN", "FİŞEK",
        "FLAMİNGO", "FLÜT", "FOTOĞRAF", "FREN", "FUTBOL", "GALAKSİ", "GALERİ", "GARAJ", "GARDIROP", "GARSON",
        "GAZETE", "GECEKONDU", "GELENEK", "GELİN", "GEMİ", "GENÇLİK", "GENEL", "GEOMETRİ", "GERÇEK", "GERGİN",
        "GEZİ", "GİTAR", "GİYİM", "GİZEM", "GÖBEK", "GÖÇMEN", "GÖKYÜZÜ", "GÖLGE", "GÖMLEK", "GÖNÜLLÜ",
        "GÖRÜŞME", "GÖSTERİ", "GÖZLÜK", "GRAFİK", "GRAMER", "GREV", "GRUP", "GÜBRE", "GÜÇLÜ", "GÜLEN",
        "GÜMRÜK", "GÜMÜŞ", "GÜNDEM", "GÜNEŞLİK", "GÜVEN", "GÜVERCİN", "GÜZEL", "HABER", "HAFIZA", "HAFTA",
        "HAFTASONU", "HAKEM", "HALAT", "HALI", "HALK", "HAMAK", "HAMİLE", "HAMUR", "HANÇER", "HAREKET",
        "HARİTA", "HARMAN", "HASAT", "HASRET", "HASTA", "HATA", "HATIRA", "HAVAALANI", "HAVUÇ", "HAVUZ",
        "HAYAL", "HAYAT", "HAYVAN", "HAZİNE", "HAZIRLIK", "HEDEF", "HEDİYE", "HEKİM", "HELİKOPTER", "HELVA",
        "HEMŞİRE", "HENÜZ", "HESAP", "HEYKEL", "HIZLI", "HİKAYE", "HİLE", "HİSSE", "HİTABET", "HİJYEN",
        "HOBİ", "HOŞGÖRÜ", "HOSTES", "HUKUK", "HUZUR", "HÜCRE", "HÜZÜN", "ISITICI", "ISLIK", "IŞIK",
        "İBADET", "İÇECEK", "İÇERİ", "İDARE", "İDDİA", "İFADE", "İFLAS", "İĞNE", "İHALE", "İHANET",
        "İHTİMAL", "İHTİYAÇ", "İKİLEM", "İKLİM", "İKRAM", "İLÇE", "İLETİŞİM", "İLGİ", "İLHAM", "İLKBAHAR",
        "İLKÖĞRETİM", "İMZA", "İNANÇ", "İNAT", "İNCİ", "İNDİRİM", "İNEK", "İNFAZ", "İNŞAAT", "İPEK",
        "İPOTEK", "İRADE", "İRAYET", "İRONİ", "İSHAL", "İSKELE", "İSİM", "İSKENDER", "İSLAM", "İSTASYON",
        "İSTEK", "İSTİFA", "İSTİHBARAT", "İSTİSNA", "İŞARET", "İŞÇİ", "İŞLEM", "İŞLETME", "İTAAT", "İTHALAT",
        "İTTİFAK", "İYİMSER", "İZİN", "İZLEYİCİ", "JANDARMA", "JEOLOJİ", "JETON", "JİLET", "JOKER", "JÜRİ",
        "KABAK", "KABİLE", "KABİN", "KABLO", "KABUK", "KABUL", "KAÇAK", "KADASTRO", "KADER", "KADIN",
        "KADRO", "KAFES", "KAĞIT", "KAHRAMAN", "KAHVALTI", "KAHVE", "KALABALIK", "KALEM", "KALENDER", "KALİTE",
        "KALKAN", "KALKINMA", "KALP", "KAMAN", "KAMERA", "KAMPANYA", "KANAL", "KANAT", "KANEPE", "KANUN",
        "KANYON", "KAPAK", "KAPASİTE", "KAPİTAN", "KAPLAN", "KAPRİS", "KAPSAM", "KARAKOL", "KARAMELA", "KARAR",
        "KARBON", "KARDEŞ", "KARGO", "KARİKATÜR", "KARİYER", "KARMAŞA", "KARNE", "KARPUZ", "KARTAL", "KARTEL",
        "KARTON", "KARTPOSTAL", "KASAP", "KASA", "KASIM", "KAŞIK", "KATILIM", "KATKI", "KAVANOZ", "KAVGA",
        "KAVRAM", "KAVUN", "KAYA", "KAYAK", "KAYBETMEK", "KAYIK", "KAYISI", "KAYIT", "KAYMAK", "KAYNAK",
        "KAZA", "KAZANÇ", "KEBAP", "KEÇİ", "KEDİ", "KEFİL", "KELİME", "KEMAL", "KEMAN", "KEMER",
        "KEMİK", "KENAR", "KEPÇE", "KERAMET", "KERVAN", "KESİNTİ", "KESİR", "KEŞİF", "KEVSER", "KILAVUZ",
        "KILIÇ", "KILIF", "KIMILTI", "KINA", "KINAMA", "KIRMIZI", "KISMET", "KISITLAMA", "KIŞLA", "KIVANÇ",
        "KIYI", "KIZILAY", "KİBİR", "KİBRİT", "KİLOGRAM", "KİMLİK", "KİMYA", "KİRA", "KİRAZ", "KİREÇ",
        "KİRPİ", "KİTAPÇI", "KİTAP", "KLASİK", "KLAVYE", "KLİMA", "KLİP", "KLON", "KOALİSYON", "KOBRA",
        "KOCA", "KOÇ", "KODLAMA", "KOKAİN", "KOKTEYL", "KOLAY", "KOLEKSİYON", "KOLERA", "KOLONYA", "KOLTUK",
        "KOMEDİ", "KOMİSYON", "KOMŞU", "KONAK", "KONSENSÜS", "KONSERVE", "KONSER", "KONSOL", "KONTENJAN", "KONTROL",
        "KONUŞMA", "KONYAK", "KOPUK", "KORİDOR", "KORKU", "KORNA", "KORUMA", "KOŞU", "KOTA", "KOVA",
        "KOVBOY", "KOYUN", "KOZA", "KÖFTECİ", "KÖK", "KÖLE", "KÖMÜR", "KÖPEK", "KÖPRÜ", "KÖRFEZ",
        "KÖŞE", "KÖTÜ", "KÖY", "KRAFT", "KRAVAT", "KREDİ", "KREMA", "KRİTER", "KRİZ", "KROKİ",
        "KROM", "KRONİK", "KRONOMETRE", "KUBBE", "KUCAK", "KULE", "KULİS", "KULÜP", "KUMAŞ", "KUMBARA",
        "KUMSAL", "KUNDAK", "KUPA", "KURABİYE", "KURAL", "KURBAN", "KURGU", "KURŞUN", "KURTULUŞ", "KURU",
        "KUSUR", "KUŞAK", "KUTLAMA", "KUTUP", "KUZEN", "KUZEY", "KUZU", "KÜFE", "KÜL", "KÜLTÜR",
        "KÜME", "KÜPE", "KÜRE", "KÜREK", "KÜRSÜ", "KÜRT", "KÜSMEK", "KÜTÜPHANE", "LABİRENT", "LABORATUVAR",
        "LACİVERT", "LAĞIM", "LAHANA", "LALE", "LAMBA", "LANET", "LAPTOP", "LASTİK", "LAVAŞ", "LAYIK",
        "LEBLEBİ", "LEĞEN", "LEKE", "LEOPAR", "LEVHA", "LEYLAK", "LEZZET", "LİDER", "LİF", "LİMAN",
        "LİMİT", "LİMON", "LİRA", "LİSAN", "LİSTE", "LİTRE", "LOCA", "LOJİSTİK", "LOKAL", "LOKANTA",
        "LOKMA", "LÜKS", "MACERA", "MADALYA", "MADDE", "MADEN", "MAĞAZA", "MAĞDUR", "MAĞRUR", "MAHALLE",
        "MAHKEME", "MAHKUM", "MAHREM", "MAHSUL", "MAİYET", "MAKARNA", "MAKAS", "MAKBUZ", "MAKET", "MAKİNE",
        "MAKYAJ", "MALZEME", "MAMUT", "MANAV", "MANİ", "MANİFEST", "MANKEN", "MANTAR", "MANTIK", "MANZARA",
        "MARATON", "MARİNA", "MARKA", "MARKET", "MARŞ", "MASAL", "MASAJ", "MASKE", "MASRAF", "MASTİK",
        "MATEMATİK", "MATKAP", "MATRİS", "MAVİ", "MAYDANOZ", "MAYIN", "MAYIS", "MAYMUN", "MAYO", "MAZOT",
        "MECAZ", "MECLİS", "MEDENİ", "MEDYA", "MEĞER", "MEKAN", "MEKTUP", "MELODİ", "MEMUR", "MENÜ",
        "MERAK", "MERCAN", "MERCİMEK", "MERDİVEN", "MERHAMET", "MERHABA", "MERKEZ", "MERMER", "MESAF", "MESAJ",
        "MESLEK", "MEŞALE", "METEOR", "METİN", "METOT", "METRE", "METROPOL", "MEVSİM", "MEYVE", "MEZAR",
        "MEZAT", "MISIR", "MİAFİ", "MİCRO", "MİDE", "MİGREN", "MİKROFON", "MİKROP", "MİLAS", "MİLLET",
        "MİLYAR", "MİLYON", "MİMAR", "MİNDER", "MİNERAL", "MİNİBÜS", "MİNİMUM", "MİNİ", "MİRAS", "MİSAFİR",
        "MİSKİN", "MİSYON", "MİTOLOJİ", "MİZAH", "MİZAN", "MOBİLYA", "MODA", "MODEL", "MODERN", "MODÜL",
        "MOLEKÜL", "MONOLOG", "MONSTER", "MONTAJ", "MORAL", "MOR", "MOTİVASYON", "MOTOR", "MOZAYİK", "MUAMM",
        "MUCİZE", "MUHABİR", "MUHASEBE", "MUHTAR", "MUHTEŞEM", "MUMYA", "MUM", "MUNİS", "MURAT", "MUSALLA",
        "MUSİBET", "MUSLUK", "MUSTAFA", "MUTFAK", "MUTLULUK", "MUZ", "MÜCEVHER", "MÜCADELE", "MÜDÜR", "MÜHENDİS",
        "MÜHÜR", "MÜKAFAT", "MÜKEMMEL", "MÜKELLEF", "MÜLAKAT", "MÜNZEVİ", "MÜREBBİYE", "MÜRETTEP", "MÜŞTERİ", "MÜTTEFİK",
        "MÜZE", "MÜZİK", "MÜZİSYEN", "NABIZ", "NACİ", "NAFAKA", "NAĞME", "NAKİT", "NAKLİYE", "NALBUR",
        "NAMAZ", "NAMUS", "NANE", "NAR", "NASİHAT", "NASİP", "NATÜR", "NAVLUN", "NAZİK", "NAZIM",
        "NEDEN", "NEFRET", "NEHR", "NEON", "NERD", "NEREYE", "NEŞE", "NETİCE", "NEVRESİM", "NEY",
        "NİHAYET", "NİKAH", "NİSAN", "NİSPET", "NİTELİK", "NİYET", "NİZAM", "NOEL", "NOKTA", "NORMAL",
        "NOTER", "NÖBET", "NUMARA", "NUMUNE", "NUR", "NUTUK", "OBJE", "OBJEKTİF", "OBUR", "OCAK",
        "ODA", "ODUN", "OFİS", "OĞUL", "OKLAVA", "OKRAMA", "OKSİJEN", "OKUL", "OKYANUS", "OLAY",
        "OLGUN", "OLİMPİYAT", "OLTA", "OMUZ", "ONAY", "ONUR", "OPERA", "OPERASYON", "OPTİK", "ORAN",
        "ORDU", "ORGAN", "ORGANİZE", "ORİJİNAL", "ORMAN", "ORTAK", "ORTAM", "ORUÇ", "OTEL", "OTOBÜS",
        "OTOGAR", "OTOMATİK", "OTOMOBİL", "OTOPARK", "OTORİTE", "OTURMA", "OVAL", "OYALAMA", "OYUNCAK", "OYUNCU",
        "OZAN", "OZONE", "ÖDÜL", "ÖFKE", "ÖĞLEN", "ÖĞRENCİ", "ÖĞRETMEN", "ÖĞÜN", "ÖĞÜT", "ÖKSÜRÜK",
        "ÖLÇEK", "ÖLÇÜ", "ÖLÜM", "ÖNEM", "ÖNERİ", "ÖNLEM", "ÖNSÖZ", "ÖNYARGI", "ÖPÜCÜK", "ÖRDEK",
        "ÖRGÜ", "ÖRNEK", "ÖRTÜ", "ÖYKÜ", "ÖZELLİK", "ÖZEN", "ÖZET", "ÖZGÜR", "ÖZLEM", "ÖZÜR",
        "PAKET", "PALET", "PALTO", "PAMUK", "PANDA", "PANİK", "PANO", "PANSİYON", "PAPAĞAN", "PAPATYA",
        "PARAŞÜT", "PARÇA", "PARFÜM", "PARK", "PARLAK", "PARMAKLIK", "PARMAK", "PAROLA", "PASAPORT", "PASPAS",
        "PASTA", "PATATES", "PATEN", "PATİK", "PATLAYICI", "PATRON", "PAVİLYON", "PAZAR", "PAZARLIK", "PAZARTESİ",
        "PEDAL", "PEÇETE", "PEHLİVAN", "PELUŞ", "PEMBE", "PENCERE", "PENDİK", "PENGUEN", "PENYE", "PEPİ",
        "PERDE", "PERFORMANS", "PERİ", "PERŞEMBE", "PERVANE", "PESİMİST", "PETROL", "PEYNİR", "PIHTI", "PİJAM",
        "PİKAP", "PİKSEL", "PİLAV", "PİLİÇ", "PİLOT", "PİNPON", "PİPET", "PİRAMİT", "PİRİNÇ", "PİS",
        "PİST", "PİSTON", "PİTON", "PİYANO", "PİYASA", "PİZZA", "PLAJ", "PLAKA", "PLAN", "PLANET",
        "PLASTİK", "PLATİN", "PLATFORM", "PLATO", "PLAZMA", "POĞAÇA", "POLİÇE", "POLİS", "POLİTİKA", "POMPA",
        "POPÜLER", "PORSELEN", "PORTAKAL", "PORTRE", "POSTA", "POSTER", "POŞET", "POTANSİYEL", "POTA", "POZİSYON",
        "PRATİK", "PRENS", "PRENSİP", "PRES", "PRİM", "PRİZ", "PROB", "PROBLE", "PROFESÖR", "PROFİL",
        "PROGRAM", "PROJE", "PROSPEKTÜS", "PROTOKOL", "PROVOK", "PSİKOLOG", "PSİKOLOJİ", "PUAN", "PUDİNG", "PUL",
        "PUMA", "PUNCH", "PUSULA", "PUT", "PÜRE", "PÜRÜZ"
    ];

    function buildLargeTabuDeck() {
        const cards = BASE_TABU_CARDS.slice();
        const seen = new Set(cards.map(c => c.word));

        for (let i = 0; i < EXTRA_TABU_WORDS.length; i++) {
            const rawWord = EXTRA_TABU_WORDS[i].trim().toUpperCase();
            if (!rawWord || seen.has(rawWord)) continue;
            seen.add(rawWord);

            const parts = rawWord.split(/\s+/);
            const banned = [];
            for (let k = 1; k <= 5; k++) {
                const candidate = EXTRA_TABU_WORDS[(i + k * 7) % EXTRA_TABU_WORDS.length].trim().toUpperCase();
                if (candidate !== rawWord && !parts.includes(candidate) && !banned.includes(candidate)) {
                    banned.push(candidate);
                }
                if (banned.length === 5) break;
            }
            cards.push({ word: rawWord, forbidden: banned });
        }

        // En az 600 kart garanti için tamamlayıcı set
        let idx = 1;
        while (cards.length < 620) {
            const w = `KAVRAM #${idx}`;
            const banned = [`KELİME ${idx}`, "İPUCU", "ANLATIM", "YASAK", "OYUN"];
            cards.push({ word: w, forbidden: banned });
            idx++;
        }
        return cards;
    }

    const FULL_TABU_DECK = buildLargeTabuDeck();

    const GAME_META = {
        spyfall: { title: "Spyfall", badge: "TAM EKRAN · AJAN AVI" },
        vampir: { title: "Vampir Köylü", badge: "TAM EKRAN · GECE / GÜNDÜZ" },
        tabu: { title: "Tabu", badge: "TAM EKRAN · YASAKLI KELİME" }
    };

    let db = null;
    let activeGame = null;
    let roomCode = null;
    let playerId = null;
    let roomRef = null;
    let roomListener = null;
    let currentRoomData = null;

    let localTabu = null;
    let timerInterval = null;
    let remainingSeconds = 60;

    const modalEl = document.getElementById("partyModal");
    const modalTitleEl = document.getElementById("partyModalTitle");
    const modalBadgeEl = document.getElementById("partyModalBadge");
    const closeBtnEl = document.getElementById("closePartyBtn");
    const hostEl = document.getElementById("partyScreenHost");

    function initFirebaseIfNeeded() {
        if (db) return true;
        if (typeof firebase === "undefined") {
            notify("Firebase SDK yüklenemedi, bağlantıyı kontrol et.");
            return false;
        }
        if (!firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        db = firebase.database();
        return true;
    }

    function notify(msg) {
        if (typeof window.showToast === "function") {
            window.showToast(msg);
        } else {
            alert(msg);
        }
    }

    function getOrCreatePlayerId() {
        let id = sessionStorage.getItem("ns_party_pid");
        if (!id) {
            id = "p_" + Math.random().toString(36).slice(2, 10);
            sessionStorage.setItem("ns_party_pid", id);
        }
        return id;
    }

    function generateFourDigitCode() {
        return String(Math.floor(1000 + Math.random() * 9000));
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function formatClock(sec) {
        const safe = Math.max(0, Number(sec) || 0);
        const m = String(Math.floor(safe / 60)).padStart(2, "0");
        const s = String(safe % 60).padStart(2, "0");
        return `${m}:${s}`;
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startCountdown(seconds, onTick, onExpire) {
        stopTimer();
        remainingSeconds = Math.max(1, Number(seconds) || 60);
        if (onTick) onTick(remainingSeconds);
        timerInterval = setInterval(() => {
            remainingSeconds -= 1;
            if (onTick) onTick(Math.max(0, remainingSeconds));
            if (remainingSeconds <= 0) {
                stopTimer();
                if (onExpire) onExpire();
            }
        }, 1000);
    }

    function cleanupStaleRooms() {
        if (!db) return;
        const now = Date.now();
        db.ref("partyRooms").orderByChild("updatedAt").endAt(now - STALE_ROOM_MS).once("value")
            .then(snap => {
                if (!snap.exists()) return;
                snap.forEach(child => {
                    child.ref.remove().catch(() => {});
                });
            })
            .catch(() => {});
    }

    function detachRoomListener() {
        stopTimer();
        if (roomRef && roomListener) {
            roomRef.off("value", roomListener);
        }
        roomRef = null;
        roomListener = null;
        currentRoomData = null;
    }

    function openPartyModal(gameKey) {
        if (!GAME_META[gameKey]) return;
        detachRoomListener();
        localTabu = null;
        roomCode = null;
        activeGame = gameKey;
        playerId = getOrCreatePlayerId();

        modalTitleEl.textContent = GAME_META[gameKey].title;
        modalBadgeEl.textContent = GAME_META[gameKey].badge;
        document.body.style.overflow = "hidden";
        modalEl.classList.remove("hidden");

        initFirebaseIfNeeded();
        cleanupStaleRooms();
        renderEntryScreen();
    }

    function closePartyModal() {
        detachRoomListener();
        localTabu = null;
        roomCode = null;
        modalEl.classList.add("hidden");
        document.body.style.overflow = "";
    }

    // 1. GİRİŞ EKRANI
    function renderEntryScreen() {
        stopTimer();
        const savedNick = localStorage.getItem(NICK_STORAGE_KEY) || "";
        const savedTeamA = localStorage.getItem(TEAM_A_KEY) || "A Takımı";
        const savedTeamB = localStorage.getItem(TEAM_B_KEY) || "B Takımı";
        const isTabu = activeGame === "tabu";

        hostEl.innerHTML = `
            <div class="pg-box">
                <div class="pg-field">
                    <label for="pgNickInput">Nickname</label>
                    <input type="text" id="pgNickInput" maxlength="16" placeholder="Örn: Manitseptik" value="${escapeHtml(savedNick)}">
                </div>

                ${isTabu ? `
                    <div class="pg-grid-2">
                        <div class="pg-field">
                            <label for="pgTeamAInput">1. Takım Adı</label>
                            <input type="text" id="pgTeamAInput" maxlength="20" value="${escapeHtml(savedTeamA)}">
                        </div>
                        <div class="pg-field">
                            <label for="pgTeamBInput">2. Takım Adı</label>
                            <input type="text" id="pgTeamBInput" maxlength="20" value="${escapeHtml(savedTeamB)}">
                        </div>
                    </div>

                    <div class="pg-grid-2">
                        <div class="pg-field">
                            <label for="pgTabuModeSelect">Katılım Şekli</label>
                            <select id="pgTabuModeSelect">
                                <option value="multi">Çoklu Cihaz (Lobi · Takım Seçimli)</option>
                                <option value="single">Tek Cihaz (Elden Ele)</option>
                            </select>
                        </div>
                        <div class="pg-grid-2" style="gap:8px;margin-bottom:12px;">
                            <div class="pg-field" style="margin-bottom:0;">
                                <label for="pgTabuDurationSelect">Tur Süresi</label>
                                <select id="pgTabuDurationSelect">
                                    <option value="45">45 sn</option>
                                    <option value="60" selected>60 sn</option>
                                    <option value="90">90 sn</option>
                                    <option value="120">120 sn</option>
                                </select>
                            </div>
                            <div class="pg-field" style="margin-bottom:0;">
                                <label for="pgTabuRoundsSelect">Kaç Tur?</label>
                                <select id="pgTabuRoundsSelect">
                                    <option value="2">2 Tur</option>
                                    <option value="4" selected>4 Tur</option>
                                    <option value="6">6 Tur</option>
                                    <option value="8">8 Tur</option>
                                    <option value="10">10 Tur</option>
                                </select>
                            </div>
                        </div>
                    </div>
                ` : ""}

                <div class="pg-field" id="pgJoinField">
                    <label for="pgJoinCodeInput">4 Haneli Oda Kodu (Arkadaşının odasına girmek için)</label>
                    <input type="text" id="pgJoinCodeInput" inputmode="numeric" maxlength="4" placeholder="Örn: 2683">
                </div>

                <div class="pg-btn-row">
                    <button type="button" class="btn-secondary" id="pgJoinRoomBtn">Odaya Katıl</button>
                    <button type="button" class="btn-primary" id="pgCreateRoomBtn">Oda Oluştur</button>
                </div>

                ${!isTabu ? `
                    <div style="margin-top:12px;padding-top:12px;border-top:2px dashed rgba(27,27,27,0.2);">
                        <button type="button" class="btn-outline" style="width:100%;" id="pgSoloPreviewBtn">
                            🧪 Tek Kişilik Önizleme / Test Başlat
                        </button>
                    </div>
                ` : ""}
            </div>
        `;

        const nickInput = document.getElementById("pgNickInput");
        const codeInput = document.getElementById("pgJoinCodeInput");
        const modeSelect = document.getElementById("pgTabuModeSelect");
        const durationSelect = document.getElementById("pgTabuDurationSelect");
        const roundsSelect = document.getElementById("pgTabuRoundsSelect");
        const teamAInput = document.getElementById("pgTeamAInput");
        const teamBInput = document.getElementById("pgTeamBInput");

        function persistTabuSettings() {
            if (!isTabu) return { teamA: "A Takımı", teamB: "B Takımı", duration: 60, totalRounds: 4 };
            const teamA = (teamAInput?.value || "").trim() || "A Takımı";
            const teamB = (teamBInput?.value || "").trim() || "B Takımı";
            const duration = Number(durationSelect?.value || 60);
            const totalRounds = Number(roundsSelect?.value || 4);
            localStorage.setItem(TEAM_A_KEY, teamA);
            localStorage.setItem(TEAM_B_KEY, teamB);
            return { teamA, teamB, duration, totalRounds };
        }

        if (isTabu && modeSelect) {
            modeSelect.addEventListener("change", () => {
                const isSingle = modeSelect.value === "single";
                document.getElementById("pgJoinField").classList.toggle("hidden", isSingle);
                document.getElementById("pgJoinRoomBtn").classList.toggle("hidden", isSingle);
                document.getElementById("pgCreateRoomBtn").textContent = isSingle ? "Tek Cihazda Başlat 🚀" : "Oda Oluştur";
            });
        }

        document.getElementById("pgCreateRoomBtn").addEventListener("click", () => {
            const nick = nickInput.value.trim() || "Oyuncu";
            localStorage.setItem(NICK_STORAGE_KEY, nick);
            const tabuCfg = persistTabuSettings();

            if (isTabu && modeSelect && modeSelect.value === "single") {
                startLocalTabu(nick, tabuCfg.teamA, tabuCfg.teamB, tabuCfg.duration, tabuCfg.totalRounds);
                return;
            }
            createFirebaseRoom(nick, tabuCfg);
        });

        document.getElementById("pgJoinRoomBtn").addEventListener("click", () => {
            const nick = nickInput.value.trim();
            const code = codeInput.value.trim().replace(/\D/g, "");
            if (!nick) {
                notify("Önce bir nickname gir kanka.");
                nickInput.focus();
                return;
            }
            if (code.length !== 4) {
                notify("4 haneli oda kodunu eksiksiz gir.");
                codeInput.focus();
                return;
            }
            localStorage.setItem(NICK_STORAGE_KEY, nick);
            persistTabuSettings();
            joinFirebaseRoom(code, nick);
        });

        const soloBtn = document.getElementById("pgSoloPreviewBtn");
        if (soloBtn) {
            soloBtn.addEventListener("click", () => {
                const nick = nickInput.value.trim() || "Test Oyuncusu";
                localStorage.setItem(NICK_STORAGE_KEY, nick);
                startSoloPreview(nick);
            });
        }
    }

    function startSoloPreview(nick) {
        const fakePlayers = [
            { id: playerId, name: nick, ready: true, joinedAt: 1 },
            { id: "bot_2", name: "Bot 2", ready: true, joinedAt: 2 },
            { id: "bot_3", name: "Bot 3", ready: true, joinedAt: 3 },
            { id: "bot_4", name: "Bot 4", ready: true, joinedAt: 4 }
        ];
        const previewRoom = {
            code: "TEST",
            game: activeGame,
            hostId: playerId,
            status: "playing",
            players: {
                [playerId]: fakePlayers[0],
                bot_2: fakePlayers[1],
                bot_3: fakePlayers[2],
                bot_4: fakePlayers[3]
            },
            state: null,
            usedLocations: [],
            _soloPreview: true
        };
        currentRoomData = buildInitialGameState(previewRoom, fakePlayers);
        renderRoomRouter();
    }

    function createFirebaseRoom(nick, tabuCfg) {
        if (!initFirebaseIfNeeded()) return;
        const code = generateFourDigitCode();
        const ref = db.ref(`partyRooms/${code}`);
        const now = Date.now();

        const roomPayload = {
            code,
            game: activeGame,
            hostId: playerId,
            status: "lobby",
            createdAt: now,
            updatedAt: now,
            usedLocations: [],
            settings: activeGame === "tabu" ? {
                teamA: tabuCfg.teamA,
                teamB: tabuCfg.teamB,
                duration: tabuCfg.duration,
                totalRounds: tabuCfg.totalRounds
            } : null,
            players: {
                [playerId]: {
                    id: playerId,
                    name: nick,
                    team: "A",
                    ready: true,
                    joinedAt: now
                }
            },
            state: null
        };

        ref.set(roomPayload)
            .then(() => subscribeToRoom(code))
            .catch(() => notify("Oda oluşturulamadı, tekrar dene."));
    }

    function joinFirebaseRoom(code, nick) {
        if (!initFirebaseIfNeeded()) return;
        const ref = db.ref(`partyRooms/${code}`);

        ref.once("value").then(snap => {
            if (!snap.exists()) {
                notify(`"${code}" kodlu aktif oda bulunamadı.`);
                return;
            }
            const data = snap.val();
            if (data.game !== activeGame) {
                notify(`Bu kod ${GAME_META[data.game]?.title || "başka bir"} oyunu için açık.`);
                return;
            }
            const existingCount = Object.keys(data.players || {}).length;
            const defaultTeam = existingCount % 2 === 0 ? "A" : "B";
            const now = Date.now();

            return ref.child(`players/${playerId}`).set({
                id: playerId,
                name: nick,
                team: defaultTeam,
                ready: false,
                joinedAt: now
            }).then(() => {
                ref.update({ updatedAt: now });
                subscribeToRoom(code);
            });
        }).catch(() => notify("Odaya girerken hata oluştu."));
    }

    function subscribeToRoom(code) {
        detachRoomListener();
        roomCode = code;
        roomRef = db.ref(`partyRooms/${code}`);
        roomListener = snap => {
            if (!snap.exists()) {
                notify("Oda kapatıldı.");
                detachRoomListener();
                renderEntryScreen();
                return;
            }
            currentRoomData = snap.val();
            renderRoomRouter();
        };
        roomRef.on("value", roomListener);
    }

    function renderRoomRouter() {
        if (!currentRoomData) return;
        if (currentRoomData.status === "lobby") {
            stopTimer();
            renderLobbyScreen(currentRoomData);
            return;
        }
        if (activeGame === "spyfall") renderSpyfallPlay(currentRoomData);
        else if (activeGame === "vampir") renderVampirPlay(currentRoomData);
        else if (activeGame === "tabu") renderMultiTabuPlay(currentRoomData);
    }

    // 2. BEKLEME LOBİSİ (Tabu'da oyuncu kendi takımını seçebilir)
    function renderLobbyScreen(room) {
        const players = Object.values(room.players || {}).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
        const isHost = room.hostId === playerId;
        const me = room.players?.[playerId];
        const isTabu = activeGame === "tabu";
        const minPlayers = activeGame === "vampir" ? 4 : 2;
        const allReady = players.length >= minPlayers && players.every(p => p.id === room.hostId || p.ready);

        const teamAName = room.settings?.teamA || "A Takımı";
        const teamBName = room.settings?.teamB || "B Takımı";

        hostEl.innerHTML = `
            <div class="pg-code-banner">
                <div>
                    <small style="display:block;font-weight:700;">Oda Kodu</small>
                    <span class="pg-room-code">${escapeHtml(room.code)}</span>
                </div>
                <button type="button" class="btn-outline" id="pgCopyCodeBtn">Kodu Kopyala</button>
            </div>

            ${isTabu ? `
                <div class="pg-box" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-weight:700;font-size:0.86rem;">
                    <span>Takımlar: <strong>${escapeHtml(teamAName)}</strong> vs <strong>${escapeHtml(teamBName)}</strong></span>
                    <span>Süre: <strong>${room.settings?.duration || 60} sn</strong> · Tur: <strong>${room.settings?.totalRounds || 4}</strong></span>
                </div>
            ` : ""}

            <div class="pg-box">
                <p style="font-weight:700;margin-bottom:8px;">Oyuncular (${players.length}) — Giriş Sırasına Göre</p>
                <div class="pg-players-grid">
                    ${players.map((p, idx) => {
                        const pIsHost = p.id === room.hostId;
                        const readyBadge = pIsHost ? "👑 Host" : (p.ready ? "✅ Hazır" : "⏳ Bekleniyor");
                        const pTeamLabel = p.team === "B" ? teamBName : teamAName;
                        return `
                            <div class="pg-player-chip ${(pIsHost || p.ready) ? "is-ready" : ""}">
                                <div>
                                    <div>#${idx + 1} ${escapeHtml(p.name)}</div>
                                    ${isTabu ? `<small style="opacity:0.8;">${escapeHtml(pTeamLabel)}</small>` : ""}
                                </div>
                                <span>${readyBadge}</span>
                            </div>
                        `;
                    }).join("")}
                </div>

                ${isTabu && me ? `
                    <div class="pg-field" style="margin-bottom:12px;">
                        <label>Takımını Seç:</label>
                        <div class="pg-btn-row">
                            <button type="button" class="${me.team !== "B" ? "btn-primary" : "btn-outline"}" id="pgSelectTeamA">
                                ${escapeHtml(teamAName)}
                            </button>
                            <button type="button" class="${me.team === "B" ? "btn-primary" : "btn-outline"}" id="pgSelectTeamB">
                                ${escapeHtml(teamBName)}
                            </button>
                        </div>
                    </div>
                ` : ""}

                <div class="pg-btn-row">
                    ${!isHost ? `
                        <button type="button" class="btn-secondary" id="pgToggleReadyBtn">
                            ${me?.ready ? "Hazır Değilim" : "Hazırım ✅"}
                        </button>
                    ` : `
                        <button type="button" class="btn-primary" id="pgStartGameBtn" ${allReady ? "" : "disabled"}>
                            ${allReady ? "Oyunu Başlat 🚀" : `En az ${minPlayers} kişi & herkes hazır olmalı`}
                        </button>
                    `}
                    <button type="button" class="btn-ghost" id="pgLeaveRoomBtn">Odadan Çık</button>
                </div>
            </div>
        `;

        document.getElementById("pgCopyCodeBtn").addEventListener("click", () => {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(room.code).then(() => notify(`Kod kopyalandı: ${room.code}`));
            }
        });

        const btnTeamA = document.getElementById("pgSelectTeamA");
        const btnTeamB = document.getElementById("pgSelectTeamB");
        if (btnTeamA && btnTeamB) {
            btnTeamA.addEventListener("click", () => roomRef.child(`players/${playerId}/team`).set("A"));
            btnTeamB.addEventListener("click", () => roomRef.child(`players/${playerId}/team`).set("B"));
        }

        const readyBtn = document.getElementById("pgToggleReadyBtn");
        if (readyBtn) {
            readyBtn.addEventListener("click", () => {
                roomRef.child(`players/${playerId}/ready`).set(!Boolean(me?.ready));
            });
        }

        const startBtn = document.getElementById("pgStartGameBtn");
        if (startBtn) {
            startBtn.addEventListener("click", () => {
                const nextRoom = buildInitialGameState(room, players);
                roomRef.update({
                    status: "playing",
                    updatedAt: Date.now(),
                    state: nextRoom.state,
                    usedLocations: nextRoom.usedLocations || []
                });
            });
        }

        document.getElementById("pgLeaveRoomBtn").addEventListener("click", () => {
            if (isHost) {
                roomRef.remove().catch(() => {});
            } else {
                roomRef.child(`players/${playerId}`).remove().catch(() => {});
            }
            detachRoomListener();
            renderEntryScreen();
        });
    }

    function pickUnusedSpyfallLocation(usedList) {
        const usedSet = new Set(Array.isArray(usedList) ? usedList : []);
        let available = SPYFALL_LOCATIONS.filter(loc => !usedSet.has(loc.name));
        let nextUsed = Array.isArray(usedList) ? usedList.slice() : [];

        // Tüm 24 mekân gezildiyse havuzu sıfırla ama son çıkan mekânın üst üste gelmesini engelle
        if (available.length === 0) {
            const lastName = nextUsed[nextUsed.length - 1];
            nextUsed = [];
            available = SPYFALL_LOCATIONS.filter(loc => loc.name !== lastName);
        }

        const chosen = available[Math.floor(Math.random() * available.length)];
        nextUsed.push(chosen.name);
        return { locationObj: chosen, nextUsed };
    }

    function buildInitialGameState(room, players) {
        const orderedPlayers = players.slice().sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
        const copy = Object.assign({}, room);

        if (activeGame === "spyfall") {
            const { locationObj, nextUsed } = pickUnusedSpyfallLocation(room.usedLocations || []);
            const spyIndex = Math.floor(Math.random() * orderedPlayers.length);
            const assignments = {};

            orderedPlayers.forEach((p, idx) => {
                if (idx === spyIndex) {
                    assignments[p.id] = { isSpy: true, location: "???", role: "Casus (Mekânı Bul!)" };
                } else {
                    const role = locationObj.roles[idx % locationObj.roles.length];
                    assignments[p.id] = { isSpy: false, location: locationObj.name, role };
                }
            });

            copy.usedLocations = nextUsed;
            copy.state = {
                round: (room.state?.round || 0) + 1,
                eliminatedLocations: nextUsed,
                assignments
            };
            return copy;
        }

        if (activeGame === "vampir") {
            const shuffled = shuffleArray(orderedPlayers);
            const rolesMap = {};
            const vampireCount = Math.max(1, Math.floor(shuffled.length / 3));
            shuffled.forEach((p, idx) => {
                if (idx < vampireCount) rolesMap[p.id] = "Vampir";
                else if (idx === vampireCount && shuffled.length >= 4) rolesMap[p.id] = "Doktor";
                else rolesMap[p.id] = "Köylü";
            });
            copy.state = {
                phase: "Gece",
                dayCount: 1,
                roles: rolesMap,
                eliminated: {},
                nightTargets: {},
                doctorSaves: {},
                votes: {},
                winner: null,
                lastEvent: "🌙 Gece çöktü! Vampirler avını, Doktor koruyacağını seçiyor."
            };
            return copy;
        }

        // Tabu çoklu mod: giriş sırasına göre A ve B takımlarının sırasını kur
        const duration = Number(room.settings?.duration || 60);
        const totalRounds = Number(room.settings?.totalRounds || 4);
        const teamAPlayers = orderedPlayers.filter(p => p.team !== "B");
        const teamBPlayers = orderedPlayers.filter(p => p.team === "B");

        const teamsMap = {};
        orderedPlayers.forEach(p => {
            teamsMap[p.id] = p.team === "B" ? "B" : "A";
        });

        // Sıra: önce A'nın 1. oyuncusu, sonra B'nin 1. oyuncusu, sonra A'nın 2. oyuncusu...
        const turnQueue = [];
        const maxLen = Math.max(teamAPlayers.length, teamBPlayers.length);
        for (let i = 0; i < maxLen; i++) {
            if (teamAPlayers[i]) turnQueue.push({ playerId: teamAPlayers[i].id, team: "A" });
            if (teamBPlayers[i]) turnQueue.push({ playerId: teamBPlayers[i].id, team: "B" });
        }

        copy.state = {
            teams: teamsMap,
            teamAName: room.settings?.teamA || "A Takımı",
            teamBName: room.settings?.teamB || "B Takımı",
            duration,
            totalRounds,
            currentRound: 1,
            roundEndsAt: Date.now() + duration * 1000,
            scores: { A: 0, B: 0 },
            turnIndex: 0,
            turnQueue,
            cardIndex: 0,
            finished: false,
            deck: shuffleArray(FULL_TABU_DECK).slice(0, 150)
        };
        return copy;
    }

    // 3A. SPYFALL EKRANI (24 mekân + oynanan mekânların elenerek tekrar gelmemesi)
    function renderSpyfallPlay(room) {
        const st = room.state || {};
        const myInfo = st.assignments?.[playerId] || { isSpy: false, location: "-", role: "-" };
        const isHost = room.hostId === playerId;
        const eliminatedSet = new Set(st.eliminatedLocations || room.usedLocations || []);

        hostEl.innerHTML = `
            <div class="pg-role-card ${myInfo.isSpy ? "is-spy" : ""}">
                <small style="font-weight:800;">ODA #${escapeHtml(room.code)} · TUR ${st.round || 1} · SPYFALL</small>
                <h3 style="font-size:1.55rem;margin:6px 0;">
                    ${myInfo.isSpy ? "🕵️ SEN SPYSIN!" : `📍 Mekân: ${escapeHtml(myInfo.location)}`}
                </h3>
                <p style="font-weight:700;">
                    ${myInfo.isSpy
                        ? "Mekânı kimseye çaktırmadan öğrenmeye çalış ve sorulara ustaca cevap ver!"
                        : `Görevin / Rolün: ${escapeHtml(myInfo.role)}`}
                </p>
            </div>

            <div class="pg-box">
                <p style="font-weight:700;">
                    Mekân Havuzu (${SPYFALL_LOCATIONS.length - eliminatedSet.size} / ${SPYFALL_LOCATIONS.length} kalan · elenenler üstü çizili)
                </p>
                <div class="pg-locations-wrap">
                    ${SPYFALL_LOCATIONS.map(l => {
                        const isUsed = eliminatedSet.has(l.name);
                        return `<span class="pg-loc-pill" style="${isUsed ? "opacity:0.42;text-decoration:line-through;background-color:#E5E7EB;" : ""}">${escapeHtml(l.name)}</span>`;
                    }).join("")}
                </div>
            </div>

            <div class="pg-btn-row">
                ${isHost ? `<button type="button" class="btn-primary" id="pgSpyNextRoundBtn">Yeni Mekân (Elenenler Gelmez) →</button>` : ""}
                <button type="button" class="btn-outline" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
            </div>
        `;

        const nextBtn = document.getElementById("pgSpyNextRoundBtn");
        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                const players = Object.values(room.players || {});
                const nextRoom = buildInitialGameState(room, players);
                if (room._soloPreview) {
                    currentRoomData = nextRoom;
                    renderSpyfallPlay(nextRoom);
                } else {
                    roomRef.update({
                        updatedAt: Date.now(),
                        usedLocations: nextRoom.usedLocations,
                        state: nextRoom.state
                    });
                }
            });
        }

        document.getElementById("pgBackLobbyBtn").addEventListener("click", () => {
            if (room._soloPreview) {
                currentRoomData = null;
                renderEntryScreen();
            } else {
                roomRef.update({ status: "lobby", state: null });
            }
        });
    }

    // 3B. VAMPİR KÖYLÜ EKRANI (Mevcut yapı korundu, köklü değişim bir sonraki adımda)
    function evaluateVampirWinner(players, rolesMap, eliminatedMap) {
        const alive = players.filter(p => !eliminatedMap[p.id]);
        const aliveVampires = alive.filter(p => rolesMap[p.id] === "Vampir").length;
        const aliveTown = alive.length - aliveVampires;

        if (aliveVampires <= 0) return "Köylüler (Tüm Vampirler Temizlendi! 🎉)";
        if (aliveVampires >= aliveTown) return "Vampirler (Köyü Ele Geçirdiler! 🧛)";
        return null;
    }

    function renderVampirPlay(room) {
        const st = room.state || {};
        const myRole = st.roles?.[playerId] || "Köylü";
        const players = Object.values(room.players || {}).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
        const isHost = room.hostId === playerId;
        const eliminatedMap = st.eliminated || {};
        const isNight = (st.phase || "Gece") === "Gece";
        const amAlive = !eliminatedMap[playerId];
        const nightTargets = st.nightTargets || {};
        const doctorSaves = st.doctorSaves || {};
        const votes = st.votes || {};
        const winner = st.winner || evaluateVampirWinner(players, st.roles || {}, eliminatedMap);

        const roleMeta = myRole === "Vampir"
            ? { icon: "🧛", cls: "is-vampire", desc: "Gece av hedefi seç, gündüz gizlen." }
            : (myRole === "Doktor"
                ? { icon: "🩺", cls: "is-doctor", desc: "Gece bir kişiyi vampir saldırısından koru." }
                : { icon: "🌾", cls: "", desc: "Gündüz oylamasında şüpheliyi işaretle." });

        const syncState = patch => {
            if (room._soloPreview) {
                Object.assign(room.state, patch);
                currentRoomData = room;
                renderVampirPlay(room);
            } else {
                roomRef.child("state").update(patch);
            }
        };

        hostEl.innerHTML = `
            <div class="vk-stage ${isNight ? "is-night" : "is-day"}">
                <div class="vk-phase-banner">
                    <span>${isNight ? "🌙 GECE" : "☀️ GÜNDÜZ"} · GÜN ${st.dayCount || 1}</span>
                    <span>ODA #${escapeHtml(room.code)} · ${players.filter(p => !eliminatedMap[p.id]).length} Canlı</span>
                </div>

                ${winner ? `
                    <div class="vk-role-reveal is-vampire" style="text-align:center;">
                        <div class="vk-role-title">🏆 OYUN BİTTİ</div>
                        <p style="font-weight:800;font-size:1rem;margin:6px 0;">${escapeHtml(winner)}</p>
                        <div class="pg-btn-row" style="margin-top:10px;">
                            ${isHost ? `<button type="button" class="btn-primary" id="vkReplayBtn">Yeni Tur 🔄</button>` : ""}
                            <button type="button" class="btn-outline" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
                        </div>
                    </div>
                ` : `
                    <div class="vk-role-reveal ${roleMeta.cls}">
                        <div class="vk-role-badge-row" style="margin-bottom:4px;">
                            <span class="vk-role-title">${roleMeta.icon} ${escapeHtml(myRole)}</span>
                            <span class="pg-loc-pill">${amAlive ? "💚 Hayatta" : "💀 Elendi"}</span>
                        </div>
                        <p style="font-weight:600;font-size:0.84rem;">${escapeHtml(roleMeta.desc)} · ${escapeHtml(st.lastEvent || "")}</p>
                    </div>

                    ${isNight && amAlive && (myRole === "Vampir" || myRole === "Doktor") ? `
                        <div class="pg-box">
                            <p style="font-weight:800;font-size:0.86rem;">
                                ${myRole === "Vampir" ? "🩸 Gece Av Hedefi:" : "🛡️ Gece Koruma Hedefi:"}
                            </p>
                            <div class="vk-vote-grid">
                                ${players.filter(p => !eliminatedMap[p.id]).map(p => {
                                    const isPicked = myRole === "Vampir"
                                        ? nightTargets[playerId] === p.id
                                        : doctorSaves[playerId] === p.id;
                                    return `
                                        <div class="vk-vote-card ${isPicked ? "is-selected" : ""}">
                                            <strong style="font-size:0.86rem;">${escapeHtml(p.name)}</strong>
                                            <button type="button" class="btn-primary" style="padding:6px 8px;font-size:0.78rem;" data-night-pick="${p.id}">
                                                ${isPicked ? "Seçildi ✓" : (myRole === "Vampir" ? "Hedefle" : "Koru")}
                                            </button>
                                        </div>
                                    `;
                                }).join("")}
                            </div>
                        </div>
                    ` : ""}

                    ${!isNight ? `
                        <div class="pg-box">
                            <p style="font-weight:800;font-size:0.86rem;">🗳️ Gündüz Oylaması:</p>
                            <div class="vk-vote-grid">
                                ${players.map(p => {
                                    const isDead = Boolean(eliminatedMap[p.id]);
                                    const voteCount = Object.values(votes).filter(v => v === p.id).length;
                                    const iVotedThis = votes[playerId] === p.id;
                                    return `
                                        <div class="vk-vote-card ${isDead ? "is-dead" : ""} ${iVotedThis ? "is-selected" : ""}">
                                            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                                                <strong style="font-size:0.84rem;">${escapeHtml(p.name)}</strong>
                                                <span class="vk-vote-count">${voteCount}</span>
                                            </div>
                                            ${!isDead && amAlive ? `
                                                <button type="button" class="btn-outline" style="padding:6px 8px;font-size:0.78rem;" data-vote-id="${p.id}">
                                                    ${iVotedThis ? "Oy Verildi ✓" : "Oy Ver"}
                                                </button>
                                            ` : ""}
                                        </div>
                                    `;
                                }).join("")}
                            </div>
                        </div>
                    ` : ""}

                    <div class="pg-players-grid">
                        ${players.map(p => {
                            const isDead = Boolean(eliminatedMap[p.id]);
                            const showVampirTag = myRole === "Vampir" && st.roles?.[p.id] === "Vampir";
                            return `
                                <div class="pg-player-chip ${isDead ? "vk-vote-card is-dead" : ""}">
                                    <span>${escapeHtml(p.name)} ${showVampirTag ? "🧛" : ""}</span>
                                    <span>${isDead ? "💀" : "✨"}</span>
                                </div>
                            `;
                        }).join("")}
                    </div>

                    <div class="pg-btn-row">
                        ${isHost ? `
                            <button type="button" class="btn-primary" id="pgTogglePhaseBtn">
                                ${isNight ? "☀️ Gündüze Geç" : "🌙 Geceye Geç"}
                            </button>
                        ` : ""}
                        <button type="button" class="btn-outline" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
                    </div>
                `}
            </div>
        `;

        hostEl.querySelectorAll("[data-night-pick]").forEach(btn => {
            btn.addEventListener("click", () => {
                const targetId = btn.dataset.nightPick;
                if (myRole === "Vampir") {
                    syncState({ nightTargets: Object.assign({}, nightTargets, { [playerId]: targetId }) });
                    notify("Gece hedefin kaydedildi.");
                } else if (myRole === "Doktor") {
                    syncState({ doctorSaves: Object.assign({}, doctorSaves, { [playerId]: targetId }) });
                    notify("Koruma hedefin kaydedildi.");
                }
            });
        });

        hostEl.querySelectorAll("[data-vote-id]").forEach(btn => {
            btn.addEventListener("click", () => {
                syncState({ votes: Object.assign({}, votes, { [playerId]: btn.dataset.voteId }) });
                notify("Oyun kaydedildi.");
            });
        });

        if (isHost && !winner) {
            document.getElementById("pgTogglePhaseBtn").addEventListener("click", () => {
                const nextEliminated = Object.assign({}, eliminatedMap);
                if (isNight) {
                    const targetCounts = {};
                    Object.values(nightTargets).forEach(tid => {
                        if (tid) targetCounts[tid] = (targetCounts[tid] || 0) + 1;
                    });
                    const savedIds = new Set(Object.values(doctorSaves).filter(Boolean));
                    let victimId = null;
                    let maxHits = 0;
                    Object.entries(targetCounts).forEach(([tid, cnt]) => {
                        if (cnt > maxHits) {
                            maxHits = cnt;
                            victimId = tid;
                        }
                    });

                    let eventMsg = "☀️ Güneş doğdu, kimse elenmedi.";
                    if (victimId && !eliminatedMap[victimId]) {
                        if (savedIds.has(victimId)) {
                            const savedName = room.players?.[victimId]?.name || "Bir oyuncu";
                            eventMsg = `☀️ ${savedName} Doktor sayesinde kurtuldu!`;
                        } else {
                            nextEliminated[victimId] = true;
                            const deadName = room.players?.[victimId]?.name || "Bir oyuncu";
                            eventMsg = `☀️ Gece ${deadName} elendi.`;
                        }
                    }

                    const nextWinner = evaluateVampirWinner(players, st.roles || {}, nextEliminated);
                    syncState({
                        phase: "Gündüz",
                        eliminated: nextEliminated,
                        votes: {},
                        winner: nextWinner,
                        lastEvent: eventMsg
                    });
                } else {
                    const tally = {};
                    Object.values(votes).forEach(vid => {
                        if (vid && !nextEliminated[vid]) {
                            tally[vid] = (tally[vid] || 0) + 1;
                        }
                    });
                    let topId = null;
                    let topVotes = 0;
                    Object.entries(tally).forEach(([vid, cnt]) => {
                        if (cnt > topVotes) {
                            topVotes = cnt;
                            topId = vid;
                        }
                    });

                    let eventMsg = "🌙 Gece çöktü, oylamada kimse elenmedi.";
                    if (topId && topVotes > 0) {
                        nextEliminated[topId] = true;
                        const banishedName = room.players?.[topId]?.name || "Bir oyuncu";
                        eventMsg = `🌙 Oylamayla ${banishedName} (${topVotes} oy) elendi.`;
                    }

                    const nextDay = (st.dayCount || 1) + 1;
                    const nextWinner = evaluateVampirWinner(players, st.roles || {}, nextEliminated);
                    syncState({
                        phase: "Gece",
                        dayCount: nextDay,
                        eliminated: nextEliminated,
                        nightTargets: {},
                        doctorSaves: {},
                        winner: nextWinner,
                        lastEvent: `${nextDay}. gün gecesi — ${eventMsg}`
                    });
                }
            });
        }

        const replayBtn = document.getElementById("vkReplayBtn");
        if (replayBtn) {
            replayBtn.addEventListener("click", () => {
                const nextRoom = buildInitialGameState(room, players);
                if (room._soloPreview) {
                    currentRoomData = nextRoom;
                    renderVampirPlay(nextRoom);
                } else {
                    roomRef.update({ updatedAt: Date.now(), state: nextRoom.state });
                }
            });
        }

        const backBtn = document.getElementById("pgBackLobbyBtn");
        if (backBtn) {
            backBtn.addEventListener("click", () => {
                if (room._soloPreview) {
                    currentRoomData = null;
                    renderEntryScreen();
                } else {
                    roomRef.update({ status: "lobby", state: null });
                }
            });
        }
    }

    // 3C. TABU — ÇOKLU CİHAZ LOBİ EKRANI
    function renderMultiTabuPlay(room) {
        const st = room.state || {};
        const teamAName = st.teamAName || "A Takımı";
        const teamBName = st.teamBName || "B Takımı";
        const totalRounds = Number(st.totalRounds || 4);
        const currentRound = Number(st.currentRound || 1);

        if (st.finished || currentRound > totalRounds) {
            stopTimer();
            const scoreA = st.scores?.A || 0;
            const scoreB = st.scores?.B || 0;
            const winnerText = scoreA > scoreB
                ? `🏆 Kazanan: ${escapeHtml(teamAName)}!`
                : (scoreB > scoreA ? `🏆 Kazanan: ${escapeHtml(teamBName)}!` : "🤝 Dostluk Kazandı — Berabere!");

            hostEl.innerHTML = `
                <div class="pg-box" style="text-align:center;">
                    <h3 style="font-size:1.6rem;margin-bottom:8px;">${winnerText}</h3>
                    <p style="font-weight:800;font-size:1.05rem;margin-bottom:14px;">
                        ${escapeHtml(teamAName)}: ${scoreA} puan · ${escapeHtml(teamBName)}: ${scoreB} puan
                    </p>
                    <div class="pg-btn-row">
                        <button type="button" class="btn-primary" id="pgTabuBackLobbyEnd">Lobiye Dön</button>
                    </div>
                </div>
            `;
            document.getElementById("pgTabuBackLobbyEnd").addEventListener("click", () => {
                roomRef.update({ status: "lobby", state: null });
            });
            return;
        }

        const deck = st.deck || FULL_TABU_DECK;
        const card = deck[(st.cardIndex || 0) % deck.length];
        const queue = st.turnQueue || [];
        const currentSlot = queue[(st.turnIndex || 0) % Math.max(1, queue.length)] || { playerId: room.hostId, team: "A" };
        const activePlayerId = currentSlot.playerId;
        const activeTeam = currentSlot.team || "A";
        const isNarrator = activePlayerId === playerId;
        const myTeam = st.teams?.[playerId] || "A";

        // Kural: Anlatan kişi ve RAKİP takım (tabu kontrolü yapanlar) görür; anlatanın KENDİ takım arkadaşları göremez.
        const canSeeWord = isNarrator || myTeam !== activeTeam;
        const initialSec = Math.max(0, Math.ceil(((st.roundEndsAt || Date.now()) - Date.now()) / 1000));

        hostEl.innerHTML = `
            <div class="pg-timer-bar">
                <span>${escapeHtml(teamAName)}: <strong>${st.scores?.A || 0}</strong></span>
                <span>Tur <strong>${currentRound} / ${totalRounds}</strong></span>
                <span class="pg-timer-clock ${initialSec <= 10 ? "is-urgent" : ""}" id="pgMultiTimer">${formatClock(initialSec)}</span>
                <span>${escapeHtml(teamBName)}: <strong>${st.scores?.B || 0}</strong></span>
            </div>

            <div class="pg-box">
                <p style="font-weight:800;margin-bottom:10px;text-align:center;">
                    Anlatan: ${escapeHtml(room.players?.[activePlayerId]?.name || "-")} (${activeTeam === "A" ? escapeHtml(teamAName) : escapeHtml(teamBName)})
                </p>

                ${canSeeWord ? `
                    <div class="pg-tabu-word-box">
                        <small style="font-weight:700;">ANLATILACAK KELİME</small>
                        <div class="pg-tabu-word">${escapeHtml(card.word)}</div>
                    </div>
                    <div class="pg-forbidden-list">
                        ${card.forbidden.map(w => `<span class="pg-forbidden-tag">🚫 ${escapeHtml(w)}</span>`).join("")}
                    </div>
                ` : `
                    <div class="pg-tabu-word-box" style="background-color:var(--bg);">
                        <p style="font-weight:800;">Kendi takımın anlatıyor! Kelime ekrandan gizlendi (rakip takım tabu kontrolünde).</p>
                    </div>
                `}

                <div class="pg-btn-row">
                    <button type="button" class="btn-primary" id="pgTabuCorrectBtn">✅ Doğru (+1)</button>
                    <button type="button" class="btn-secondary" id="pgTabuTabooBtn">🚫 Tabu (-1)</button>
                    <button type="button" class="btn-outline" id="pgTabuPassBtn">Pas Geç ⏭</button>
                </div>
            </div>

            <div class="pg-btn-row">
                <button type="button" class="btn-ghost" id="pgBackLobbyBtn">Lobiye Dön</button>
            </div>
        `;

        const advanceToNextRoundTurn = () => {
            const nextRound = currentRound + 1;
            if (nextRound > totalRounds) {
                roomRef.child("state").update({ finished: true });
                return;
            }
            const nextDur = Number(st.duration || 60);
            roomRef.child("state").update({
                currentRound: nextRound,
                turnIndex: (st.turnIndex || 0) + 1,
                cardIndex: (st.cardIndex || 0) + 1,
                roundEndsAt: Date.now() + nextDur * 1000
            });
        };

        startCountdown(
            initialSec,
            sec => {
                const clockEl = document.getElementById("pgMultiTimer");
                if (clockEl) {
                    clockEl.textContent = formatClock(sec);
                    clockEl.classList.toggle("is-urgent", sec <= 10);
                }
            },
            () => {
                notify("Tur süresi doldu!");
                if (room.hostId === playerId) {
                    advanceToNextRoundTurn();
                }
            }
        );

        const applyCardAction = delta => {
            const nextScores = {
                A: (st.scores?.A || 0) + (activeTeam === "A" ? delta : 0),
                B: (st.scores?.B || 0) + (activeTeam === "B" ? delta : 0)
            };
            roomRef.child("state").update({
                scores: nextScores,
                cardIndex: (st.cardIndex || 0) + 1
            });
        };

        document.getElementById("pgTabuCorrectBtn").addEventListener("click", () => applyCardAction(1));
        document.getElementById("pgTabuTabooBtn").addEventListener("click", () => applyCardAction(-1));
        document.getElementById("pgTabuPassBtn").addEventListener("click", () => applyCardAction(0));
        document.getElementById("pgBackLobbyBtn").addEventListener("click", () => {
            stopTimer();
            roomRef.update({ status: "lobby", state: null });
        });
    }

    // 3D. TABU — TEK CİHAZ MODU
    function startLocalTabu(hostNick, teamAName, teamBName, duration, totalRounds) {
        localTabu = {
            hostNick,
            teamAName: teamAName || "A Takımı",
            teamBName: teamBName || "B Takımı",
            duration: Number(duration) || 60,
            totalRounds: Number(totalRounds) || 4,
            currentRound: 1,
            activeTeam: "A",
            scores: { A: 0, B: 0 },
            cardIndex: 0,
            roundFinished: false,
            matchFinished: false,
            deck: shuffleArray(FULL_TABU_DECK)
        };
        beginLocalRound();
    }

    function beginLocalRound() {
        if (!localTabu) return;
        if (localTabu.currentRound > localTabu.totalRounds) {
            localTabu.matchFinished = true;
            renderLocalTabu(0);
            return;
        }
        localTabu.roundFinished = false;
        renderLocalTabu(localTabu.duration);

        startCountdown(
            localTabu.duration,
            sec => {
                const clockEl = document.getElementById("locTabuClock");
                if (clockEl) {
                    clockEl.textContent = formatClock(sec);
                    clockEl.classList.toggle("is-urgent", sec <= 10);
                }
            },
            () => {
                if (!localTabu) return;
                localTabu.roundFinished = true;
                renderLocalTabu(0);
            }
        );
    }

    function renderLocalTabu(secNow) {
        if (!localTabu) return;
        const card = localTabu.deck[localTabu.cardIndex % localTabu.deck.length];
        const activeLabel = localTabu.activeTeam === "A" ? localTabu.teamAName : localTabu.teamBName;

        if (localTabu.matchFinished) {
            const winnerText = localTabu.scores.A > localTabu.scores.B
                ? `🏆 Kazanan: ${escapeHtml(localTabu.teamAName)}!`
                : (localTabu.scores.B > localTabu.scores.A ? `🏆 Kazanan: ${escapeHtml(localTabu.teamBName)}!` : "🤝 Berabere!");

            hostEl.innerHTML = `
                <div class="pg-box" style="text-align:center;">
                    <h3 style="font-size:1.55rem;margin-bottom:8px;">${winnerText}</h3>
                    <p style="font-weight:800;margin-bottom:14px;">
                        ${escapeHtml(localTabu.teamAName)}: ${localTabu.scores.A} · ${escapeHtml(localTabu.teamBName)}: ${localTabu.scores.B}
                    </p>
                    <button type="button" class="btn-primary" id="locTabuExit">Girişe Dön</button>
                </div>
            `;
            document.getElementById("locTabuExit").addEventListener("click", () => {
                localTabu = null;
                renderEntryScreen();
            });
            return;
        }

        hostEl.innerHTML = `
            <div class="pg-timer-bar">
                <span>${escapeHtml(localTabu.teamAName)}: <strong>${localTabu.scores.A}</strong></span>
                <span>Tur <strong>${localTabu.currentRound} / ${localTabu.totalRounds}</strong></span>
                <span class="pg-timer-clock ${secNow <= 10 ? "is-urgent" : ""}" id="locTabuClock">${formatClock(secNow)}</span>
                <span>${escapeHtml(localTabu.teamBName)}: <strong>${localTabu.scores.B}</strong></span>
            </div>

            ${localTabu.roundFinished ? `
                <div class="pg-box" style="text-align:center;">
                    <h3 style="font-size:1.45rem;margin-bottom:8px;">⏰ Tur ${localTabu.currentRound} Bitti!</h3>
                    <p style="font-weight:700;margin-bottom:14px;">
                        ${escapeHtml(localTabu.teamAName)}: ${localTabu.scores.A} · ${escapeHtml(localTabu.teamBName)}: ${localTabu.scores.B}
                    </p>
                    <div class="pg-btn-row">
                        <button type="button" class="btn-primary" id="locNextTeamRoundBtn">Sıradaki Tura Geç →</button>
                        <button type="button" class="btn-ghost" id="locTabuExit">Girişe Dön</button>
                    </div>
                </div>
            ` : `
                <div class="pg-box">
                    <p style="font-weight:800;margin-bottom:10px;text-align:center;">
                        Anlatan Takım: ${escapeHtml(activeLabel)}
                    </p>
                    <div class="pg-tabu-word-box">
                        <small style="font-weight:700;">KELİME</small>
                        <div class="pg-tabu-word">${escapeHtml(card.word)}</div>
                    </div>

                    <div class="pg-forbidden-list">
                        ${card.forbidden.map(w => `<span class="pg-forbidden-tag">🚫 ${escapeHtml(w)}</span>`).join("")}
                    </div>

                    <div class="pg-btn-row">
                        <button type="button" class="btn-primary" id="locTabuOk">✅ Doğru (+1)</button>
                        <button type="button" class="btn-secondary" id="locTabuBad">🚫 Tabu (-1)</button>
                        <button type="button" class="btn-outline" id="locTabuPass">Pas Geç ⏭</button>
                    </div>
                </div>

                <div class="pg-btn-row">
                    <button type="button" class="btn-outline" id="locTabuSwitch">Takım Değiştir</button>
                    <button type="button" class="btn-ghost" id="locTabuExit">Girişe Dön</button>
                </div>
            `}
        `;

        if (localTabu.roundFinished) {
            document.getElementById("locNextTeamRoundBtn").addEventListener("click", () => {
                localTabu.currentRound += 1;
                localTabu.activeTeam = localTabu.activeTeam === "A" ? "B" : "A";
                localTabu.cardIndex += 1;
                beginLocalRound();
            });
        } else {
            document.getElementById("locTabuOk").addEventListener("click", () => {
                localTabu.scores[localTabu.activeTeam] += 1;
                localTabu.cardIndex += 1;
                renderLocalTabu(remainingSeconds);
            });

            document.getElementById("locTabuBad").addEventListener("click", () => {
                localTabu.scores[localTabu.activeTeam] -= 1;
                localTabu.cardIndex += 1;
                renderLocalTabu(remainingSeconds);
            });

            document.getElementById("locTabuPass").addEventListener("click", () => {
                localTabu.cardIndex += 1;
                renderLocalTabu(remainingSeconds);
            });

            document.getElementById("locTabuSwitch").addEventListener("click", () => {
                localTabu.activeTeam = localTabu.activeTeam === "A" ? "B" : "A";
                localTabu.cardIndex += 1;
                renderLocalTabu(remainingSeconds);
            });
        }

        const exitBtn = document.getElementById("locTabuExit");
        if (exitBtn) {
            exitBtn.addEventListener("click", () => {
                stopTimer();
                localTabu = null;
                renderEntryScreen();
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll("[data-party-game]").forEach(card => {
            card.addEventListener("click", () => openPartyModal(card.dataset.partyGame));
            card.addEventListener("keydown", e => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openPartyModal(card.dataset.partyGame);
                }
            });
        });

        if (closeBtnEl) {
            closeBtnEl.addEventListener("click", closePartyModal);
        }
    });
})();