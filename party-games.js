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
    const PID_STORAGE_KEY = "ns_party_pid";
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

    // Her kelimenin kendi gerçek ve mantıklı 5 yasaklı kelimesi vardır.
    const REAL_TABU_CARDS = [
        { word: "KAHRAMAN", forbidden: ["SÜPER", "GÜÇ", "KURTARMAK", "CESUR", "PELERİN"] },
        { word: "ELMA", forbidden: ["MEYVE", "KIRMIZI", "AĞAÇ", "AMASYA", "KURT"] },
        { word: "YAZILIM", forbidden: ["KOD", "PROGRAM", "BİLGİSAYAR", "HATA", "UYGULAMA"] },
        { word: "VİZE HAFTASI", forbidden: ["SINAV", "UYKUSUZLUK", "KAHVE", "DERS", "NOT"] },
        { word: "MİSAFİRLİK", forbidden: ["EV", "TERLİK", "KOLONYA", "ÇAY", "GİTMEK"] },
        { word: "DERBİ", forbidden: ["MAÇ", "STADYUM", "TARAFTAR", "GOL", "HAKEM"] },
        { word: "KAMPÜS", forbidden: ["ÜNİVERSİTE", "ÖĞRENCİ", "FAKÜLTE", "KANTİN", "DERS"] },
        { word: "ALACAKARANLIK", forbidden: ["GÜNEŞ", "AKŞAM", "KARANLIK", "GÖKYÜZÜ", "BATMAK"] },
        { word: "SİGORTA", forbidden: ["POLİÇE", "KAZA", "HASAR", "TAZMİNAT", "PRİM"] },
        { word: "KYK YURDU", forbidden: ["ODA", "RANZA", "YEMEKHANE", "ETÜT", "PARMAK İZİ"] },
        { word: "PENALTI", forbidden: ["KALECİ", "VURUŞ", "TOP", "KALE", "BEYAZ NOKTA"] },
        { word: "ŞARJ ALETİ", forbidden: ["KABLO", "PRİZ", "BATARYA", "TELEFON", "DOLMAK"] },
        { word: "KREDİ KARTI", forbidden: ["BANKA", "TAKSİT", "LİMİT", "BORÇ", "TEMASSIZ"] },
        { word: "KARAOKE", forbidden: ["ŞARKI", "MİKROFON", "SÖYLEMEK", "EKRAN", "SES"] },
        { word: "ASANSÖR", forbidden: ["KAT", "BİNMEK", "İNMEK", "ÇIKMAK", "DÜĞME"] },
        { word: "BUZDOLABI", forbidden: ["SOĞUK", "MUTFAK", "YEMEK", "DERİN DONDURUCU", "KAPAK"] },
        { word: "GÖZLÜK", forbidden: ["GÖZ", "CAM", "ÇERÇEVE", "GÖRMEK", "NUMARA"] },
        { word: "ŞEMSİYE", forbidden: ["YAĞMUR", "ISLANMAK", "AÇMAK", "HAVA", "RÜZGAR"] },
        { word: "ÇAYDANLIK", forbidden: ["DEMLİK", "SU", "KAYNAMAK", "OCAK", "BARDAK"] },
        { word: "KÜTÜPHANE", forbidden: ["KİTAP", "SESSİZ", "OKUMAK", "DERS", "ÖDÜNÇ"] },
        { word: "AMBULANS", forbidden: ["HASTA", "SİREN", "HASTANE", "ACİL", "112"] },
        { word: "PASAPORT", forbidden: ["YURT DIŞI", "VİZE", "UÇAK", "KİMLİK", "SINIR"] },
        { word: "DİŞ FIRÇASI", forbidden: ["MACUN", "AĞIZ", "SABAH", "TEMİZ", "ÇÜRÜK"] },
        { word: "PİZZA", forbidden: ["İTALYAN", "HAMUR", "PEYNİR", "DİLİM", "SUCUK"] },
        { word: "PUSULA", forbidden: ["YÖN", "KUZEY", "GÜNEY", "HARİTA", "KAYBOLMAK"] },
        { word: "TİYATRO", forbidden: ["SAHNE", "OYUNCU", "PERDE", "ALKIŞ", "SİNEMA"] },
        { word: "MÜZE", forbidden: ["TARİH", "ESER", "GEZMEK", "TABLO", "BİLET"] },
        { word: "KUMBARA", forbidden: ["PARA", "BİRİKTİRMEK", "BOZUK", "KIRMAK", "ÇOCUK"] },
        { word: "YASTIK", forbidden: ["UYUMAK", "YATAK", "BAŞ", "YORGAN", "KILIF"] },
        { word: "TERAZİ", forbidden: ["TARTI", "KİLO", "AĞIRLIK", "BURÇ", "DENGE"] },
        { word: "MİKROSKOP", forbidden: ["KÜÇÜK", "BÜYÜTMEK", "LABORATUVAR", "HÜCRE", "BAKMAK"] },
        { word: "ASTRONOT", forbidden: ["UZAY", "AY", "ROKET", "KIYAFET", "YERÇEKİMİ"] },
        { word: "AVUKAT", forbidden: ["MAHKEME", "SAVUNMA", "HAKİM", "DAVA", "CÜBBE"] },
        { word: "KORSAN", forbidden: ["GEMİ", "HAZİNE", "GÖZ BANDI", "DENİZ", "PAPAĞAN"] },
        { word: "HAYALET", forbidden: ["KORKU", "BEYAZ", "RUH", "GÖRÜNMEZ", "PERİLİ"] },
        { word: "VOLKAN", forbidden: ["YANARDAĞ", "LAV", "PATLAMAK", "KÜL", "MAGMA"] },
        { word: "KAKTÜS", forbidden: ["ÇÖL", "DİKEN", "SU", "BİTKİ", "SAKSI"] },
        { word: "PENGUEN", forbidden: ["KUTUP", "KUŞ", "UÇAMAMAK", "BUZ", "SİYAH BEYAZ"] },
        { word: "BUKALEMUN", forbidden: ["RENK", "DEĞİŞTİRMEK", "KERTENKELE", "GİZLENMEK", "HAYVAN"] },
        { word: "PİRAMİT", forbidden: ["MISIR", "FİRAVUN", "ÜÇGEN", "TARİH", "MEZAR"] },
        { word: "KARANTİNA", forbidden: ["EV", "HASTALIK", "İZOLASYON", "MASKE", "YASAK"] },
        { word: "SPONSOR", forbidden: ["DESTEK", "PARA", "REKLAM", "MARKA", "ETKİNLİK"] },
        { word: "ENFLASYON", forbidden: ["ZAM", "FİYAT", "PARA", "EKONOMİ", "PAHALI"] },
        { word: "MÜLAKAT", forbidden: ["İŞ", "SORU", "GÖRÜŞME", "HEYECAN", "CV"] },
        { word: "STAJYER", forbidden: ["ÖĞRENCİ", "İŞ", "DENEYİM", "OFİS", "YENİ"] },
        { word: "METROBÜS", forbidden: ["İSTANBUL", "KALABALIK", "DURAK", "TRAFİK", "KÖPRÜ"] },
        { word: "KÖPRÜ", forbidden: ["BOĞAZ", "GEÇMEK", "DENİZ", "ARABA", "YAKA"] },
        { word: "ÇİĞ KÖFTE", forbidden: ["LAVAŞ", "MARUL", "ACI", "NAR EKŞİSİ", "AYRAN"] },
        { word: "KAHVALTI", forbidden: ["SABAH", "PEYNİR", "ZEYTİN", "YUMURTA", "ÇAY"] },
        { word: "MENEMEN", forbidden: ["YUMURTA", "DOMATES", "BİBER", "SOĞAN", "TAVA"] },
        { word: "BAKLAVA", forbidden: ["TATLI", "ANTEP", "FISTIK", "ŞERBET", "YUFKA"] },
        { word: "TÜRK KAHVESİ", forbidden: ["FİNCAN", "FAL", "TELVE", "KÖPÜK", "SU"] },
        { word: "NAZAR BONCUĞU", forbidden: ["MAVİ", "GÖZ", "İNANÇ", "KORUMAK", "TAKMAK"] },
        { word: "DÜĞÜN", forbidden: ["GELİN", "DAMAT", "HALAY", "ALTIN", "SALON"] },
        { word: "ASKERLİK", forbidden: ["VATAN", "ŞAFAK", "KIŞLA", "NÖBET", "KAMUFLAJ"] },
        { word: "EHLİYET", forbidden: ["ARABA", "SÜRÜCÜ", "SINAV", "TRAFİK", "BELGE"] },
        { word: "OTOPARK", forbidden: ["ARABA", "PARK ETMEK", "ÜCRET", "YER", "AVM"] },
        { word: "NAVİGASYON", forbidden: ["YOL", "HARİTA", "TARİF", "KONUM", "SAĞA DÖN"] },
        { word: "KULAKLIK", forbidden: ["MÜZİK", "SES", "KABLOSUZ", "TAKMAK", "TELEFON"] },
        { word: "KLAVYE", forbidden: ["TUŞ", "YAZMAK", "BİLGİSAYAR", "HARF", "FARE"] },
        { word: "Wİ-Fİ", forbidden: ["İNTERNET", "MODEM", "ŞİFRE", "KABLOSUZ", "BAĞLANMAK"] },
        { word: "SELFIE", forbidden: ["ÖZÇEKİM", "FOTOĞRAF", "KAMERA", "TELEFON", "POZ"] },
        { word: "FENOMEN", forbidden: ["SOSYAL MEDYA", "TAKİPÇİ", "ÜNLÜ", "VİDEO", "İNTERNET"] },
        { word: "PODCAST", forbidden: ["DİNLEMEK", "YAYIN", "SES", "KONUŞMA", "RADYO"] },
        { word: "SPOILER", forbidden: ["FİLM", "DİZİ", "SON", "SÖYLEMEK", "HEYECAN"] },
        { word: "FRAGMAN", forbidden: ["FİLM", "TANITIM", "KISA", "SİNEMA", "İZLEMEK"] },
        { word: "DUBLAJ", forbidden: ["SESLENDİRME", "FİLM", "YABANCI", "TÜRKÇE", "KONUŞMAK"] },
        { word: "ALATURKA", forbidden: ["TUVALET", "ESKİ", "MÜZİK", "TARZ", "GELENEKSEL"] },
        { word: "NOSTALJİ", forbidden: ["ESKİ", "GEÇMİŞ", "ÖZLEM", "HATIRA", "ÇOCUKLUK"] },
        { word: "DEJAVU", forbidden: ["AN", "YAŞAMAK", "TEKRAR", "HİS", "HATIRLAMAK"] },
        { word: "İRONİ", forbidden: ["TERS", "ALAY", "SÖYLEMEK", "MİZAH", "ANLAM"] },
        { word: "EMPATİ", forbidden: ["YERİNE KOYMAK", "ANLAMAK", "DUYGU", "HİSSETMEK", "BAŞKASI"] },
        { word: "KİBİR", forbidden: ["BÜYÜKLENMEK", "EGO", "GURUR", "ÜSTÜN", "TEVAZU"] },
        { word: "İNAT", forbidden: ["ISRAR", "KEÇİ", "VAZGEÇMEMEK", "DEDİĞİM DEDİK", "FİKİR"] },
        { word: "PANİK ATAK", forbidden: ["KORKU", "HEYECAN", "NEFES", "KALP", "KRİZ"] },
        { word: "UĞUR BÖCEĞİ", forbidden: ["KIRMIZI", "SİYAH", "NOKTA", "UÇMAK", "ŞANS"] },
        { word: "KARINCA", forbidden: ["ÇALIŞKAN", "BÖCEK", "KÜÇÜK", "YUVA", "AĞUSTOS"] },
        { word: "YARASA", forbidden: ["GECE", "MAĞARA", "UÇMAK", "KÖR", "VAMPİR"] },
        { word: "AHTAPOT", forbidden: ["DENİZ", "SEKİZ", "KOL", "MÜREKKEP", "YUMUŞAKÇA"] },
        { word: "ZÜRAFA", forbidden: ["BOYUN", "UZUN", "HAYVAN", "AFRİKA", "BENEKLİ"] },
        { word: "KİRPİ", forbidden: ["DİKEN", "OK", "HAYVAN", "YUVARLANMAK", "KÜÇÜK"] },
        { word: "BAMBU", forbidden: ["AĞAÇ", "PANDA", "ORMAN", "ÇUBUK", "ASYA"] },
        { word: "SAHRA ÇÖLÜ", forbidden: ["KUM", "SICAK", "AFRİKA", "SUSUZ", "DEVE"] },
        { word: "EVEREST", forbidden: ["DAĞ", "ZİRVE", "YÜKSEK", "TIRMANMAK", "KAR"] },
        { word: "OKYANUS", forbidden: ["DENİZ", "BÜYÜK", "SU", "BALİNA", "GEMİ"] },
        { word: "ŞELALE", forbidden: ["SU", "YÜKSEK", "AKMAK", "DOĞA", "DÖKÜLMEK"] },
        { word: "MAĞARA", forbidden: ["KARANLIK", "KAYA", "YARASA", "İÇERİ", "TARİH ÖNCESİ"] },
        { word: "DEPREM", forbidden: ["SALLANMAK", "FAY", "YIKILMAK", "AFET", "ARTÇI"] },
        { word: "GÖKKUŞAĞI", forbidden: ["YAĞMUR", "GÜNEŞ", "RENK", "YEDİ", "GÖKYÜZÜ"] },
        { word: "TUTULMA", forbidden: ["GÜNEŞ", "AY", "KARANLIK", "DÜNYA", "GÖLGE"] },
        { word: "METEOR", forbidden: ["UZAY", "TAŞ", "DÜŞMEK", "YILDIZ", "DÜNYA"] },
        { word: "TELESKOP", forbidden: ["UZAY", "YILDIZ", "BAKMAK", "GEZEGEN", "YAKINLAŞTIRMAK"] },
        { word: "ÇAPA", forbidden: ["GEMİ", "DENİZ", "DURMAK", "DEMİR", "ATMAK"] },
        { word: "DENİZ FENERİ", forbidden: ["IŞIK", "GEMİ", "KIYI", "GECE", "KULE"] },
        { word: "PARAŞÜT", forbidden: ["UÇAK", "ATLAMAK", "HAVA", "AÇILMAK", "GÖKYÜZÜ"] },
        { word: "TELEFERİK", forbidden: ["DAĞ", "KABİN", "HALAT", "YUKARI", "MANZARA"] },
        { word: "TRAMVAY", forbidden: ["RAY", "TREN", "ŞEHİR", "DURAK", "ELEKTRİK"] },
        { word: "BİSİKLET", forbidden: ["PEDAL", "İKİ TEKER", "SÜRMEK", "GİDON", "ZİNCİR"] },
        { word: "KAYKAY", forbidden: ["TEKERLEK", "TAHTA", "DENGE", "SÜRMEK", "PARK"] },
        { word: "BAVUL", forbidden: ["TATİL", "EŞYA", "YOLCULUK", "VALİZ", "UÇAK"] },
        { word: "ÇADIR", forbidden: ["KAMP", "UYUMAK", "DOĞA", "KURMAK", "TULUM"] },
        { word: "FENER", forbidden: ["IŞIK", "KARANLIK", "PİL", "AYDINLATMAK", "GECE"] },
        { word: "TERMOMETRE", forbidden: ["SICAKLIK", "ATEŞ", "DERECE", "ÖLÇMEK", "HASTA"] },
        { word: "STETESKOP", forbidden: ["DOKTOR", "KALP", "DİNLEMEK", "BOYUN", "MUAYENE"] },
        { word: "RÖNTGEN", forbidden: ["KEMİK", "KIRIK", "FİLM", "HASTANE", "IŞIN"] },
        { word: "ALÇI", forbidden: ["KIRIK", "KOL", "BACAK", "BEYAZ", "İMZA"] },
        { word: "AŞI", forbidden: ["İĞNE", "HASTALIK", "KORUMAK", "DOKTOR", "HEMŞİRE"] },
        { word: "REÇETE", forbidden: ["DOKTOR", "İLAÇ", "ECZANE", "YAZMAK", "HASTA"] },
        { word: "KRAMP", forbidden: ["KAS", "AĞRI", "BACAK", "YÜZMEK", "KASILMAK"] },
        { word: "HİPNOZ", forbidden: ["UYKU", "SAAT", "BİLİNÇALTI", "TELKİN", "SALLAMAK"] },
        { word: "KABUS", forbidden: ["RÜYA", "KORKU", "GECE", "UYANMAK", "TERLEMEK"] },
        { word: "HORLAMAK", forbidden: ["UYUMAK", "SES", "GECE", "BURUN", "RAHATSIZ"] },
        { word: "NİNNİ", forbidden: ["BEBEK", "UYUMAK", "ŞARKI", "ANNE", "BEŞİK"] },
        { word: "EMZİK", forbidden: ["BEBEK", "AĞIZ", "AĞLAMAK", "BİBERON", "PLASTİK"] },
        { word: "BEŞİK", forbidden: ["BEBEK", "SALLAMAK", "UYUMAK", "YATAK", "ÇOCUK"] },
        { word: "OYUNCAK", forbidden: ["ÇOCUK", "OYNAMAK", "BEBEK", "ARABA", "HEDİYE"] },
        { word: "UÇURTMA", forbidden: ["RÜZGAR", "İP", "GÖKYÜZÜ", "KUYRUK", "UÇURMAK"] },
        { word: "SALINCAK", forbidden: ["PARK", "SALLANMAK", "ÇOCUK", "ZİNCİR", "KAYDIRAK"] },
        { word: "TRAMPOLİN", forbidden: ["ZIPLAMAK", "YAY", "HAVADA", "SPOR", "EĞLENCE"] },
        { word: "BİLMECE", forbidden: ["SORU", "CEVAP", "BULMAK", "DÜŞÜNMEK", "TEKERLEME"] },
        { word: "BULMACA", forbidden: ["GAZETE", "KARE", "KELİME", "ÇÖZMEK", "KALEM"] },
        { word: "SATRANÇ", forbidden: ["ŞAH", "MAT", "VEZİR", "PİYON", "TAHTA"] },
        { word: "TAVLA", forbidden: ["ZAR", "PUL", "KAPI", "MARS", "OYUN"] },
        { word: "DOMİNO", forbidden: ["TAŞ", "NOKTA", "DİZMEK", "YIKILMAK", "OYUN"] },
        { word: "İSKAMBİL", forbidden: ["KAĞIT", "KUPA", "MAÇA", "KARO", "SİNEK"] },
        { word: "PİYANGO", forbidden: ["BİLET", "İMRAMİYE", "YILBAŞI", "ŞANS", "ÇEKİLİŞ"] },
        { word: "KUMANDA", forbidden: ["TELEVİZYON", "KANAL", "TUŞ", "PİL", "DEĞİŞTİRMEK"] },
        { word: "ANTEN", forbidden: ["SİNYAL", "ÇATI", "TELEVİZYON", "ÇANAK", "RADYO"] },
        { word: "HOPARLÖR", forbidden: ["SES", "MÜZİK", "YÜKSEK", "DİNLEMEK", "BAS"] },
        { word: "MİKROFON", forbidden: ["SES", "KONUŞMAK", "ŞARKI", "SAHNE", "KAYIT"] },
        { word: "PROJEKSİYON", forbidden: ["PERDE", "SUNUM", "YANSITMAK", "IŞIK", "SINIF"] },
        { word: "TEBEŞİR", forbidden: ["TAHTA", "YAZMAK", "BEYAZ", "OKUL", "TOZ"] },
        { word: "SİLGİ", forbidden: ["KALEM", "YANLIŞ", "TEMİZLEMEK", "DEFTER", "KAUÇUK"] },
        { word: "PERGEL", forbidden: ["DAİRE", "ÇİZMEK", "MATEMATİK", "UÇ", "GEOMETRİ"] },
        { word: "CETVEL", forbidden: ["ÖLÇMEK", "ÇİZGİ", "SANTİMETRE", "DÜZ", "MATEMATİK"] },
        { word: "ZIMBA", forbidden: ["KAĞIT", "TEL", "BİRLEŞTİRMEK", "OFİS", "BASMAK"] },
        { word: "ATAŞ", forbidden: ["KAĞIT", "TUTTURMAK", "METAL", "OFİS", "DOSYA"] },
        { word: "MÜREKKEP", forbidden: ["KALEM", "YAZI", "SİYAH", "MAVİ", "DOLMA"] },
        { word: "ZARF", forbidden: ["MEKTUP", "POSTA", "PUL", "KAĞIT", "KAPATMAK"] },
        { word: "TAKVİM", forbidden: ["GÜN", "AY", "YIL", "TARİH", "YAPRAK"] },
        { word: "AJANDA", forbidden: ["NOT", "PLAN", "TARİH", "DEFTER", "RANDEVU"] },
        { word: "KUM SAATİ", forbidden: ["ZAMAN", "AKMAK", "CAM", "TERS", "SÜRE"] },
        { word: "GÜNEŞ SAATİ", forbidden: ["GÖLGE", "ZAMAN", "IŞIK", "ESKİ", "TAŞ"] },
        { word: "ŞÖMİNE", forbidden: ["ATEŞ", "ODUN", "KIŞ", "ISINMAK", "BACA"] },
        { word: "KALORİFER", forbidden: ["PETEK", "ISINMAK", "DOĞALGAZ", "KIŞ", "SICAK"] },
        { word: "KLİMA", forbidden: ["SOĞUK", "SICAK", "YAZ", "HAVA", "KUMANDA"] },
        { word: "VANTİLATÖR", forbidden: ["RÜZGAR", "PERVANE", "YAZ", "SERİN", "DÖNMEK"] },
        { word: "SÜPÜRGE", forbidden: ["TEMİZLİK", "TOZ", "ELEKTRİKLİ", "HALI", "ÇEKMEK"] },
        { word: "ÜTÜ", forbidden: ["KIRIŞIK", "KIYAFET", "BUHAR", "SICAK", "GÖMLEK"] },
        { word: "MANDAL", forbidden: ["ÇAMAŞIR", "ASMAK", "İP", "SIKIŞTIRMAK", "BALKON"] },
        { word: "ASKI", forbidden: ["DOLAP", "KIYAFET", "CEKET", "GÖMLEK", "ASMAK"] },
        { word: "FERMUAR", forbidden: ["MONT", "PANTOLON", "AÇMAK", "KAPATMAK", "DİŞ"] },
        { word: "DÜĞME", forbidden: ["GÖMLEK", "İLİK", "DİKMEK", "KAPATMAK", "KOPMAK"] },
        { word: "KRAVAT", forbidden: ["TAKIM ELBİSE", "BOYUN", "BAĞLAMAK", "GÖMLEK", "RESMİ"] },
        { word: "PAPYON", forbidden: ["BOYUN", "KELEBEK", "SMOKİN", "TAKIM", "DÜĞÜN"] },
        { word: "KEMER", forbidden: ["PANTOLON", "BEL", "TOKA", "DERİ", "SIKMAK"] },
        { word: "ELDİVEN", forbidden: ["EL", "KIŞ", "SOĞUK", "PARMAK", "TAKMAK"] },
        { word: "ATKI", forbidden: ["BOYUN", "KIŞ", "SOĞUK", "ÖRMEK", "BERE"] },
        { word: "TERLİK", forbidden: ["EV", "AYAK", "YAZ", "PARMAK ARASI", "GİYMEK"] },
        { word: "ÇİZME", forbidden: ["YAĞMUR", "KAR", "AYAKKABI", "UZUN", "KIŞ"] },
        { word: "TOPUKLU", forbidden: ["AYAKKABI", "KADIN", "UZUN", "YÜRÜMEK", "İNCE"] },
        { word: "PERUK", forbidden: ["SAÇ", "KEL", "TAKMAK", "SAHTE", "BAŞ"] },
        { word: "BIYIK", forbidden: ["SAKAL", "DUDAK", "ÜST", "ERKEK", "TIRAŞ"] },
        { word: "GAMZE", forbidden: ["YANAK", "GÜLMEK", "ÇUKUR", "YÜZ", "TATLI"] },
        { word: "ÇİL", forbidden: ["YÜZ", "GÜNEŞ", "NOKTA", "KAHVERENGİ", "BURUN"] },
        { word: "DÖVME", forbidden: ["DERİ", "İĞNE", "MÜREKKEP", "KALICI", "DESEN"] },
        { word: "PARFÜM", forbidden: ["KOKU", "SIKMAK", "ŞİŞE", "GÜZEL", "TEN"] },
        { word: "MAKYAJ", forbidden: ["RUJ", "YÜZ", "AYNA", "KADIN", "FONDÖTEN"] },
        { word: "OMLET", forbidden: ["YUMURTA", "TAVA", "KAHVALTI", "ÇIRPMMAK", "PEYNİR"] },
        { word: "KREP", forbidden: ["HAMUR", "İNCE", "TAVA", "KAHVALTI", "ÇİKOLATA"] },
        { word: "WAFFLE", forbidden: ["HAMUR", "ÇİKOLATA", "MEYVE", "TATLI", "KARE"] },
        { word: "DONDURMA", forbidden: ["SOĞUK", "YAZ", "KÜLAH", "KÜLAH", "MARAŞ"] },
        { word: "PATLAMIŞ MISIR", forbidden: ["SİNEMA", "TUZLU", "TENCERE", "FİLM", "BEYAZ"] },
        { word: "TURŞU", forbidden: ["SİRKE", "LİMON", "SALATALIK", "LAHANA", "EKŞİ"] },
        { word: "REÇEL", forbidden: ["KAHVALTI", "ÇİLEK", "TATLI", "ŞEKER", "KAVANOZ"] },
        { word: "BAL", forbidden: ["ARI", "KOVAN", "TATLI", "KAHVALTI", "PETEK"] },
        { word: "ZEYTİNYAĞI", forbidden: ["EGE", "SALATA", "SIVI", "AĞAÇ", "SIZMA"] },
        { word: "SARIMSAK", forbidden: ["KOKU", "BEYAZ", "DİŞ", "SOĞAN", "MANTI"] },
        { word: "TARÇIN", forbidden: ["BAHARAT", "SAHLEP", "KOKULU", "KAHVERENGİ", "SÜTLAÇ"] },
        { word: "KAKAO", forbidden: ["ÇİKOLATA", "KEK", "TOZ", "SÜT", "KAHVERENGİ"] },
        { word: "ESPRESSO", forbidden: ["KAHVE", "SERT", "KÜÇÜK", "İTALYAN", "KAFEİN"] },
        { word: "LİMONATA", forbidden: ["SOĞUK", "YAZ", "SARI", "EKŞİ", "NANE"] },
        { word: "AYRAN", forbidden: ["YOĞURT", "SU", "TUZ", "KÖPÜK", "DÖNER"] },
        { word: "BOZA", forbidden: ["KIŞ", "TARÇIN", "LEBLEBİ", "KOYU", "İÇECEK"] },
        { word: "SAHLEP", forbidden: ["KIŞ", "SICAK", "SÜT", "TARÇIN", "İÇECEK"] },
        { word: "KESTANE", forbidden: ["KIŞ", "SOBA", "ÇİZMEK", "KEBAP", "KABUK"] },
        { word: "KARDAN ADAM", forbidden: ["KIŞ", "HAVUÇ", "SOĞUK", "BEYAZ", "ATKI"] },
        { word: "KIZAK", forbidden: ["KAR", "KAYMAK", "KIŞ", "DAĞ", "ÇOCUK"] },
        { word: "ÇIĞ", forbidden: ["KAR", "DAĞ", "DÜŞMEK", "SES", "TEHLİKE"] },
        { word: "BUZUL", forbidden: ["KUTUP", "ERİMMEK", "SOĞUK", "DENİZ", "TİTANİK"] },
        { word: "SERAP", forbidden: ["ÇÖL", "SU", "HAYAL", "SICAK", "GÖRMEK"] },
        { word: "VAHA", forbidden: ["ÇÖL", "SU", "PALMİYE", "YEŞİL", "DEVE"] },
        { word: "KANYON", forbidden: ["VADİ", "DERİN", "KAYA", "NEHİR", "DOĞA"] },
        { word: "KRATER", forbidden: ["AY", "ÇUKUR", "METEOR", "YANARDAĞ", "VOLKAN"] },
        { word: "KUTUP YILDIZI", forbidden: ["KUZEY", "YÖN", "GECE", "GÖKYÜZÜ", "PARLAK"] },
        { word: "SAMANYOLU", forbidden: ["GALAKSİ", "YILDIZ", "UZAY", "GEZEGEN", "DÜNYA"] },
        { word: "KARA DELİK", forbidden: ["UZAY", "ÇEKİM", "IŞIK", "YILDIZ", "EVREN"] },
        { word: "YERÇEKİMİ", forbidden: ["NEWTON", "ELMA", "DÜŞMEK", "UZAY", "DÜNYA"] },
        { word: "MIKNATIS", forbidden: ["ÇEKMEK", "DEMİR", "KUTUP", "İTMEK", "METAL"] },
        { word: "PRİZMA", forbidden: ["IŞIK", "ÜÇGEN", "RENK", "CAM", "KIRILMAK"] },
        { word: "MERCEK", forbidden: ["CAM", "BÜYÜTEÇ", "GÖZLÜK", "KAMERA", "ODAK"] },
        { word: "PİL", forbidden: ["ENERJİ", "KUMANDA", "ARTI", "EKSİ", "BİTMMEK"] },
        { word: "JENERATÖR", forbidden: ["ELEKTRİK", "KESİNTİ", "BENZİN", "MOTOR", "ENERJİ"] },
        { word: "RÜZGAR GÜLÜ", forbidden: ["ENERJİ", "PERVANE", "ELEKTRİK", "HAVA", "DÖNMEK"] },
        { word: "BARAJ", forbidden: ["SU", "ELEKTRİK", "GÖL", "DUVAR", "ENERJİ"] },
        { word: "FABRİKA", forbidden: ["ÜRETİM", "İŞÇİ", "MAKİNE", "BACA", "SANAYİ"] },
        { word: "İHRACAT", forbidden: ["SATMAK", "YURT DIŞI", "ÜLKE", "MAL", "İTHALAT"] },
        { word: "BORSA", forbidden: ["HİSSE", "YATIRIM", "PARA", "DÜŞMEK", "YÜKSELMEK"] },
        { word: "NOTER", forbidden: ["ONAY", "İMZA", "BELGE", "VEKALET", "RESMİ"] },
        { word: "TAPU", forbidden: ["EV", "ARSA", "MÜLK", "SAHİP", "BELGE"] },
        { word: "MİRAS", forbidden: ["ÖLÜM", "PARA", "MAL", "KALMAK", "AİLE"] },
        { word: "TANIK", forbidden: ["MAHKEME", "ŞAHİT", "GÖRMEK", "İFADE", "HAKİM"] },
        { word: "KELEPÇE", forbidden: ["POLİS", "SUÇLU", "EL", "DEMİR", "TUTUKLAMAK"] },
        { word: "DEDEKTİF", forbidden: ["İPUCU", "GİZEM", "ARAŞTIRMAK", "SUÇ", "BÜYÜTEÇ"] },
        { word: "CASUS", forbidden: ["AJAN", "GİZLİ", "BİLGİ", "SIZMAK", "SPYFALL"] },
        { word: "ADEM ELMASI", forbidden: ["ERKEK", "GIRTLAK", "ÇIKINTI", "BOĞAZ", "HAVVA"] },
        { word: "AKROSTİŞ", forbidden: ["ŞİİR", "MISRA", "İSİM", "İLK", "KITA"] },
        { word: "BONKÖR", forbidden: ["ELİ AÇIK", "CÖMERT", "PARA", "GÖNLÜ ZENGİN", "HARCAMAK"] },
        { word: "KABZIMAL", forbidden: ["MEYVE", "SEBZE", "HAL", "SATMAK", "ARACI"] },
        { word: "İHALE", forbidden: ["BELEDİYE", "GİRMEK", "AÇMAK", "YOLSUZLUK", "KAZANMAK"] },
        { word: "MEGALOMAN", forbidden: ["KİBİR", "BÜYÜK", "KENDİNİ", "BEĞENMİŞ", "EGO"] },
        { word: "NAFAKA", forbidden: ["BOŞANMA", "PARA", "EŞ", "MAHKEME", "ÖDEME"] },
        { word: "PANİK ATAK", forbidden: ["KORKU", "NEFES", "KALP", "KAYGI", "KRİZ"] },
        { word: "DİPSİZ KUYU", forbidden: ["DERİN", "SONU", "BİTMEYEN", "SU", "BOŞLUK"] },
        { word: "DEMİRBAŞ", forbidden: ["EŞYA", "SABİT", "OKUL", "OFİS", "KAYIT"] },
        { word: "BABAFİNGO", forbidden: ["YELKEN", "GEMİ", "DİREK", "DENİZ", "RÜZGAR"] },
        { word: "LİKİDİTE", forbidden: ["NAKİT", "PARA", "BORSA", "VARLIK", "FİNANS"] },
        { word: "ZAMANAŞIMI", forbidden: ["SÜRE", "DAVA", "YIL", "BİTMEK", "CEZA"] },
        { word: "İSTİNAF", forbidden: ["MAHKEME", "BÖLGE", "İTİRAZ", "KARAR", "TEMYİZ"] },
        { word: "MÜVEKKİL", forbidden: ["AVUKAT", "VEKALET", "DOSYA", "DAVA", "MÜŞTERİ"] },
        { word: "KEFİL", forbidden: ["BORÇ", "BANKA", "KREDİ", "İMZA", "GARANTİ"] },
        { word: "İPOTEK", forbidden: ["EV", "BANKA", "TAPU", "KREDİ", "TEMİNAT"] },
        { word: "HACİZ", forbidden: ["İCRA", "MAL", "BORÇ", "MEMUR", "EV"] },
        { word: "TUTANAK", forbidden: ["İMZA", "POLİS", "OLAY", "KAĞIT", "TUTMAK"] },
        { word: "ARABULUCU", forbidden: ["ANLAŞMA", "DAVA", "UZLAŞMA", "MASA", "TARAF"] },
        { word: "SABIKA", forbidden: ["ADLİ SİCİL", "SUÇ", "KAYIT", "DEVLET", "TEMİZ"] },
        { word: "MÜCBİR SEBEP", forbidden: ["DEPREM", "SAVAŞ", "ENGEL", "SÖZLEŞME", "DOĞAL"] },
        { word: "PARADOKS", forbidden: ["ÇELİŞKİ", "MANTIK", "İKİLEM", "DOĞRU", "YANLIŞ"] },
        { word: "PLASEBO", forbidden: ["İLAÇ", "ETKİ", "PSİKOLOJİK", "ŞEKER", "TEDAVİ"] },
        { word: "DEJA VU", forbidden: ["AN", "DAHA ÖNCE", "HİS", "YAŞAMAK", "RÜYA"] },
        { word: "ALGI", forbidden: ["YÖNETİM", "MEDYA", "BAKIŞ", "GERÇEK", "İZLENİM"] },
        { word: "MANİPÜLASYON", forbidden: ["YÖNLENDİRMEK", "PSİKOLOJİ", "ETKİ", "KONTROL", "OYUN"] },
        { word: "EMPATİ", forbidden: ["ANLAMAK", "DUYGU", "YERİNE KOYMAK", "İLETİŞİM", "KALP"] },
        { word: "İRONİ", forbidden: ["ALAY", "TERSİ", "SÖZ", "MİZAH", "KİNAYE"] },
        { word: "ÖNYARGI", forbidden: ["PEŞİN", "HÜKÜM", "ETİKET", "AYRIMCILIK", "FİKİR"] },
        { word: "TEORİ", forbidden: ["KURAM", "BİLİM", "VARSAYIM", "İSPAT", "MODEL"] },
        { word: "HİPOTEZ", forbidden: ["DENEY", "İDDİA", "ARAŞTIRMA", "TEST", "BİLİM"] },
        { word: "NOSTALJİ", forbidden: ["ESKİ", "GEÇMİŞ", "ÖZLEM", "ANI", "ÇOCUKLUK"] },
        { word: "SANSÜR", forbidden: ["YASAK", "BASIN", "YAYIN", "KESMEK", "DEVLET"] },
        { word: "BOYKOT", forbidden: ["PROTESTO", "ALMAMAK", "TEPKİ", "MARKA", "ÇAĞRI"] },
        { word: "AMBARGO", forbidden: ["YASAK", "TİCARET", "ÜLKE", "YAPTIRIM", "SINIR"] },
        { word: "ENFLASYON", forbidden: ["FİYAT", "ZAM", "PARA", "ALIM GÜCÜ", "TÜİK"] },
        { word: "AMORTİSMAN", forbidden: ["YIPRANMA", "MUHASEBE", "DEĞER", "SABİT", "YIL"] },
        { word: "TEMİNAT", forbidden: ["GÜVENCE", "BANKA", "SENET", "DEPOZİTO", "RİSK"] },
        { word: "BONO", forbidden: ["SENET", "BORÇ", "VADE", "ÖDEME", "TİCARET"] },
        { word: "KONSORSİYUM", forbidden: ["ORTAKLIK", "ŞİRKET", "PROJE", "YATIRIM", "GRUP"] },
        { word: "PATENT", forbidden: ["BULUŞ", "TESCİL", "MARKA", "HAK", "SANAYİ"] },
        { word: "TELİF", forbidden: ["ESER", "HAK", "MÜZİK", "KİTAP", "İZİNSİZ"] },
        { word: "MONOPOL", forbidden: ["TEKEL", "TEK", "PİYASA", "REKABET", "HAKİM"] },
        { word: "KARTEL", forbidden: ["ANLAŞMA", "FİYAT", "ŞİRKET", "REKABET", "PİYASA"] },
        { word: "ARİSTOKRASİ", forbidden: ["SOYLU", "SINIF", "YÖNETİM", "KRAL", "AİLE"] },
        { word: "BÜROKRASİ", forbidden: ["EVRAK", "MEMUR", "İŞLEM", "DOSYA", "YAVAŞ"] },
        { word: "REFERANDUM", forbidden: ["HALK OYLAMASI", "SANDIK", "ANAYASA", "EVET", "HAYIR"] },
        { word: "KOALİSYON", forbidden: ["HÜKÜMET", "PARTİ", "ORTAKLIK", "MECLİS", "SEÇİM"] },
        { word: "VETO", forbidden: ["RET", "YETKİ", "ONAYLAMAMAK", "BAŞKAN", "KARAR"] },
        { word: "QUORUM", forbidden: ["TOPLANTI", "NİSAP", "ÇOĞUNLUK", "SAYI", "KURUL"] }
    ];

    const TABU_USED_STORAGE_KEY = "ns_tabu_used_words";

    function getUniqueTabuCards() {
        const seen = new Set();
        return REAL_TABU_CARDS.filter((item) => {
            const key = String(item.word || "").trim().toLocaleUpperCase("tr-TR");
            if (!key || seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    }

    function getShuffledTabuDeck() {
        const allCards = getUniqueTabuCards();
        try {
            const raw = localStorage.getItem(TABU_USED_STORAGE_KEY);
            const usedSet = new Set(raw ? JSON.parse(raw) : []);
            let remaining = allCards.filter((c) => !usedSet.has(c.word));
            if (remaining.length === 0) {
                usedSet.clear();
                remaining = allCards;
            }
            const deck = shuffleArray(remaining);
            deck.forEach((c) => usedSet.add(c.word));
            localStorage.setItem(TABU_USED_STORAGE_KEY, JSON.stringify(Array.from(usedSet)));
            return deck;
        } catch (_) {
            return shuffleArray(allCards);
        }
    }

    const GAME_META = {
        spyfall: { title: "Spyfall", badge: "TAM EKRAN · AJAN AVI" },
        vampir: { title: "Vampir Köylü", badge: "TAM EKRAN · GECE / GÜNDÜZ" },
        tabu: { title: "Tabu", badge: "TAM EKRAN · YASAKLI KELİME" },
        sifre: { title: "Şifre Düellosu", badge: "2 KİŞİLİK · WORDLE & TELSİZ" }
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

    // Şifre Düellosu yerel giriş tamponu ve Telsiz (Walkie-Talkie) durumu
    let sifreInputBuffer = "";
    let lastPlayedVoiceId = null;
    let mediaRecorder = null;
    let audioChunks = [];
    let isRecordingVoice = false;
    let voiceAutoStopTimer = null;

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

    // Kalıcı oyuncu kimliği: ekran kilitlenip sayfa yeniden yüklense bile aynı oyuncu olarak odaya geri döner
    function getOrCreatePlayerId() {
        let id = localStorage.getItem(PID_STORAGE_KEY) || sessionStorage.getItem(PID_STORAGE_KEY);
        if (!id) {
            id = "p_" + Math.random().toString(36).slice(2, 10);
        }
        localStorage.setItem(PID_STORAGE_KEY, id);
        sessionStorage.setItem(PID_STORAGE_KEY, id);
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
        sifreInputBuffer = "";
        lastPlayedVoiceId = null;
        stopVoiceRecording(true);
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
        if (typeof window.trackGameEvent === "function") {
            window.trackGameEvent("game_open", `party_${gameKey}`, { source: "modal" });
        }
    }

    function closePartyModal() {
        if (activeGame && typeof window.trackGameEvent === "function") {
            window.trackGameEvent("game_exit", `party_${activeGame}`);
        }
        detachRoomListener();
        localTabu = null;
        sifreInputBuffer = "";
        stopVoiceRecording(true);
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
        const isSifre = activeGame === "sifre";
        const fakePlayers = isSifre
            ? [
                { id: playerId, name: nick, ready: true, joinedAt: 1 },
                { id: "bot_2", name: "Bot Rakip", ready: true, joinedAt: 2 }
              ]
            : [
                { id: playerId, name: nick, ready: true, joinedAt: 1 },
                { id: "bot_2", name: "Bot 2", ready: true, joinedAt: 2 },
                { id: "bot_3", name: "Bot 3", ready: true, joinedAt: 3 },
                { id: "bot_4", name: "Bot 4", ready: true, joinedAt: 4 }
              ];
        const playersObj = {};
        fakePlayers.forEach(p => { playersObj[p.id] = p; });

        const previewRoom = {
            code: "TEST",
            game: activeGame,
            hostId: playerId,
            status: "playing",
            players: playersObj,
            state: null,
            usedLocations: [],
            _soloPreview: true
        };
        currentRoomData = buildInitialGameState(previewRoom, fakePlayers);
        if (isSifre) {
            const botSecret = String(Math.floor(100000 + Math.random() * 900000));
            currentRoomData.state.secrets["bot_2"] = botSecret;
            currentRoomData.state.locked["bot_2"] = true;
        }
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
            const existingIds = Object.keys(data.players || {});
            if (activeGame === "sifre" && !data.players?.[playerId] && existingIds.length >= 2) {
                notify("Şifre Düellosu en fazla 2 kişilik oynanır, bu oda dolu.");
                return;
            }

            // Oyuncu daha önce odadaysa mevcut takımını ve giriş sırasını koru
            const existingPlayer = data.players?.[playerId];
            const existingCount = Object.keys(data.players || {}).length;
            const defaultTeam = existingPlayer?.team || (existingCount % 2 === 0 ? "A" : "B");
            const now = Date.now();

            return ref.child(`players/${playerId}`).set({
                id: playerId,
                name: nick,
                team: defaultTeam,
                ready: existingPlayer ? Boolean(existingPlayer.ready) : false,
                joinedAt: existingPlayer?.joinedAt || now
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
        handleIncomingVoice(currentRoomData);
        if (activeGame === "spyfall") renderSpyfallPlay(currentRoomData);
        else if (activeGame === "vampir") renderVampirPlay(currentRoomData);
        else if (activeGame === "tabu") renderMultiTabuPlay(currentRoomData);
        else if (activeGame === "sifre") renderSifrePlay(currentRoomData);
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
                if (isTabu) {
                    const hasA = players.some(p => p.team !== "B");
                    const hasB = players.some(p => p.team === "B");
                    if (!hasA || !hasB) {
                        notify("Her iki takımda da en az 1 oyuncu olmalı kanka.");
                        return;
                    }
                }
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

            const prevRoundLocation = room.state?.currentLocation || null;
            const prevEliminated = Array.isArray(room.state?.eliminatedLocations)
                ? room.state.eliminatedLocations.slice()
                : [];
            if (prevRoundLocation && !prevEliminated.includes(prevRoundLocation)) {
                prevEliminated.push(prevRoundLocation);
            }

            copy.usedLocations = nextUsed;
            copy.state = {
                round: (room.state?.round || 0) + 1,
                currentLocation: locationObj.name,
                eliminatedLocations: prevEliminated,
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

        if (activeGame === "sifre") {
            const p1 = orderedPlayers[0]?.id || playerId;
            const p2 = orderedPlayers[1]?.id || "bot_2";
            sifreInputBuffer = "";
            copy.state = {
                phase: "setup", // "setup" (6 hane belirleme) | "duel" (sıralı tahmin) | "finished"
                round: (room.state?.round || 0) + 1,
                p1,
                p2,
                turn: p1,
                secrets: {},
                locked: {},
                guesses: {
                    [p1]: [],
                    [p2]: []
                },
                winner: null,
                draw: false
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
            turnStatus: "waiting", // "waiting" (Skorboard & Başlat Bekleniyor) | "active" (Süre Akıyor)
            roundEndsAt: null,
            scores: { A: 0, B: 0 },
            turnIndex: 0,
            turnQueue,
            cardIndex: 0,
            finished: false,
            deck: getShuffledTabuDeck()
        };
        return copy;
    }

    // 3A. SPYFALL EKRANI
    function renderSpyfallPlay(room) {
        const st = room.state || {};
        const myInfo = st.assignments?.[playerId] || { isSpy: false, location: "-", role: "-" };
        const isHost = room.hostId === playerId;
        const activeLocName = st.currentLocation || (!myInfo.isSpy ? myInfo.location : null);
        // Bu tur bitmeden hiçbir mekanın üstü çizilmez; yalnızca önceki turlarda tamamlanmış mekanlar çizilir
        const eliminatedList = Array.isArray(st.eliminatedLocations) ? st.eliminatedLocations : [];
        const eliminatedSet = new Set(eliminatedList.filter(name => name !== activeLocName));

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
                    Mekân Havuzu (${SPYFALL_LOCATIONS.length - eliminatedSet.size} / ${SPYFALL_LOCATIONS.length} kalan · önceki turlarda bitenler üstü çizili)
                </p>
                <div class="pg-locations-wrap">
                    ${SPYFALL_LOCATIONS.map(l => {
                        const isEliminatedFromPrevRound = eliminatedSet.has(l.name);
                        return `<span class="pg-loc-pill" style="${isEliminatedFromPrevRound ? "opacity:0.42;text-decoration:line-through;background-color:#E5E7EB;" : ""}">${escapeHtml(l.name)}</span>`;
                    }).join("")}
                </div>
            </div>

            <div class="pg-btn-row">
                ${isHost ? `<button type="button" class="btn-primary" id="pgSpyNextRoundBtn">Turu Bitir &amp; Yeni Mekân →</button>` : ""}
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

    // 3B. VAMPİR KÖYLÜ EKRANI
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

    // 3C. TABU — ÇOKLU CİHAZ LOBİ EKRANI (SKORBOARD MOLALI + SADECE ANLATICI BUTONLU)
    function renderMultiTabuPlay(room) {
        const st = room.state || {};
        const teamAName = st.teamAName || "A Takımı";
        const teamBName = st.teamBName || "B Takımı";
        const totalRounds = Number(st.totalRounds || 4);
        const currentRound = Number(st.currentRound || 1);

        // 1) Maç Tamamen Bittiyse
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
                    <p style="font-weight:800;font-size:1.1rem;margin-bottom:14px;">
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

        const deck = st.deck || REAL_TABU_CARDS;
        const card = deck[(st.cardIndex || 0) % deck.length];
        const queue = st.turnQueue || [];
        const currentSlot = queue[(st.turnIndex || 0) % Math.max(1, queue.length)] || { playerId: room.hostId, team: "A" };
        const activePlayerId = currentSlot.playerId;
        const activePlayerName = room.players?.[activePlayerId]?.name || "Oyuncu";
        const activeTeam = currentSlot.team || "A";
        const activeTeamLabel = activeTeam === "A" ? teamAName : teamBName;
        const isNarrator = activePlayerId === playerId;
        const myTeam = st.teams?.[playerId] || "A";

        // 2) Tur Arası / Skorboard & Başlatma Bekleme Ekranı (turnStatus === "waiting")
        if (st.turnStatus !== "active") {
            stopTimer();
            hostEl.innerHTML = `
                <div class="pg-box" style="text-align:center;">
                    <span class="pg-loc-pill">TUR ${currentRound} / ${totalRounds} HAZIRLIĞI</span>
                    <h3 style="font-size:1.45rem;margin:10px 0;">📊 Güncel Skorboard</h3>

                    <div class="pg-grid-2" style="margin-bottom:14px;">
                        <div class="pg-tabu-word-box" style="margin-bottom:0;background-color:${activeTeam === "A" ? "var(--lime)" : "var(--bg)"};">
                            <small style="font-weight:800;">${escapeHtml(teamAName)}</small>
                            <div class="pg-tabu-word">${st.scores?.A || 0}</div>
                        </div>
                        <div class="pg-tabu-word-box" style="margin-bottom:0;background-color:${activeTeam === "B" ? "var(--lime)" : "var(--bg)"};">
                            <small style="font-weight:800;">${escapeHtml(teamBName)}</small>
                            <div class="pg-tabu-word">${st.scores?.B || 0}</div>
                        </div>
                    </div>

                    <div class="pg-role-card" style="margin-bottom:14px;">
                        <p style="font-weight:800;font-size:1.05rem;">
                            🎙️ Sıradaki Anlatıcı: <span style="text-decoration:underline;">${escapeHtml(activePlayerName)}</span> (${escapeHtml(activeTeamLabel)})
                        </p>
                        <p style="font-size:0.86rem;margin-top:4px;opacity:0.85;">
                            ${isNarrator
                                ? "Hazır olduğunda aşağıdaki butona bas; süren hemen başlayacak!"
                                : `${escapeHtml(activePlayerName)} anlatmaya başla butonuna bastığında tur başlayacak.`}
                        </p>
                    </div>

                    <div class="pg-btn-row">
                        ${isNarrator ? `
                            <button type="button" class="btn-primary" id="pgStartTurnBtn">
                                🚀 Anlatmaya Başla (${st.duration || 60} sn)
                            </button>
                        ` : `
                            <button type="button" class="btn-secondary" disabled>
                                ⏳ ${escapeHtml(activePlayerName)} bekleniyor...
                            </button>
                        `}
                        <button type="button" class="btn-ghost" id="pgBackLobbyBtn">Lobiye Dön</button>
                    </div>
                </div>
            `;

            const startTurnBtn = document.getElementById("pgStartTurnBtn");
            if (startTurnBtn) {
                startTurnBtn.addEventListener("click", () => {
                    const dur = Number(st.duration || 60);
                    roomRef.child("state").update({
                        turnStatus: "active",
                        roundEndsAt: Date.now() + dur * 1000
                    });
                });
            }

            document.getElementById("pgBackLobbyBtn").addEventListener("click", () => {
                roomRef.update({ status: "lobby", state: null });
            });
            return;
        }

        // 3) Aktif Anlatım Ekranı (turnStatus === "active")
        // Kural: Anlatan ve rakip takım kelimeyi görür; anlatanın kendi takım arkadaşları göremez.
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
                    🎙️ Anlatan: ${escapeHtml(activePlayerName)} (${escapeHtml(activeTeamLabel)})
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
                        <p style="font-weight:800;">Kendi takımın anlatıyor! Kelime ekrandan gizlendi.</p>
                    </div>
                `}

                <div class="pg-btn-row">
                    <button type="button" class="btn-primary" id="pgTabuCorrectBtn" ${isNarrator ? "" : "disabled"}>✅ Doğru (+1)</button>
                    <button type="button" class="btn-secondary" id="pgTabuTabooBtn" ${isNarrator ? "" : "disabled"}>🚫 Tabu (-1)</button>
                    <button type="button" class="btn-outline" id="pgTabuPassBtn" ${isNarrator ? "" : "disabled"}>Pas Geç ⏭</button>
                </div>

                ${!isNarrator ? `
                    <p style="text-align:center;font-size:0.82rem;font-weight:700;opacity:0.78;margin-top:8px;">
                        ${myTeam !== activeTeam
                            ? "👀 Rakip takımsın: Yasaklı kelimeleri kontrol et! (Butonlar sadece anlatıcıda aktiftir)"
                            : "🗣️ Takım arkadaşının anlatımını tahmin et! (Butonlar sadece anlatıcıda aktiftir)"}
                    </p>
                ` : ""}
            </div>

            <div class="pg-btn-row">
                <button type="button" class="btn-ghost" id="pgBackLobbyBtn">Lobiye Dön</button>
            </div>
        `;

        // Süre bittiğinde otomatik olarak bir sonraki turun skorboard bekleme ekranına geçer
        const finishCurrentTurnToScoreboard = () => {
            const nextRound = currentRound + 1;
            roomRef.child("state").update({
                currentRound: nextRound,
                turnIndex: (st.turnIndex || 0) + 1,
                cardIndex: (st.cardIndex || 0) + 1,
                turnStatus: "waiting",
                roundEndsAt: null,
                finished: nextRound > totalRounds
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
                notify("⏰ Süre doldu! Skorboard açılıyor...");
                if (isNarrator || room.hostId === playerId) {
                    finishCurrentTurnToScoreboard();
                }
            }
        );

        if (isNarrator) {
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
        }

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
            deck: getShuffledTabuDeck()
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


    // =========================================================================
    // 3E. ŞİFRE DÜELLOSU (6 HANELİ WORDLE DÜELLOSU) + BAS-ÇEK-KONUŞ TELSİZ
    // =========================================================================
    function evaluateSixDigitGuess(secret, guess) {
        const res = Array(6).fill("absent");
        const secretChars = String(secret).split("");
        const guessChars = String(guess).split("");
        const usedSecret = Array(6).fill(false);

        // 1. Geçiş: Tam yerinde olanlar (Yeşil)
        for (let i = 0; i < 6; i++) {
            if (guessChars[i] === secretChars[i]) {
                res[i] = "correct";
                usedSecret[i] = true;
            }
        }
        // 2. Geçiş: Sayıda var ama yeri yanlış olanlar (Sarı)
        for (let i = 0; i < 6; i++) {
            if (res[i] === "correct") continue;
            for (let j = 0; j < 6; j++) {
                if (!usedSecret[j] && guessChars[i] === secretChars[j]) {
                    res[i] = "present";
                    usedSecret[j] = true;
                    break;
                }
            }
        }
        return res;
    }

    function generateSmartBotGuess(prevGuesses) {
        if (!prevGuesses || prevGuesses.length === 0) {
            return String(Math.floor(100000 + Math.random() * 900000));
        }
        const last = prevGuesses[prevGuesses.length - 1];
        const nextDigits = [];
        for (let i = 0; i < 6; i++) {
            if (last.result[i] === "correct") {
                nextDigits.push(last.guess[i]);
            } else {
                nextDigits.push(String(Math.floor(Math.random() * 10)));
            }
        }
        return nextDigits.join("");
    }

    function renderSifrePlay(room) {
        const st = room.state || {};
        const playersMap = room.players || {};
        const p1Id = st.p1 || Object.keys(playersMap)[0] || playerId;
        const p2Id = st.p2 || Object.keys(playersMap).find(id => id !== p1Id) || "bot_2";
        const opponentId = playerId === p1Id ? p2Id : p1Id;

        const myName = playersMap[playerId]?.name || "Sen";
        const oppName = playersMap[opponentId]?.name || "Rakip";
        const isHost = room.hostId === playerId;

        const phase = st.phase || "setup";
        const myLocked = Boolean(st.locked?.[playerId]);
        const oppLocked = Boolean(st.locked?.[opponentId]);
        const mySecret = st.secrets?.[playerId] || "";
        const oppSecret = st.secrets?.[opponentId] || "";

        const myGuesses = Array.isArray(st.guesses?.[playerId]) ? st.guesses[playerId] : [];
        const oppGuesses = Array.isArray(st.guesses?.[opponentId]) ? st.guesses[opponentId] : [];
        const isMyTurn = st.turn === playerId;

        const syncSifreState = patch => {
            if (room._soloPreview) {
                Object.assign(room.state, patch);
                currentRoomData = room;
                renderSifrePlay(room);
            } else {
                roomRef.child("state").update(patch);
            }
        };

        const renderSlotsHtml = (digitsStr, evalArr) => {
            let html = "";
            for (let i = 0; i < 6; i++) {
                const ch = digitsStr[i] || "";
                const cls = evalArr
                    ? (evalArr[i] === "correct" ? "is-correct" : (evalArr[i] === "present" ? "is-present" : "is-absent"))
                    : (ch ? "is-filled" : "");
                html += `<div class="sd-slot ${cls}">${escapeHtml(ch)}</div>`;
            }
            return html;
        };

        const renderNumpadHtml = (disabled, okLabel) => {
            const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
            return `
                <div class="sd-numpad">
                    ${keys.map(k => `<button type="button" class="sd-num-btn" data-sd-digit="${k}" ${disabled ? "disabled" : ""}>${k}</button>`).join("")}
                    <button type="button" class="sd-num-btn is-del" id="sdDelBtn" ${disabled ? "disabled" : ""}>⌫</button>
                    <button type="button" class="sd-num-btn is-ok" id="sdOkBtn" ${disabled || sifreInputBuffer.length !== 6 ? "disabled" : ""}>${okLabel}</button>
                </div>
            `;
        };

        // AŞAMA 1: 6 HANELİ GİZLİ ŞİFRE BELİRLEME
        if (phase === "setup") {
            const displayDigits = myLocked ? mySecret : sifreInputBuffer;
            hostEl.innerHTML = `
                <div class="pg-box" style="text-align:center;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                        <span class="sd-status-pill">ODA #${escapeHtml(room.code)} · TUR ${st.round || 1}</span>
                        <span class="sd-status-pill ${oppLocked ? "is-my-turn" : ""}">
                            ${escapeHtml(oppName)}: ${oppLocked ? "✅ Şifresini Kilitledi" : "⏳ Şifre Seçiyor..."}
                        </span>
                    </div>

                    <h3 style="font-size:1.35rem;margin-bottom:4px;">
                        ${myLocked ? "🔒 Şifren Kilitlendi!" : "🔐 6 Haneli Gizli Şifreni Belirle"}
                    </h3>
                    <p style="font-size:0.84rem;font-weight:500;opacity:0.85;">
                        ${myLocked
                            ? `${escapeHtml(oppName)} şifresini kilitlediği an düello başlayacak.`
                            : "Aynı rakamı birden fazla kez kullanabilirsin (Örn: 123412)."}
                    </p>

                    <div class="sd-code-slots">
                        ${renderSlotsHtml(displayDigits, null)}
                    </div>

                    ${!myLocked ? `
                        ${renderNumpadHtml(false, "Şifreyi Kilitle 🔒")}
                        <button type="button" class="btn-outline" id="sdRandomSecretBtn" style="margin-top:6px;padding:7px 12px;font-size:0.8rem;">
                            🎲 Rastgele 6 Hane Üret
                        </button>
                    ` : ""}
                </div>

                ${buildWalkieTalkieHtml(room)}

                <div class="pg-btn-row" style="margin-top:10px;">
                    <button type="button" class="btn-ghost" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
                </div>
            `;

            bindWalkieTalkieEvents(room);

            if (!myLocked) {
                bindSifreNumpad(() => {
                    const nextLocked = Object.assign({}, st.locked || {}, { [playerId]: true });
                    const nextSecrets = Object.assign({}, st.secrets || {}, { [playerId]: sifreInputBuffer });
                    const bothLocked = Boolean(nextLocked[p1Id] && nextLocked[p2Id]);
                    sifreInputBuffer = "";

                    syncSifreState({
                        secrets: nextSecrets,
                        locked: nextLocked,
                        phase: bothLocked ? "duel" : "setup",
                        turn: p1Id
                    });
                });

                const rndBtn = document.getElementById("sdRandomSecretBtn");
                if (rndBtn) {
                    rndBtn.addEventListener("click", () => {
                        sifreInputBuffer = String(Math.floor(100000 + Math.random() * 900000));
                        renderSifrePlay(room);
                    });
                }
            }

            document.getElementById("pgBackLobbyBtn").addEventListener("click", () => {
                if (room._soloPreview) {
                    currentRoomData = null;
                    renderEntryScreen();
                } else {
                    roomRef.update({ status: "lobby", state: null });
                }
            });
            return;
        }

        // AŞAMA 2 & 3: KARŞILIKLI TAHMİN DÜELLOSU VE SONUÇ EKRANI
        const isFinished = phase === "finished";
        const winnerName = st.winner ? (playersMap[st.winner]?.name || "Kazanan") : "";

        const renderHistoryBox = (title, list, secretReveal) => `
            <div class="pg-box" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;">
                    <strong style="font-size:0.88rem;">${escapeHtml(title)} (${list.length})</strong>
                    ${secretReveal ? `<span class="pg-loc-pill">Şifre: ${escapeHtml(secretReveal)}</span>` : ""}
                </div>
                ${list.length === 0
                    ? `<p style="font-size:0.8rem;opacity:0.7;text-align:center;padding:12px 0;">Henüz tahmin yok</p>`
                    : `<div class="sd-history-list">
                        ${list.map((item, idx) => `
                            <div class="sd-history-row">
                                <span class="sd-row-idx">#${idx + 1}</span>
                                ${item.guess.split("").map((d, di) => {
                                    const c = item.result[di];
                                    const cls = c === "correct" ? "is-correct" : (c === "present" ? "is-present" : "is-absent");
                                    return `<div class="sd-mini-tile ${cls}">${escapeHtml(d)}</div>`;
                                }).join("")}
                            </div>
                        `).join("")}
                    </div>`
                }
            </div>
        `;

        hostEl.innerHTML = `
            ${isFinished ? `
                <div class="pg-role-card" style="background-color:var(--lime);text-align:center;">
                    <h3 style="font-size:1.55rem;margin-bottom:4px;">
                        ${st.draw ? "🤝 İnanılmaz! Aynı Turda Bildiniz — Berabere!" : `🏆 ${escapeHtml(winnerName)} Şifreyi Kırdı!`}
                    </h3>
                    <p style="font-weight:700;font-size:0.88rem;">
                        ${escapeHtml(myName)} Şifresi: <strong>${escapeHtml(mySecret)}</strong> · ${escapeHtml(oppName)} Şifresi: <strong>${escapeHtml(oppSecret)}</strong>
                    </p>
                    <div class="pg-btn-row" style="margin-top:10px;">
                        ${(isHost || room._soloPreview) ? `<button type="button" class="btn-primary" id="sdRematchBtn">Rövanş (Yeni Şifre Belirle) 🔄</button>` : ""}
                        <button type="button" class="btn-outline" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
                    </div>
                </div>
            ` : `
                <div class="pg-box" style="text-align:center;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
                        <span class="sd-status-pill">Senin Şifren: ${escapeHtml(mySecret)}</span>
                        <span class="sd-status-pill ${isMyTurn ? "is-my-turn" : ""}">
                            ${isMyTurn ? "🎯 SIRA SENDE — Tahminini Gir!" : `⏳ Sıra ${escapeHtml(oppName)} oyuncusunda...`}
                        </span>
                    </div>

                    <div class="sd-code-slots">
                        ${renderSlotsHtml(isMyTurn ? sifreInputBuffer : "", null)}
                    </div>

                    ${renderNumpadHtml(!isMyTurn, "Tahmin Et 🚀")}

                    <p style="font-size:0.76rem;font-weight:600;opacity:0.78;margin-top:4px;">
                        🟩 Doğru yer · 🟨 Rakam var ama yeri yanlış · ⬛ Yok
                    </p>
                </div>
            `}

            <div class="pg-grid-2" style="margin-bottom:10px;">
                ${renderHistoryBox(`${myName} Tahminleri`, myGuesses, isFinished ? oppSecret : "")}
                ${renderHistoryBox(`${oppName} Tahminleri`, oppGuesses, isFinished ? mySecret : "")}
            </div>

            ${buildWalkieTalkieHtml(room)}

            ${!isFinished ? `
                <div class="pg-btn-row" style="margin-top:10px;">
                    <button type="button" class="btn-ghost" id="pgBackLobbyBtn">${room._soloPreview ? "Girişe Dön" : "Lobiye Dön"}</button>
                </div>
            ` : ""}
        `;

        bindWalkieTalkieEvents(room);

        if (!isFinished && isMyTurn) {
            bindSifreNumpad(() => {
                const guessStr = sifreInputBuffer;
                sifreInputBuffer = "";
                const evalResult = evaluateSixDigitGuess(oppSecret, guessStr);
                const isSolved = evalResult.every(x => x === "correct");

                const nextMyGuesses = myGuesses.concat([{ guess: guessStr, result: evalResult }]);
                const nextGuessesObj = Object.assign({}, st.guesses || {}, { [playerId]: nextMyGuesses });

                // Tek kişilik önizleme (Bot rakip) akışı
                if (room._soloPreview) {
                    if (isSolved) {
                        syncSifreState({
                            guesses: nextGuessesObj,
                            phase: "finished",
                            winner: playerId,
                            draw: false
                        });
                        return;
                    }

                    const botGuess = generateSmartBotGuess(oppGuesses);
                    const botEval = evaluateSixDigitGuess(mySecret, botGuess);
                    const botSolved = botEval.every(x => x === "correct");
                    const nextBotGuesses = oppGuesses.concat([{ guess: botGuess, result: botEval }]);
                    nextGuessesObj[opponentId] = nextBotGuesses;

                    if (botSolved) {
                        syncSifreState({
                            guesses: nextGuessesObj,
                            phase: "finished",
                            winner: opponentId,
                            draw: false
                        });
                    } else {
                        syncSifreState({
                            guesses: nextGuessesObj,
                            turn: playerId
                        });
                    }
                    return;
                }

                // Çok oyunculu (2 kişilik) eşit tur kontrolü
                const isSecondPlayerTurn = playerId === p2Id;
                const p1Guesses = nextGuessesObj[p1Id] || [];
                const p2Guesses = nextGuessesObj[p2Id] || [];
                const p1Solved = p1Guesses.some(g => Array.isArray(g.result) && g.result.every(x => x === "correct"));
                const p2Solved = p2Guesses.some(g => Array.isArray(g.result) && g.result.every(x => x === "correct"));

                if (isSecondPlayerTurn) {
                    if (p1Solved && p2Solved) {
                        syncSifreState({ guesses: nextGuessesObj, phase: "finished", winner: null, draw: true });
                        return;
                    }
                    if (p1Solved) {
                        syncSifreState({ guesses: nextGuessesObj, phase: "finished", winner: p1Id, draw: false });
                        return;
                    }
                    if (p2Solved) {
                        syncSifreState({ guesses: nextGuessesObj, phase: "finished", winner: p2Id, draw: false });
                        return;
                    }
                }

                syncSifreState({
                    guesses: nextGuessesObj,
                    turn: opponentId
                });
            });
        }

        const rematchBtn = document.getElementById("sdRematchBtn");
        if (rematchBtn) {
            rematchBtn.addEventListener("click", () => {
                sifreInputBuffer = "";
                const nextRound = (st.round || 1) + 1;
                const freshState = {
                    phase: "setup",
                    round: nextRound,
                    p1: p1Id,
                    p2: p2Id,
                    turn: p1Id,
                    secrets: {},
                    locked: {},
                    guesses: { [p1Id]: [], [p2Id]: [] },
                    winner: null,
                    draw: false,
                    voice: null
                };

                if (room._soloPreview) {
                    freshState.secrets["bot_2"] = String(Math.floor(100000 + Math.random() * 900000));
                    freshState.locked["bot_2"] = true;
                }
                syncSifreState(freshState);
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

    function bindSifreNumpad(onSubmit) {
        document.querySelectorAll("[data-sd-digit]").forEach(btn => {
            btn.addEventListener("click", () => {
                if (sifreInputBuffer.length >= 6) return;
                sifreInputBuffer += btn.getAttribute("data-sd-digit");
                if (currentRoomData) renderSifrePlay(currentRoomData);
            });
        });

        const delBtn = document.getElementById("sdDelBtn");
        if (delBtn) {
            delBtn.addEventListener("click", () => {
                if (sifreInputBuffer.length === 0) return;
                sifreInputBuffer = sifreInputBuffer.slice(0, -1);
                if (currentRoomData) renderSifrePlay(currentRoomData);
            });
        }

        const okBtn = document.getElementById("sdOkBtn");
        if (okBtn) {
            okBtn.addEventListener("click", () => {
                if (sifreInputBuffer.length === 6 && typeof onSubmit === "function") {
                    onSubmit();
                }
            });
        }
    }

    // =========================================================================
    // 4. BAS-ÇEK-KONUŞ TELSİZ (WALKIE-TALKIE) SİSTEMİ
    // =========================================================================
    function buildWalkieTalkieHtml(room) {
        const lastVoice = room.state?.voice;
        const hasAudio = Boolean(lastVoice && lastVoice.dataUrl);
        const senderLabel = hasAudio ? `${escapeHtml(lastVoice.senderName || "Oyuncu")} ses gönderdi` : "Henüz telsiz mesajı yok";

        return `
            <div class="wt-bar">
                <div class="wt-info">
                    <strong>📻 CANLI TELSİZ (BAS-KONUŞ)</strong>
                    <div style="font-size:0.78rem;opacity:0.9;" id="wtStatusText">${senderLabel}</div>
                </div>
                <div class="wt-controls">
                    <button type="button" class="wt-replay-btn" id="wtReplayBtn" ${hasAudio ? "" : "disabled"}>🔊 Dinle</button>
                    <button type="button" class="wt-ptt-btn" id="wtPttBtn">🎙️ Bas Konuş</button>
                </div>
            </div>
        `;
    }

    function handleIncomingVoice(room) {
        const voice = room?.state?.voice;
        if (!voice || !voice.id || !voice.dataUrl) return;
        if (voice.id === lastPlayedVoiceId) return;
        lastPlayedVoiceId = voice.id;

        if (voice.senderId !== playerId) {
            try {
                const audio = new Audio(voice.dataUrl);
                audio.play().catch(() => {});
            } catch (_) {}
        }
    }

    function stopVoiceRecording(discard) {
        if (voiceAutoStopTimer) {
            clearTimeout(voiceAutoStopTimer);
            voiceAutoStopTimer = null;
        }
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            if (discard) audioChunks = [];
            try {
                mediaRecorder.stop();
            } catch (_) {}
        }
        isRecordingVoice = false;
        const btn = document.getElementById("wtPttBtn");
        if (btn) {
            btn.classList.remove("is-recording");
            btn.textContent = "🎙️ Bas Konuş";
        }
    }

    function bindWalkieTalkieEvents(room) {
        const pttBtn = document.getElementById("wtPttBtn");
        const replayBtn = document.getElementById("wtReplayBtn");
        const statusEl = document.getElementById("wtStatusText");

        if (replayBtn) {
            replayBtn.addEventListener("click", () => {
                const dataUrl = room.state?.voice?.dataUrl;
                if (!dataUrl) return;
                const audio = new Audio(dataUrl);
                audio.play().catch(() => notify("Ses oynatılamadı."));
            });
        }

        if (!pttBtn) return;

        const startRec = async (e) => {
            e.preventDefault();
            if (isRecordingVoice) return;
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                notify("Tarayıcın mikrofon kaydını desteklemiyor.");
                return;
            }
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                audioChunks = [];
                mediaRecorder = new MediaRecorder(stream);
                isRecordingVoice = true;

                pttBtn.classList.add("is-recording");
                pttBtn.textContent = "🔴 Kaydediliyor...";
                if (statusEl) statusEl.textContent = "Konuşuyorsun (Maks 6 sn)...";

                mediaRecorder.ondataavailable = ev => {
                    if (ev.data && ev.data.size > 0) audioChunks.push(ev.data);
                };

                mediaRecorder.onstop = () => {
                    stream.getTracks().forEach(t => t.stop());
                    if (!audioChunks.length) return;
                    const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        const voicePayload = {
                            id: "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
                            senderId: playerId,
                            senderName: room.players?.[playerId]?.name || "Oyuncu",
                            dataUrl: reader.result,
                            createdAt: Date.now()
                        };
                        lastPlayedVoiceId = voicePayload.id;
                        if (room._soloPreview) {
                            room.state.voice = voicePayload;
                            renderSifrePlay(room);
                        } else if (roomRef) {
                            roomRef.child("state/voice").set(voicePayload);
                        }
                    };
                    reader.readAsDataURL(blob);
                };

                mediaRecorder.start();
                voiceAutoStopTimer = setTimeout(() => stopVoiceRecording(false), 6000);
            } catch (_) {
                notify("Mikrofon izni verilmedi.");
            }
        };

        const endRec = (e) => {
            e.preventDefault();
            if (isRecordingVoice) stopVoiceRecording(false);
        };

        pttBtn.addEventListener("mousedown", startRec);
        pttBtn.addEventListener("mouseup", endRec);
        pttBtn.addEventListener("mouseleave", endRec);
        pttBtn.addEventListener("touchstart", startRec, { passive: false });
        pttBtn.addEventListener("touchend", endRec, { passive: false });
    }

    // =========================================================================
    // 5. KART TIKLAMA VE MODAL OLAY DİNLEYİCİLERİ
    // =========================================================================
    document.querySelectorAll("[data-party-game]").forEach(card => {
        const launch = () => {
            const gameKey = card.getAttribute("data-party-game");
            openPartyModal(gameKey);
        };
        card.addEventListener("click", launch);
        card.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                launch();
            }
        });
    });

    if (closeBtnEl) {
        closeBtnEl.addEventListener("click", closePartyModal);
    }

    if (modalEl) {
        modalEl.addEventListener("click", e => {
            if (e.target === modalEl) closePartyModal();
        });
    }

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modalEl && !modalEl.classList.contains("hidden")) {
            closePartyModal();
        }
    });
})();
