(function () {
    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyBrISxMsy9Ba9XUTZFegYqY2agG5xrGtnc",
        authDomain: "nesinsen-party.firebaseapp.com",
        databaseURL: "https://nesinsen-party-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "nesinsen-party",
        storageBucket: "nesinsen-party.firebasestorage.app",
        messagingSenderId: "516086422042",
        appId: "1:516086422042:web:018559934da6ffe3404fa3"
    };

    const RAW_WORDS_5 = [
        // A
        "ABİDE", "ABONE", "ACABA", "ACELE", "ACEMİ", "ACILI", "AÇLIK", "ADALE", "ADRES", "AFYON",
        "AHBAP", "AHENK", "AHLAK", "AHŞAP", "AİDAT", "AJANS", "AKICI", "AKRAN", "AKREP", "AKŞAM",
        "AKTİF", "AKTÖR", "ALARM", "ALBÜM", "ALÇAK", "ALENİ", "ALICI", "ALKOL", "ALMAN", "ALTIN",
        "AMBAR", "AMİGO", "AMPUL", "ANCAK", "ANİME", "ANKET", "ANLAM", "ANLIK", "ANTEN", "ANTİK",
        "APTAL", "ARABA", "ARACI", "ARAZİ", "ARIZA", "ARMUT", "ARŞİV", "ARTIK", "ARTIŞ", "ASABİ",
        "ASİST", "ASKER", "ASLAN", "ASTAR", "AŞAMA", "AŞURE", "ATAMA", "ATLET", "AVANS", "AVARE",
        "AVİZE", "AYGIR", "AYGIT", "AYLAK", "AYLIK", "AYRAN", "AYRIK", "AYRIM", "AZAMİ", "AZGIN",
        // B
        "BACAK", "BADEM", "BAGAJ", "BAĞCI", "BAĞIŞ", "BAĞLI", "BAHAR", "BAHÇE", "BAHİS", "BAKAN",
        "BAKIR", "BAKIŞ", "BAKLA", "BALIK", "BALON", "BALTA", "BAMYA", "BANKA", "BANYO", "BARAJ",
        "BARAK", "BARIŞ", "BASIN", "BASKI", "BASMA", "BAŞAK", "BAŞKA", "BAŞLI", "BATAK", "BATIK",
        "BAVUL", "BAYAN", "BAYAT", "BAYIR", "BEBEK", "BEDEL", "BEDEN", "BEKAR", "BEKÇİ", "BELGE",
        "BELKİ", "BELLİ", "BENİZ", "BERAT", "BESİN", "BESTE", "BEŞİK", "BETER", "BETON", "BEYAN",
        "BEYAZ", "BEYİN", "BIÇAK", "BİBER", "BİÇİM", "BİDON", "BİLET", "BİLGE", "BİLGİ", "BİLİM",
        "BİNEK", "BİRAZ", "BİREY", "BİRİM", "BİTKİ", "BİTİŞ", "BOĞAZ", "BOHÇA", "BOMBA", "BORSA",
        "BOYUT", "BOZUK", "BÖCEK", "BÖLGE", "BÖLÜM", "BÖREK", "BRANŞ", "BRONZ", "BUCAK", "BUÇUK",
        "BUHAR", "BUKET", "BULGU", "BULUT", "BURCU", "BURUN", "BUZLU", "BÜTÇE", "BÜTÜN", "BÜYÜK",
        // C - Ç
        "CADDE", "CAHİL", "CAMCI", "CAMİA", "CANAN", "CANLI", "CASUS", "CAZİP", "CEBİR", "CELSE",
        "CEMRE", "CEPHE", "CESET", "CESUR", "CEVAP", "CEVİZ", "CİDDİ", "CİĞER", "CİHAZ", "CİLVE",
        "CİMRİ", "CİVAR", "COŞKU", "CÜMLE", "CÜSSE", "ÇABUK", "ÇADIR", "ÇAĞRI", "ÇAKAL", "ÇAKIL",
        "ÇAKIR", "ÇAKMA", "ÇALGI", "ÇALIM", "ÇAMUR", "ÇANAK", "ÇANTA", "ÇAPUT", "ÇARIK", "ÇARPI",
        "ÇARŞI", "ÇATAL", "ÇATIK", "ÇAVUŞ", "ÇAYCI", "ÇAYIR", "ÇEHRE", "ÇEKİÇ", "ÇEKİM", "ÇEKİŞ",
        "ÇELİK", "ÇELME", "ÇEMEN", "ÇEREZ", "ÇEŞİT", "ÇEŞME", "ÇETİN", "ÇEVİK", "ÇEVRE", "ÇEYİZ",
        "ÇIĞIR", "ÇIKAR", "ÇIKIK", "ÇIKMA", "ÇINAR", "ÇIRAK", "ÇİÇEK", "ÇİFTE", "ÇİLEK", "ÇİMEN",
        "ÇİNKO", "ÇİROZ", "ÇİZGİ", "ÇİZİK", "ÇİZİM", "ÇİZME", "ÇOBAN", "ÇOCUK", "ÇOĞUL", "ÇOKÇA",
        "ÇOLAK", "ÇORAP", "ÇORBA", "ÇÖKÜŞ", "ÇÖREK", "ÇÖZÜM", "ÇUBUK", "ÇUKUR", "ÇUVAL", "ÇÜNKÜ",
        // D
        "DAĞCI", "DAHİL", "DAİMA", "DAİRE", "DAKİK", "DALAK", "DALGA", "DALIŞ", "DAMAK", "DAMAR",
        "DAMAT", "DAMGA", "DAMLA", "DARBE", "DAVAR", "DAVET", "DAYAK", "DEFNE", "DEĞER", "DEĞİL",
        "DEĞİM", "DEKAN", "DEKOR", "DELİK", "DELİL", "DEMET", "DEMİR", "DEMLİ", "DENEY", "DENGE",
        "DENİZ", "DERBİ", "DERGİ", "DERİN", "DERYA", "DESEN", "DESTE", "DETAY", "DEVAM", "DEVİR",
        "DEYİM", "DİBEK", "DİCLE", "DİKEN", "DİKEY", "DİKİŞ", "DİLEK", "DİLİM", "DİREK", "DİSKO",
        "DİŞÇİ", "DİŞLİ", "DİYAR", "DİYET", "DİZEL", "DİZGE", "DİZİN", "DOĞAL", "DOĞAN", "DOĞMA",
        "DOĞRU", "DOĞUM", "DOĞUŞ", "DOKUZ", "DOLAP", "DOLGU", "DOLMA", "DOMUZ", "DONUK", "DOSYA",
        "DOYUM", "DÖKÜM", "DÖNEM", "DÖNER", "DÖNÜŞ", "DÖŞEK", "DÖVİZ", "DÖVME", "DRAMA", "DUDAK",
        "DUMAN", "DURAK", "DURUM", "DUVAR", "DUYGU", "DUYUM", "DÜĞME", "DÜĞÜM", "DÜĞÜN", "DÜMEN",
        "DÜNYA", "DÜRÜM", "DÜŞES", "DÜŞÜK", "DÜŞÜŞ", "DÜZEN", "DÜZEY",
        // E
        "EBEDİ", "ECDAT", "EDEBİ", "EFEKT", "EFSUN", "EGZOZ", "EKİCİ", "EKLEM", "EKMEK", "EKRAN",
        "EKSEN", "EKSİK", "ELBET", "ELDEN", "ELEME", "ELMAS", "EMARE", "EMLAK", "EMSAL", "ENDER",
        "ENFES", "ENGEL", "ENGİN", "ENKAZ", "ENLEM", "ERBAŞ", "ERDEM", "ERGEN", "ERGİN", "ERİME",
        "ERKEK", "ERKEN", "ERKİN", "ERLİK", "ERZAK", "ESANS", "ESKİZ", "ESMER", "ESNAF", "ESNEK",
        "EŞARP", "EŞLİK", "EŞSİZ", "ETKEN", "ETKİN", "ETLİK", "ETRAF", "EVHAM", "EVLAT", "EVRAK",
        "EVREN", "EVRİM", "EYLEM", "EYLÜL", "EZBER", "EZGİN",
        // F
        "FACİA", "FAHİŞ", "FAİDE", "FAKİR", "FALAN", "FALEZ", "FANUS", "FARAŞ", "FASIL", "FATİH",
        "FAYDA", "FAZLA", "FECİR", "FELAH", "FENER", "FERAH", "FERDİ", "FESAT", "FETİH", "FEYİZ",
        "FIKRA", "FIRÇA", "FIRIN", "FIRKA", "FITIK", "FİDAN", "FİDYE", "FİGÜR", "FİKİR", "FİLİZ",
        "FİNAL", "FİRAR", "FİRMA", "FİSKE", "FİŞEK", "FİTİL", "FİTNE", "FİYAT", "FİZİK", "FLÖRT",
        "FOLYO", "FORMA", "FORUM", "FOSİL", "FUHUŞ",
        // G
        "GAFİL", "GALİP", "GALON", "GAMZE", "GARAJ", "GARİP", "GAZAP", "GAZEL", "GAZOZ", "GEÇEN",
        "GEÇER", "GEÇİM", "GEÇİŞ", "GEÇİT", "GEDİK", "GELEN", "GELİN", "GELİR", "GELİŞ", "GENEL",
        "GENİŞ", "GERGİ", "GEYİK", "GEZİŞ", "GİYİM", "GİZEM", "GİZLİ", "GOLCÜ", "GONCA", "GÖBEK",
        "GÖÇER", "GÖÇÜK", "GÖĞÜS", "GÖKÇE", "GÖLGE", "GÖNÜL", "GÖREV", "GÖRGÜ", "GÖRME", "GÖRÜŞ",
        "GÖVDE", "GÖZDE", "GÖZLÜ", "GURUR", "GÜBRE", "GÜÇLÜ", "GÜDÜM", "GÜFTE", "GÜLME", "GÜLÜŞ",
        "GÜMÜŞ", "GÜNAH", "GÜNCE", "GÜNEŞ", "GÜNEY", "GÜREŞ", "GÜVEN", "GÜZEL",
        // H
        "HABER", "HABİS", "HACİM", "HACİZ", "HADİS", "HAFIZ", "HAFİF", "HAFTA", "HAKEM", "HAKİM",
        "HAKLI", "HALAY", "HALEN", "HALİS", "HALKA", "HAMAK", "HAMAM", "HAMLE", "HAMUR", "HANCI",
        "HANDE", "HANGİ", "HANIM", "HAPİS", "HARAP", "HARBİ", "HAREM", "HARİÇ", "HASAR", "HASAT",
        "HASET", "HASIR", "HASIM", "HASTA", "HAŞİN", "HATIR", "HATİP", "HATTA", "HAVLU", "HAVUÇ",
        "HAVUZ", "HAYAL", "HAYAT", "HAYIR", "HAYLİ", "HAZAN", "HAZIR", "HAZİN", "HAZNE", "HEDEF",
        "HEKİM", "HELAL", "HELVA", "HEMEN", "HENÜZ", "HEPSİ", "HESAP", "HEVES", "HEYBE", "HEYET",
        "HIZIR", "HIZLI", "HİCAP", "HİCAZ", "HİLAF", "HİLAL", "HİNDİ", "HİSSE", "HİTAP", "HOKKA",
        "HOROZ", "HOŞAF", "HOŞÇA", "HUKUK", "HURDA", "HURMA", "HUSUS", "HUZUR", "HÜCRE", "HÜCUM",
        "HÜKÜM", "HÜNER", "HÜZÜN",
        // I - İ
        "IĞDIR", "ILGIN", "ILICA", "IRMAK", "ISLIK", "ISRAR", "ISSIZ", "İBARE", "İBLİS", "İBRET",
        "İÇERİ", "İÇLİK", "İÇSEL", "İÇTEN", "İDAME", "İDARE", "İDDİA", "İDEAL", "İFADE", "İFFET",
        "İFLAS", "İFTAR", "İHALE", "İHBAR", "İHLAL", "İHMAL", "İHSAN", "İHTAR", "İKLİM", "İKMAL",
        "İKRAM", "İKRAR", "İKSİR", "İLAVE", "İLERİ", "İLETİ", "İLHAM", "İLKEL", "İLLET", "İLMİK",
        "İMKAN", "İNANÇ", "İNCİR", "İNFAZ", "İNKAR", "İNSAF", "İNSAN", "İPLİK", "İPTAL", "İPUCU",
        "İRADE", "İRFAN", "İRONİ", "İSHAL", "İSKAN", "İSPAT", "İSRAF", "İSTEK", "İSTEM", "İSYAN",
        "İŞGAL", "İŞLEM", "İŞLEV", "İŞTAH", "İTAAT", "İTHAF", "İTHAL", "İTHAM", "İYİCE", "İZLEM",
        // J - K
        "JAPON", "JİLET", "JOKER", "KABAK", "KABAN", "KABİN", "KABİR", "KABLO", "KABUK", "KABUL",
        "KAÇAK", "KAÇIK", "KAÇIŞ", "KADAR", "KADEH", "KADEM", "KADER", "KADIN", "KADİM", "KADİR",
        "KADRO", "KAFES", "KAĞIT", "KAHIR", "KAHİN", "KAHVE", "KAİDE", "KAKAO", "KALAN", "KALAS",
        "KALAY", "KALÇA", "KALEM", "KALFA", "KALIN", "KALIP", "KALIŞ", "KAMÇI", "KAMER", "KAMIŞ",
        "KANAL", "KANAT", "KANCA", "KANIT", "KANUN", "KAPAK", "KAPAN", "KAPLI", "KAPMA", "KARAR",
        "KARGA", "KARGO", "KARIN", "KARIŞ", "KARMA", "KARNE", "KARŞI", "KASAP", "KASET", "KASIK",
        "KASIM", "KASIT", "KASKO", "KAŞAR", "KAŞIK", "KATAR", "KATIK", "KATIL", "KATİP", "KATKI",
        "KATLI", "KATMA", "KAVAK", "KAVAL", "KAVGA", "KAVİM", "KAVİS", "KAVUK", "KAVUN", "KAVUŞ",
        "KAYAK", "KAYGI", "KAYIK", "KAYIP", "KAYIŞ", "KAYIT", "KAYMA", "KAZAK", "KAZAN", "KAZIK",
        "KAZMA", "KEBAP", "KEDER", "KEFİL", "KEFİR", "KEKİK", "KELEK", "KEMAL", "KEMAN", "KEMER",
        "KEMİK", "KENAR", "KENDİ", "KENEF", "KEPÇE", "KEPEK", "KEREM", "KESAT", "KESİK", "KESİM",
        "KESİN", "KESİR", "KESKİ", "KEŞİF", "KEŞKE", "KETEN", "KEYİF", "KIDEM", "KILIÇ", "KILIF",
        "KILIK", "KIRIK", "KIRIM", "KIRMA", "KISAS", "KISIK", "KISIM", "KISIR", "KISIT", "KISMA",
        "KISMİ", "KISSA", "KIŞLA", "KIYAK", "KIYAM", "KIYAS", "KIYMA", "KIZAK", "KIZIK", "KIZIL",
        "KIZMA", "KİBAR", "KİBİR", "KİLER", "KİLİM", "KİLİS", "KİLİT", "KİMYA", "KİRAZ", "KİREÇ",
        "KİRİŞ", "KİRLİ", "KİRPİ", "KİTAP", "KİTLE", "KLİMA", "KOBAY", "KOÇAN", "KOKUŞ", "KOLAJ",
        "KOLAY", "KOLEJ", "KOLİK", "KOLON", "KOLYE", "KOMİK", "KOMŞU", "KOMUT", "KONAK", "KONDU",
        "KONİK", "KONUK", "KONUM", "KONUŞ", "KONUT", "KONYA", "KOPÇA", "KOPMA", "KOPUK", "KOPYA",
        "KORKU", "KORNA", "KORSE", "KORUK", "KOŞUL", "KOŞUM", "KOŞUŞ", "KOTON", "KOVAN", "KOYAK",
        "KOYUN", "KOZAK", "KÖFTE", "KÖHNE", "KÖKEN", "KÖKLÜ", "KÖMÜR", "KÖPEK", "KÖPRÜ", "KÖPÜK",
        "KÖRÜK", "KÖYLÜ", "KREDİ", "KREMA", "KROKİ", "KROŞE", "KUBBE", "KUCAK", "KUKLA", "KULAÇ",
        "KULAK", "KULİS", "KULÜP", "KUMAR", "KUMAŞ", "KUMRU", "KUPON", "KURAL", "KURAM", "KURGU",
        "KURMA", "KURNA", "KURUL", "KURUM", "KURUŞ", "KUSUR", "KUŞAK", "KUŞÇU", "KUŞKU", "KUTLU",
        "KUTUP", "KUZEY", "KÜÇÜK", "KÜFLÜ", "KÜFÜR", "KÜLAH", "KÜLÇE", "KÜLOT", "KÜMES", "KÜNYE",
        "KÜREK", "KÜRSÜ", "KÜSKÜ", "KÜSME", "KÜSÜR", "KÜTÜK",
        // L - M
        "LAÇKA", "LADİN", "LAKAP", "LAKİN", "LAMBA", "LANET", "LAZIM", "LEĞEN", "LEHÇE", "LEHİM",
        "LEVHA", "LEZİZ", "LİDER", "LİMAN", "LİMON", "LİSAN", "LİSTE", "LİTRE", "LOKAL", "LOKMA",
        "LOKUM", "LÖSEM", "LÜGAT", "LÜZUM", "MABET", "MACUN", "MADDE", "MADEM", "MADEN", "MAFYA",
        "MAHAL", "MAHİR", "MAHUR", "MAKAM", "MAKAS", "MAKET", "MAKRO", "MAKSİ", "MAKUL", "MALİK",
        "MALUM", "MAMUL", "MANAV", "MANDA", "MANGA", "MANİA", "MANTI", "MANTO", "MARAZ", "MARKA",
        "MARTI", "MARUL", "MASAJ", "MASAL", "MASKE", "MASUM", "MATEM", "MAYIN", "MAYIS", "MAZOT",
        "MEBUS", "MECAL", "MECAZ", "MEDYA", "MEĞER", "MEKAN", "MEKİK", "MELEK", "MELEZ", "MEMUR",
        "MERAK", "MERCİ", "MERİH", "MERMİ", "MESAİ", "MESAJ", "MESEL", "MEŞİN", "MEŞRU", "METAL",
        "METİN", "METOT", "METRO", "MEVKİ", "MEYVE", "MEZAR", "MEZAT", "MEZUN", "MISIR", "MISRA",
        "MİDYE", "MİKRO", "MİLAT", "MİLLİ", "MİMAR", "MİMİK", "MİNİK", "MİRAS", "MİSAL", "MİZAH",
        "MİZAN", "MOBİL", "MODEL", "MODEM", "MONTE", "MORAL", "MORUK", "MOTEL", "MOTİF", "MOTOR",
        "MUCİP", "MUCİT", "MUĞLA", "MUHİT", "MUKİM", "MUMCU", "MUMYA", "MURAT", "MUSKA", "MUTLU",
        "MUZİP", "MÜBAH", "MÜDÜR", "MÜHİM", "MÜHÜR", "MÜJDE", "MÜMİN", "MÜZİK",
        // N - O - Ö
        "NABIZ", "NADİR", "NAĞME", "NAKİL", "NAKİT", "NAKIŞ", "NALAN", "NAMAZ", "NAMLU", "NAMUS",
        "NARİN", "NASIL", "NASİP", "NAZAR", "NAZİK", "NAZLI", "NEDEN", "NEFES", "NEFİS", "NEHİR",
        "NEMLİ", "NESİL", "NESNE", "NEZİH", "NEZLE", "NİÇİN", "NİFAK", "NİHAİ", "NİKAH", "NİKEL",
        "NİMET", "NİNNİ", "NİSAN", "NİŞAN", "NİTEL", "NİYET", "NİZAM", "NODÜL", "NOKTA", "NOTER",
        "NÖBET", "NÜANS", "NÜFUS", "NÜFUZ", "NÜKTE", "OBRUK", "ODACI", "OĞLAK", "OĞLAN", "OKTAV",
        "OKUMA", "OLASI", "OLGUN", "OLMAK", "OMLET", "ONLUK", "OPTİK", "ORADA", "ORALI", "ORGAN",
        "ORMAN", "ORTAK", "ORTAM", "OTLAK", "OYALI", "OYMAK", "OYNAK", "ÖDEME", "ÖDÜNÇ", "ÖĞLEN",
        "ÖKSÜZ", "ÖLÇEK", "ÖLÇÜM", "ÖNDER", "ÖNERİ", "ÖNLEM", "ÖNLÜK", "ÖRDEK", "ÖRGÜT", "ÖRNEK",
        "ÖRTÜŞ", "ÖVÜNÇ", "ÖZDEŞ", "ÖZGÜN", "ÖZGÜR", "ÖZLEM", "ÖZLÜK",
        // P - R
        "PAGAN", "PAKET", "PALET", "PALTO", "PAMUK", "PANEL", "PANİK", "PAPAZ", "PARÇA", "PARKA",
        "PARKE", "PARTİ", "PASAK", "PASİF", "PASLI", "PASTA", "PATEN", "PATİK", "PAYDA", "PAZAR",
        "PEDAL", "PEKİN", "PELİN", "PELÜŞ", "PEMBE", "PENÇE", "PERDE", "PERUK", "PEŞİN", "PETEK",
        "PINAR", "PİLAV", "PİLİÇ", "PİLOT", "PİPET", "PİŞİK", "PİYAZ", "PİYON", "PİZZA", "PLAKA",
        "PLAZA", "POLAR", "POLİS", "POMPA", "POSTA", "POŞET", "PRENS", "PROJE", "PROVA", "PUDRA",
        "PUNTO", "PUSAT", "PÜRÜZ", "RADAR", "RADYO", "RAHAT", "RAHİM", "RAHİP", "RAKAM", "RAKET",
        "RAKİP", "RAKUN", "RAMAK", "RAMPA", "RANZA", "RAPOR", "RASAT", "RAYİÇ", "REÇEL", "REFAH",
        "REHİN", "REJİM", "REKOR", "RENDE", "RESİM", "RESMİ", "REŞİT", "REVİR", "REZİL", "RİTİM",
        "ROBOT", "ROKET", "ROMAN", "RÖTAR", "RUMUZ", "RÜTBE",
        // S - Ş
        "SABAH", "SABIK", "SABIR", "SABİT", "SABUN", "SAÇAK", "SAÇIK", "SAÇLI", "SAÇMA", "SADAK",
        "SADIK", "SAFHA", "SAFİR", "SAFRA", "SAĞCI", "SAĞIM", "SAĞIR", "SAHAF", "SAHAN", "SAHİP",
        "SAHNE", "SAHTE", "SAHUR", "SAKAL", "SAKAR", "SAKAT", "SAKİN", "SAKIZ", "SAKLI", "SALAK",
        "SALAM", "SALAŞ", "SALÇA", "SALGI", "SALİM", "SALON", "SALVO", "SAMAN", "SAMİM", "SANAL",
        "SANAT", "SANCI", "SANIK", "SANKİ", "SANMA", "SAPAN", "SAPIK", "SAPMA", "SARAÇ", "SARAY",
        "SARGI", "SARIK", "SARIM", "SARIŞ", "SARMA", "SATEN", "SATIR", "SATIŞ", "SATMA", "SAVAŞ",
        "SAVCI", "SAVMA", "SAYAÇ", "SAYFA", "SAYGI", "SAYIM", "SAYIN", "SAYIŞ", "SAYMA", "SAZAN",
        "SEANS", "SEBEP", "SEBİL", "SEBZE", "SEÇİM", "SEÇKİ", "SEÇME", "SEDEF", "SEDİR", "SEFER",
        "SEFİL", "SEFİR", "SEHER", "SEHPA", "SEKİZ", "SEKME", "SELAM", "SELİM", "SEMER", "SEMİH",
        "SENET", "SEPET", "SERAP", "SERÇE", "SERGİ", "SERİM", "SERİN", "SERME", "SERVİ", "SESLİ",
        "SEVAP", "SEVDA", "SEVGİ", "SEVİM", "SEVME", "SEYİR", "SEYİS", "SEZGİ", "SEZME", "SEZON",
        "SICAK", "SIÇAN", "SIFAT", "SIFIR", "SIĞIR", "SIKÇA", "SIKIM", "SIKMA", "SINAV", "SINIF",
        "SINIR", "SIRAT", "SIRÇA", "SIRIK", "SIRLI", "SIRMA", "SIVIK", "SIZMA", "SİCİL", "SİHİR",
        "SİKKE", "SİLAH", "SİLGİ", "SİLİK", "SİLME", "SİMAV", "SİMGE", "SİMİT", "SİNEK", "SİNİR",
        "SİNME", "SİNSİ", "SİPER", "SİREN", "SİRKE", "SİTEM", "SİVİL", "SİVRİ", "SİYAH", "SOFRA",
        "SOĞAN", "SOĞUK", "SOKAK", "SOKET", "SOKMA", "SOLAK", "SOLCU", "SOLMA", "SOLUK", "SOMON",
        "SOMUN", "SOMUT", "SONRA", "SONUÇ", "SORGU", "SORMA", "SORUN", "SOSİS", "SOYLU", "SOYMA",
        "SOYUT", "SÖĞÜT", "SÖKÜK", "SÖKÜM", "SÖNME", "SÖNÜK", "SÖYLE", "SÖZCÜ", "SÖZLÜ", "STANT",
        "STATÜ", "STRES", "SUBAY", "SUCUK", "SUÇLU", "SUFLE", "SULAK", "SUNAK", "SUNMA", "SUNUM",
        "SURAT", "SURET", "SUSAM", "SUSMA", "SÜPER", "SÜRAT", "SÜREÇ", "SÜREK", "SÜRGÜ", "SÜRME",
        "SÜRÜM", "SÜSLÜ", "SÜTÇÜ", "SÜTLÜ", "SÜTUN", "SÜZME", "ŞAFAK", "ŞAHİN", "ŞAHIS", "ŞAHİT",
        "ŞAİBE", "ŞAKAK", "ŞAMAR", "ŞAPKA", "ŞARAP", "ŞARKI", "ŞAŞMA", "ŞAYET", "ŞEHİR", "ŞEHİT",
        "ŞEKER", "ŞEKİL", "ŞENLİ", "ŞEREF", "ŞERİT", "ŞIMAR", "ŞİFRE", "ŞİMDİ", "ŞİRİN", "ŞİŞKO",
        "ŞİŞME", "ŞÖLEN", "ŞUBAT", "ŞÜKRÜ", "ŞÜPHE",
        // T - U - Ü
        "TABAK", "TABAN", "TABİİ", "TABİP", "TABLO", "TABUR", "TABUT", "TACİR", "TACİZ", "TAÇLI",
        "TADIM", "TAFRA", "TAHIL", "TAHİN", "TAHTA", "TAKAS", "TAKAT", "TAKIM", "TAKİP", "TAKKE",
        "TAKLA", "TAKMA", "TAKSİ", "TALAN", "TALEP", "TALİH", "TALİM", "TALİP", "TAMAM", "TAMİR",
        "TANIK", "TANIM", "TANIŞ", "TANRI", "TAPMA", "TARAF", "TARAK", "TARIM", "TARİF", "TARİH",
        "TARLA", "TARTI", "TASMA", "TAŞIT", "TAŞLI", "TAŞMA", "TAŞRA", "TATAR", "TATİL", "TATLI",
        "TAVAN", "TAVIR", "TAVİZ", "TAVLA", "TAVUK", "TAYFA", "TAYİN", "TEBAA", "TECİL", "TEĞET",
        "TEHİR", "TEKEL", "TEKER", "TEKİL", "TEKİN", "TEKİR", "TEKME", "TEKNE", "TELAŞ", "TELEF",
        "TELİF", "TELVE", "TEMAS", "TEMEL", "TEMİN", "TEMİZ", "TEMPO", "TENHA", "TENİS", "TENTE",
        "TEORİ", "TEPKİ", "TEPME", "TEPSİ", "TERAS", "TEREK", "TERİM", "TERLİ", "TERÖR", "TERZİ",
        "TESİR", "TESİS", "TESTİ", "TETİK", "TEVBE", "TEYİT", "TEYZE", "TEZAT", "TIBBİ", "TIKAÇ",
        "TIKIR", "TIKMA", "TIMAR", "TİFÜS", "TİLKİ", "TİNER", "TİPİK", "TİRAJ", "TİRİT", "TİTRE",
        "TOHUM", "TOKAT", "TOLGA", "TOMAR", "TONAJ", "TONİK", "TOPAÇ", "TOPAK", "TOPAL", "TOPLU",
        "TOPUK", "TORBA", "TORNA", "TORTU", "TORUN", "TOTAL", "TOZLU", "TÖREN", "TÖRPÜ", "TRAFO",
        "TRİKO", "TUFAN", "TUGAY", "TUĞLA", "TUHAF", "TULUM", "TURBA", "TURNA", "TURŞU", "TURTA",
        "TUTAK", "TUTAM", "TUTAR", "TUTKU", "TUTMA", "TUTUK", "TUTUM", "TUTUŞ", "TUVAL", "TUZAK",
        "TUZCU", "TUZLA", "TUZLU", "TÜMÖR", "TÜNEL", "TÜPLÜ", "TÜREM", "TÜREV", "TÜRKÜ", "TÜRLÜ",
        "TÜTSÜ", "TÜTÜN", "TÜZEL", "TÜZÜK", "UCUBE", "UÇMAK", "UÇSUZ", "UĞRAK", "UĞRAŞ", "UKALA",
        "UMMAK", "UMUMİ", "UNSUR", "UNVAN", "URBAN", "USANÇ", "UTANÇ", "UYARI", "UYGAR", "UYGUN",
        "UYMAK", "UYRUK", "UYSAL", "UZAMA", "UZMAN", "ÜCRET", "ÜÇGEN", "ÜÇLÜK", "ÜLKER", "ÜREME",
        "ÜRGÜP", "ÜRKEK", "ÜRKME", "ÜSTAT", "ÜSTEL", "ÜSTÜN", "ÜŞÜME", "ÜTÜCÜ", "ÜZGÜN", "ÜZMEK",
        "ÜZÜCÜ",
        // V - Y - Z
        "VAGON", "VAHİM", "VAHİY", "VAHŞİ", "VAKAR", "VAKIF", "VAKİT", "VAKUM", "VALİZ", "VAPUR",
        "VARAK", "VARIŞ", "VARİL", "VARİS", "VARMA", "VAROŞ", "VASAT", "VASIF", "VATAN", "VATKA",
        "VEBAL", "VECİZ", "VEFAT", "VEHİM", "VEKİL", "VEREM", "VERGİ", "VERİM", "VERME", "VEZİN",
        "VEZİR", "VİDEO", "VİLLA", "VİRAJ", "VİRÜS", "VİSAL", "VİŞNE", "VİTES", "VİYOL", "VOKAL",
        "VOLTA", "VURGU", "VURMA", "VURUŞ", "VÜCUT", "YABAN", "YAĞCI", "YAĞIŞ", "YAĞLI", "YAĞMA",
        "YAHNİ", "YAKIN", "YAKIŞ", "YAKIT", "YAKMA", "YAKUT", "YALAN", "YALIM", "YALIN", "YALIZ",
        "YAMAÇ", "YAMAN", "YAMUK", "YANAK", "YANAL", "YANIK", "YANIT", "YANKI", "YANLI", "YANMA",
        "YAPAY", "YAPIK", "YAPIM", "YAPIŞ", "YAPIT", "YAPMA", "YARAR", "YAREN", "YARGI", "YARIK",
        "YARIM", "YARIN", "YARIŞ", "YARMA", "YASAK", "YASAL", "YASİN", "YASLI", "YASSI", "YAŞAM",
        "YAŞIT", "YAŞLI", "YATAK", "YATAY", "YATIK", "YATIM", "YATIŞ", "YATMA", "YAVAN", "YAVAŞ",
        "YAVER", "YAVRU", "YAYIK", "YAYIM", "YAYIN", "YAYLA", "YAYLI", "YAYMA", "YAZAR", "YAZGI",
        "YAZIK", "YAZIM", "YAZIN", "YAZIŞ", "YAZIT", "YAZMA", "YEDEK", "YEĞEN", "YELEK", "YELİN",
        "YEMEK", "YEMİN", "YEMİŞ", "YENGE", "YENGİ", "YENİK", "YENME", "YEREL", "YERLİ", "YERME",
        "YEŞİL", "YETER", "YETİM", "YETKİ", "YETME", "YIĞIN", "YIĞMA", "YIKIK", "YIKIM", "YIKIŞ",
        "YIKMA", "YILAN", "YILGI", "YILMA", "YİRMİ", "YİTİK", "YİTİM", "YİTME", "YOBAZ", "YOĞUN",
        "YOKSA", "YOKUŞ", "YOLCU", "YOLMA", "YONCA", "YONGA", "YORMA", "YORTU", "YORUM", "YOSUN",
        "YÖNLÜ", "YÖRÜK", "YUDUM", "YUFKA", "YUMRU", "YUMUK", "YUNAN", "YUNUS", "YÜCEL", "YÜKLÜ",
        "YÜREK", "YÜRÜK", "YÜZDE", "YÜZER", "YÜZEY", "YÜZME", "YÜZÜK", "ZABIT", "ZAFER", "ZAHİR",
        "ZALİM", "ZAMAN", "ZAMİR", "ZAMLI", "ZANLI", "ZARAR", "ZARİF", "ZATEN", "ZAYIF", "ZEBRA",
        "ZEHİR", "ZEKAT", "ZEMİN", "ZERRE", "ZEVCE", "ZIMBA", "ZIPIR", "ZIRVA", "ZİFİR", "ZİHİN",
        "ZİKİR", "ZİNDE", "ZİRAİ", "ZİRVE", "ZİYAN", "ZORBA", "ZORLA", "ZORLU", "ZUHUR", "ZULÜM",
        "ZÜMRE"
    ];

    const RAW_WORDS_6 = [
        "ADALET", "AVUKAT", "DEFTER", "SÖZLÜK", "KARTAL", "ŞİMŞEK", "YAĞMUR", "RÜZGAR", "TOPRAK",
        "YAPRAK", "BAHÇE", "BALKON", "MUTFAK", "YASTIK", "YORGAN", "KOLTUK", "TERLİK", "GÖMLEK",
        "PANTOL", "KRAVAT", "ÇORAP", "ELDİVEN", "GÖZLÜK", "BERBER", "ECZANE", "HASTANE", "DOKTOR",
        "REÇETE", "TABLET", "KAMERA", "SİNEMA", "TİYATRO", "KONSER", "KÜLTÜR", "MANTIK", "SİSTEM",
        "BELLEK", "SUNUCU", "ZAMANL", "KAVRAM", "KELİME", "HARFLİ", "OYUNCU", "TELSİZ", "DÜELLO",
        "MERKEZ", "SAHİBİ", "SİLAHLI", "GÜVENL", "ÖĞRENC", "FAKÜLT", "BÖLÜML", "KANUNU", "CEZASI",
        "SÖZLEŞ", "KARARI", "DİLEKÇ", "MAHKEM", "HAKİML", "SAVCIL", "TANIKL", "DENİZL", "PAMUKK",
        "KALKAN", "KARTON", "KAVANO", "KAZANÇ", "KELEBE", "KERVAN", "KILAVU", "KIRMIZ", "KISMET",
        "KİTAPÇ", "KLAVYE", "KORSAN", "KÖPRÜL", "KULLAN", "KURŞUN", "KUYMAK", "LİMANL", "MANGAL",
        "MASRAF", "MEKTUP", "MİSAFİ", "MONİTÖ", "MÜZİSY", "NUMARA", "OKULLU", "OTOBÜS", "ÖĞRETM",
        "PAKETL", "PANDEM", "PARMAK", "PASAP", "PATRON", "PENCERE", "PİKNİK", "PLAKET", "POSTAC",
        "PROGRAM", "PROSES", "PUANLI", "RADYAT", "RAMPAS", "REHBER", "RESİML", "RİSKLİ", "RÖPORT",
        "SAATÇİ", "SAHİL", "SALATA", "SANDAL", "SANİYE", "SARAYL", "SATRAN", "SAVUNM", "SEÇMEN",
        "SEMBOL", "SENARY", "SERVİS", "SEVİML", "SİGORT", "SİHİR", "SİLAH", "SİMETR", "SİNİRL",
        "SİPARİ", "SİSTEM", "SİYASE", "SOHBET", "SOKAKL", "SOLUNU", "SORUML", "SOSYAL", "SÖYLEM",
        "SPORCU", "STADYO", "SÜREKL", "SÜRÜCÜ", "ŞAMPİY", "ŞANTİY", "ŞARKIC", "ŞEHİRL", "ŞEKERL",
        "ŞEMSİY", "ŞİFAHİ", "ŞİFREC", "ŞİMDİK", "ŞOFÖRL", "TABELA", "TAHMİN", "TAKSİT", "TALİMA",
        "TAMAML", "TANIMI", "TARİHİ", "TASARI", "TATBİK", "TAVSİY", "TEBRİK", "TEHLİK", "TEKNİK",
        "TELEFO", "TEMELİ", "TEMSİL", "TENİSÇ", "TERBİY", "TERCİH", "TERMİN", "TERÖRS", "TESLİM",
        "TESTLİ", "TEŞEKK", "TİCARİ", "TİTREŞ", "TOPLAM", "TOPLUM", "TORUNL", "TRANSF", "TRİBÜN",
        "TUFANL", "TURİST", "TÜKETİ", "TÜRKÇE", "TÜRKİY", "TÜTÜNC", "UÇUŞLU", "UĞURLU", "ULUSAL",
        "UMUTLU", "UNUTMA", "UYDUCU", "UYGULA", "UYKULU", "UZAYLI", "ÜLKECE", "ÜRETİM", "ÜŞÜMEK",
        "ÜZÜMLÜ", "VADİDE", "VAKİTL", "VALİZL", "VAPURL", "VARLIK", "VASITA", "VATANİ", "VEFAKL",
        "VERİML", "VİCDAN", "VİDEOL", "VİLLAL", "VİRÜSL", "VİTESL", "VOLKAN", "YABANC", "YAĞMUR",
        "YAKINL", "YALNIZ", "YANGIN", "YAPIMC", "YARALI", "YARGIÇ", "YARIŞM", "YASAMA", "YAŞAML",
        "YATAKL", "YAVAŞÇ", "YAZICI", "YAZILI", "YEDEKÇ", "YEMEKÇ", "YENİCİ", "YERELC", "YEŞİLL",
        "YETKİL", "YIKICI", "YILDIR", "YİRMİL", "YOĞURT", "YOLCUL", "YORUCU", "YÖNETM", "YÜCELE",
        "YÜREKL", "YÜRÜYÜ", "YÜZDEL", "YÜZÜCÜ", "ZABITA", "ZAFERL", "ZAMANL", "ZARARL", "ZAVALL",
        "ZEBRAL", "ZEKİCE", "ZENGİN", "ZEYTİN", "ZİHİN", "ZİNCİR", "ZİRVED", "ZORUNL"
    ];

    const RAW_WORDS_7 = [
        "İSTANBUL", "DENİZLİ", "MAHKEME", "ÖĞRENCİ", "YAZILIM", "DONANIM", "İŞLEMCİ", "SUNUCU",
        "SİGORTA", "TAZMİNAT", "SÖZLEŞME", "DİLEKÇE", "MÜVEKKİL", "İSTİNAF", "TEMYİZ", "BİLİRKİŞİ",
        "TELEFON", "KLAVYE", "KULAKLIK", "BATARYA", "MİKROFON", "HOPARLÖR", "BUZDOLABI", "ÇAMAŞIR",
        "BULAŞIK", "SÜPÜRGE", "KALORİFER", "ŞEMSİYE", "AYAKKABI", "PANTOLON", "KÜTÜPHANE", "FAKÜLTE",
        "ÜNİVERS", "KANTİNCİ", "YEMEKHANE", "KAHVALTI", "KARANLIK", "AYDINLIK", "GÖKKUŞAĞI", "YANARDAĞ",
        "OKYANUS", "ASTRONOT", "TELESKOP", "MİKROSKOP", "AMBULANS", "ECZACILIK", "ADALETLİ", "AVUKATLIK",
        "BAHÇELİ", "BALKONLU", "MUTFAKLI", "YASTIKLI", "YORGANLI", "KOLTUKLU", "GÖMLEKLİ", "GÖZLÜKLÜ",
        "BERBERLİ", "DOKTORLU", "KAMERALI", "SİNEMALI", "TİYATROL", "KONSERLİ", "KÜLTÜRLÜ", "MANTIKLI",
        "SİSTEMLİ", "BELLEKLİ", "SUNUCULU", "ZAMANLI", "KAVRAMLI", "KELİMELİ", "OYUNCULU", "TELSİZLİ",
        "DÜELLOLU", "MERKEZLİ", "SAHİPLİK", "GÜVENLİK", "ÖĞRETİM", "KANUNSUZ", "CEZASIZ", "KARARSIZ",
        "TANIKLIK", "PAMUKKALE", "KALKANLI", "KARTONLU", "KAVANOZ", "KAZANÇLI", "KELEBEK", "KERVANLI",
        "KILAVUZ", "KIRMIZI", "KISMETLİ", "KİTAPLI", "KORSANLI", "KÖPRÜLÜ", "KURŞUNLU", "LİMANLI",
        "MANGALLI", "MASRAFLI", "MEKTUPLU", "MİSAFİR", "MONİTÖR", "MÜZİSYEN", "NUMARALI", "OTOBÜSLÜ",
        "PAKETLİ", "PARMAKLI", "PASAPORT", "PATRONLU", "PENCERE", "PİKNİKLİ", "PLAKETLİ", "POSTACI",
        "PROGRAM", "PUANLI", "REHBERLİ", "RESİMLİ", "RİSKLİ", "SAATÇİLİK", "SAHİLLİ", "SALATALI",
        "SANDALLI", "SANİYELİ", "SARAYLI", "SATRANÇ", "SAVUNMA", "SEÇMENLİ", "SEMBOLİK", "SENARYO",
        "SERVİSLİ", "SEVİMLİ", "SİGORTA", "SİHİRLİ", "SİLAHLI", "SİMETRİ", "SİNİRLİ", "SİPARİŞ",
        "SİYASET", "SOHBETLİ", "SOKAKLI", "SORUMLU", "SOSYALLİ", "SÖYLEMLİ", "SPORCULU", "STADYUM",
        "SÜREKLİ", "SÜRÜCÜLÜ", "ŞAMPİYON", "ŞANTİYE", "ŞARKICI", "ŞEHİRLİ", "ŞEKERLİ", "ŞİFRECİ",
        "ŞOFÖRLÜ", "TABELALI", "TAHMİNLİ", "TAKSİTLİ", "TALİMAT", "TANIMLI", "TARİHLİ", "TASARIM",
        "TAVSİYE", "TEBRİKLİ", "TEHLİKE", "TEKNİKLİ", "TEMSİLCİ", "TERBİYE", "TERCİHLİ", "TESLİMLİ",
        "TEŞEKKÜR", "TİCARETLİ", "TİTREŞİM", "TOPLAMLI", "TOPLUMLU", "TORUNLU", "TRANSİT", "TRİBÜNLÜ",
        "TUFANLI", "TURİSTLİ", "TÜKETİCİ", "TÜRKÇELİ", "TÜRKİYELİ", "UÇUŞLU", "UĞURLU", "ULUSALLI",
        "UMUTLULUK", "UYGULAMA", "UYKULUK", "UZAYLILAR", "ÜRETİMLİ", "ÜZÜMLÜLÜK", "VADİDEKİ", "VALİZLİ",
        "VAPURLU", "VARLIKLI", "VASITACI", "VERİMLİ", "VİCDANLI", "VİDEOLU", "VİLLALI", "VOLKANİK",
        "YABANCI", "YAKINLIK", "YALNIZCA", "YANGINLI", "YAPIMCI", "YARALILAR", "YARGIÇLI", "YARIŞMA",
        "YASAMALI", "YAŞAMLIK", "YATAKLI", "YAVAŞLIK", "YAZICILI", "YAZILIMCI", "YEDEKÇİ", "YEMEKÇİ",
        "YENİCİLİK", "YERELCİ", "YEŞİLLİK", "YETKİLİ", "YIKICILIK", "YILDIRIM", "YİRMİLİK", "YOĞURTLU",
        "YOLCULUK", "YORUCULUK", "YÖNETİM", "YÜCELİK", "YÜREKLİ", "YÜRÜYÜŞ", "YÜZDELİK", "YÜZÜCÜLÜ",
        "ZABITALI", "ZAFERLİK", "ZAMANLIK", "ZARARLIK", "ZAVALLI", "ZEKİCE", "ZENGİNLİK", "ZEYTİNLİ",
        "ZİHİNLİK", "ZİNCİRLİ", "ZİRVEDEKİ", "ZORUNLUL"
    ];

    const BLOCKED_NICK_WORDS = [
        "amk", "aq", "mk", "oç", "oc", "orospu", "piç", "pic", "sik", "siker", "sikiş", "sikis",
        "siktir", "yarrak", "yarak", "taşak", "tasak", "daşak", "dasak", "got", "göt", "götveren",
        "gotveren", "ibne", "puşt", "pust", "pezevenk", "kahpe", "kaltak", "sürtük", "surtuk",
        "fahişe", "fahise", "şerefsiz", "serefsiz", "haysiyetsiz", "namussuz", "dalyarak", "dangalak",
        "salak", "aptal", "gerizekalı", "gerizekali", "mal", "ezik", "sığır", "sigir", "öküz", "okuz",
        "kancık", "kancik", "meme", "amcık", "amcik", "sikim", "sikeyim", "sokarım", "sokarim",
        "koyim", "koyayım", "koyayim", "ananı", "anani", "bacını", "bacini", "avradını", "avradini",
        "fuck", "shit", "bitch", "asshole", "bastard", "dick", "pussy", "whore", "slut"
    ];

    function buildWordPool(rawList, expectedLength) {
        return Array.from(
            new Set(
                (rawList || [])
                    .map((w) => String(w || "").trim().toLocaleUpperCase("tr-TR"))
                    .filter((w) => new RegExp(`^[A-ZÇĞİÖŞÜ]{${expectedLength}}$`).test(w))
            )
        );
    }

    const WORD_POOLS = {
        5: buildWordPool(RAW_WORDS_5, 5),
        6: buildWordPool(RAW_WORDS_6, 6),
        7: buildWordPool(RAW_WORDS_7, 7)
    };

    const WORDS = WORD_POOLS[5];

    const KEYBOARD_ROWS = [
        ["E", "R", "T", "Y", "U", "I", "O", "P", "Ğ", "Ü"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ş", "İ"],
        ["ENTER", "Z", "C", "V", "B", "N", "M", "Ö", "Ç", "SİL"]
    ];

    function escapeHtml(str) {
        return String(str || "").replace(/[&<>"']/g, (m) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[m]));
    }

    function normalizeForProfanityCheck(raw) {
        const map = {
            "0": "o",
            "1": "i",
            "!": "i",
            "3": "e",
            "4": "a",
            "@": "a",
            "5": "s",
            "$": "s",
            "7": "t",
            "8": "b",
            "ç": "c",
            "ğ": "g",
            "ı": "i",
            "i̇": "i",
            "ö": "o",
            "ş": "s",
            "ü": "u"
        };
        const lower = String(raw || "").toLocaleLowerCase("tr-TR");
        let replaced = "";
        for (const ch of lower) {
            replaced += Object.prototype.hasOwnProperty.call(map, ch) ? map[ch] : ch;
        }
        const compact = replaced.replace(/[^a-z]/g, "");
        const collapsed = compact.replace(/(.)\1+/g, "$1");
        return { compact, collapsed };
    }

    function nickDedupeKey(rawNick) {
        return normalizeForProfanityCheck(rawNick).compact || String(rawNick || "").trim().toLocaleLowerCase("tr-TR");
    }

    function isBetterScore(candidate, existing) {
        if (!existing) return true;
        if (candidate.attempts !== existing.attempts) {
            return candidate.attempts < existing.attempts;
        }
        if (candidate.seconds !== existing.seconds) {
            return candidate.seconds < existing.seconds;
        }
        return (candidate.createdAt || 0) < (existing.createdAt || 0);
    }

    function validateNickname(rawNick) {
        const cleaned = String(rawNick || "").trim().replace(/\s+/g, " ");
        if (!cleaned) {
            return { valid: false, message: "Lütfen bir nickname gir." };
        }
        if (cleaned.length < 2) {
            return { valid: false, message: "Nickname en az 2 karakter olmalı." };
        }
        if (cleaned.length > 15) {
            return { valid: false, message: "Nickname en fazla 15 karakter olabilir." };
        }
        if (!/^[a-zA-ZçğıöşüÇĞİÖŞÜ0-9_.\- ]+$/.test(cleaned)) {
            return { valid: false, message: "Nickname yalnızca harf, rakam, _ . - ve boşluk içerebilir." };
        }

        const { compact, collapsed } = normalizeForProfanityCheck(cleaned);
        const isBlocked = BLOCKED_NICK_WORDS.some((bad) => {
            const normBad = normalizeForProfanityCheck(bad).collapsed;
            if (!normBad) return false;
            return compact.includes(normBad) || collapsed.includes(normBad);
        });

        if (isBlocked) {
            return { valid: false, message: "Bu nickname uygunsuz ifade içeriyor, başka bir nick seç." };
        }

        return { valid: true, value: cleaned };
    }

    class NesinsenWordle {
        constructor() {
            this.modal = document.getElementById("wordleModal");
            this.openBtn = document.getElementById("openWordleBtn");
            this.closeBtn = document.getElementById("closeWordleBtn");
            this.boardEl = document.getElementById("wordleBoard");
            this.keyboardEl = document.getElementById("wordleKeyboard");
            this.statusEl = document.getElementById("wordleStatusMsg");
            this.shareBar = document.getElementById("wordleShareBar");
            this.btnDaily = document.getElementById("btnWordleDaily");
            this.btnUnlimited = document.getElementById("btnWordleUnlimited");
            this.btnShare = document.getElementById("btnWordleShare");
            this.btnNext = document.getElementById("btnWordleNext");

            this.nickBox = document.getElementById("wordleNickBox");
            this.nickInput = document.getElementById("wordleNickInput");
            this.saveNickBtn = document.getElementById("wordleSaveNickBtn");
            this.nickFeedback = document.getElementById("wordleNickFeedback");
            this.top3ListEl = document.getElementById("wordleTop3List");
            this.lbDateBadge = document.getElementById("wordleLbDateBadge");

            if (!this.modal || !this.openBtn) return;

            this.maxAttempts = 6;
            this.wordLength = 5;
            this.unlimitedLength = 5;
            this.mode = "daily";
            this.evaluationsHistory = [];
            this.dailyStartTime = null;
            this.dailyElapsedSeconds = 0;
            this.dailyLockedToday = false;
            this.dailyScoreSaved = false;
            this.isSavingNick = false;

            this.db = null;
            this.subscribedDateKey = null;
            this.leaderboardRef = null;
            this.leaderboardListener = null;
            this.remoteEntries = [];

            this.ensureLengthSelector();
            this.initFirebaseLeaderboard();
            this.bindEvents();
            this.renderLeaderboard();
            this.initGame("daily", 5);
        }

        initFirebaseLeaderboard() {
            try {
                if (typeof firebase === "undefined") return;
                if (!firebase.apps.length) {
                    firebase.initializeApp(FIREBASE_CONFIG);
                }
                this.db = firebase.database();
                this.subscribeToTodayLeaderboard();
            } catch (_) {
                this.db = null;
            }
        }

        subscribeToTodayLeaderboard() {
            const todayKey = this.getTodayKey();
            if (!this.db) {
                this.renderLeaderboard();
                return;
            }
            if (this.subscribedDateKey === todayKey && this.leaderboardRef) return;

            if (this.leaderboardRef && this.leaderboardListener) {
                this.leaderboardRef.off("value", this.leaderboardListener);
            }

            this.subscribedDateKey = todayKey;
            this.leaderboardRef = this.db.ref(`wordleDailyLeaderboard/${todayKey}`);
            this.leaderboardListener = (snap) => {
                const list = [];
                if (snap && snap.exists()) {
                    snap.forEach((child) => {
                        const val = child.val();
                        if (val && val.nickname && Boolean(val.won)) {
                            list.push({
                                id: child.key,
                                nickname: String(val.nickname),
                                won: true,
                                attempts: Number(val.attempts || 6),
                                seconds: Number(val.seconds || 1),
                                createdAt: Number(val.createdAt || 0)
                            });
                        }
                    });
                }
                this.remoteEntries = list;
                this.renderLeaderboard();
            };

            this.leaderboardRef.on("value", this.leaderboardListener);
        }

        ensureLengthSelector() {
            const selector = document.getElementById("wordleLenSelector");
            if (!selector) return;

            selector.querySelectorAll("[data-wlen]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const chosenLen = Number(btn.dataset.wlen);
                    if (![5, 6, 7].includes(chosenLen)) return;
                    this.unlimitedLength = chosenLen;
                    this.initGame("unlimited", chosenLen);
                });
            });

            this.updateLengthButtons();
        }

        updateLengthButtons() {
            const selector = document.getElementById("wordleLenSelector");
            if (!selector) return;
            const showSelector = this.mode === "unlimited";
            selector.classList.toggle("hidden", !showSelector);
            selector.querySelectorAll("[data-wlen]").forEach((btn) => {
                btn.classList.toggle("active", Number(btn.dataset.wlen) === this.unlimitedLength);
            });
        }

        getTodayKey() {
            try {
                const now = new Date();
                const parts = new Intl.DateTimeFormat("en-CA", {
                    timeZone: "Europe/Istanbul",
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit"
                }).formatToParts(now);
                const y = parts.find((p) => p.type === "year")?.value;
                const m = parts.find((p) => p.type === "month")?.value;
                const d = parts.find((p) => p.type === "day")?.value;
                if (y && m && d) return `${y}-${m}-${d}`;
            } catch (_) {
                // fallback aşağıda
            }
            if (typeof getIstanbulDateKey === "function") {
                return getIstanbulDateKey(0);
            }
            return new Date().toISOString().slice(0, 10);
        }

        getDailyDoneKey(dateKey = this.getTodayKey()) {
            return `ns_wordle_daily_done_${dateKey}`;
        }

        getLeaderboardStorageKey(dateKey = this.getTodayKey()) {
            return `ns_wordle_leaderboard_${dateKey}`;
        }

        isDailyDoneToday(dateKey = this.getTodayKey()) {
            try {
                return Boolean(localStorage.getItem(this.getDailyDoneKey(dateKey)));
            } catch (_) {
                return false;
            }
        }

        markDailyDoneToday(dateKey = this.getTodayKey(), meta = {}) {
            try {
                localStorage.setItem(
                    this.getDailyDoneKey(dateKey),
                    JSON.stringify({
                        date: dateKey,
                        completedAt: Date.now(),
                        won: Boolean(meta.won),
                        attempts: Number(meta.attempts || this.maxAttempts),
                        seconds: Number(meta.seconds || 0),
                        savedNick: meta.savedNick || null
                    })
                );
            } catch (_) {
                // storage dolu/kapalıysa sessiz geç
            }
        }

        getDailyDoneMeta(dateKey = this.getTodayKey()) {
            try {
                const raw = localStorage.getItem(this.getDailyDoneKey(dateKey));
                return raw ? JSON.parse(raw) : null;
            } catch (_) {
                return null;
            }
        }

        loadLocalLeaderboardEntries(dateKey = this.getTodayKey()) {
            try {
                const raw = localStorage.getItem(this.getLeaderboardStorageKey(dateKey));
                if (!raw) return [];
                const parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed.filter((x) => x && Boolean(x.won)) : [];
            } catch (_) {
                return [];
            }
        }

        saveLocalLeaderboardEntries(entries, dateKey = this.getTodayKey()) {
            try {
                const onlyWinners = (entries || []).filter((x) => x && Boolean(x.won));
                localStorage.setItem(this.getLeaderboardStorageKey(dateKey), JSON.stringify(onlyWinners));
            } catch (_) {
                // storage hata verirse sessiz geç
            }
        }

        dedupeAndSortLeaderboard(entries) {
            const byNick = new Map();
            (entries || []).forEach((item) => {
                if (!item || !item.nickname || !Boolean(item.won)) return;
                const key = nickDedupeKey(item.nickname);
                if (!key) return;
                const normalizedItem = {
                    id: item.id || null,
                    nickname: String(item.nickname),
                    won: true,
                    attempts: Number(item.attempts || 6),
                    seconds: Number(item.seconds || 1),
                    createdAt: Number(item.createdAt || 0)
                };
                if (isBetterScore(normalizedItem, byNick.get(key))) {
                    byNick.set(key, normalizedItem);
                }
            });

            return Array.from(byNick.values())
                .sort((a, b) => {
                    if (a.attempts !== b.attempts) return a.attempts - b.attempts;
                    if (a.seconds !== b.seconds) return a.seconds - b.seconds;
                    return (a.createdAt || 0) - (b.createdAt || 0);
                })
                .slice(0, 3);
        }

        renderLeaderboard() {
            const todayKey = this.getTodayKey();
            if (this.subscribedDateKey && this.subscribedDateKey !== todayKey) {
                this.remoteEntries = [];
                this.subscribeToTodayLeaderboard();
            }

            if (this.lbDateBadge) {
                this.lbDateBadge.textContent = todayKey;
            }
            if (!this.top3ListEl) return;

            // Firebase bağlıysa sunucu verisi esas alınır; çevrimdışı/bağlantısızsa yerel kayıt fallback olur
            const sourceEntries = this.db
                ? this.remoteEntries
                : this.loadLocalLeaderboardEntries(todayKey);

            const top3 = this.dedupeAndSortLeaderboard(sourceEntries);

            if (top3.length === 0) {
                this.top3ListEl.innerHTML = `<li class="wordle-lb-empty">Bugün henüz kelimeyi bulup listeye giren yok. İlk 3'e adını yazdır!</li>`;
                return;
            }

            const medals = ["🥇", "🥈", "🥉"];
            this.top3ListEl.innerHTML = top3
                .map((item, idx) => {
                    const rankClass = `rank-${idx + 1}`;
                    const scoreText = `${item.attempts}/6 · ${item.seconds}sn`;
                    return `
                        <li class="wordle-lb-item ${rankClass}">
                            <div class="wordle-lb-left">
                                <span class="wordle-lb-rank">${medals[idx] || `#${idx + 1}`}</span>
                                <span class="wordle-lb-nick">${escapeHtml(item.nickname)}</span>
                            </div>
                            <span class="wordle-lb-score">${scoreText}</span>
                        </li>
                    `;
                })
                .join("");
        }

        updateNickBoxVisibility() {
            if (!this.nickBox) return;
            const shouldShow =
                this.mode === "daily" &&
                this.gameOver &&
                Boolean(this.won) &&
                !this.dailyScoreSaved;

            this.nickBox.classList.toggle("hidden", !shouldShow);
            if (shouldShow && this.nickFeedback) {
                this.nickFeedback.textContent = "";
                this.nickFeedback.className = "wordle-nick-feedback";
            }
        }

        handleSaveNickname() {
            if (this.isSavingNick) return;

            const todayKey = this.getTodayKey();
            if (this.mode !== "daily" || !this.gameOver || !this.won) {
                if (this.nickFeedback) {
                    this.nickFeedback.textContent = "Yalnızca kelimeyi bulan oyuncular listeye eklenebilir.";
                    this.nickFeedback.className = "wordle-nick-feedback error";
                }
                return;
            }

            if (this.dailyScoreSaved) {
                if (this.nickFeedback) {
                    this.nickFeedback.textContent = "Bugünkü skorun zaten listeye eklendi.";
                    this.nickFeedback.className = "wordle-nick-feedback success";
                }
                return;
            }

            const check = validateNickname(this.nickInput ? this.nickInput.value : "");
            if (!check.valid) {
                if (this.nickFeedback) {
                    this.nickFeedback.textContent = check.message;
                    this.nickFeedback.className = "wordle-nick-feedback error";
                }
                if (this.nickInput) this.nickInput.focus();
                return;
            }

            this.isSavingNick = true;
            if (this.saveNickBtn) this.saveNickBtn.disabled = true;

            const attemptsUsed = this.evaluationsHistory.length || this.maxAttempts;
            const secondsUsed = Math.max(1, Number(this.dailyElapsedSeconds || 1));

            const entry = {
                nickname: check.value,
                nickKey: nickDedupeKey(check.value),
                won: true,
                attempts: attemptsUsed,
                seconds: secondsUsed,
                createdAt: Date.now()
            };

            const localEntries = this.loadLocalLeaderboardEntries(todayKey);
            localEntries.push(entry);
            this.saveLocalLeaderboardEntries(this.dedupeAndSortLeaderboard(localEntries), todayKey);

            const finalizeSuccess = () => {
                this.dailyScoreSaved = true;
                this.isSavingNick = false;
                if (this.saveNickBtn) this.saveNickBtn.disabled = false;
                this.markDailyDoneToday(todayKey, {
                    won: true,
                    attempts: attemptsUsed,
                    seconds: secondsUsed,
                    savedNick: check.value
                });
                if (this.nickInput) this.nickInput.value = "";
                this.updateNickBoxVisibility();
                this.renderLeaderboard();
                if (typeof showToast === "function") {
                    showToast("Nickname günlük listeye eklendi!");
                }
            };

            if (!this.db) {
                this.initFirebaseLeaderboard();
            }

            if (this.db) {
                const dayRef = this.db.ref(`wordleDailyLeaderboard/${todayKey}`);
                dayRef.once("value")
                    .then((snap) => {
                        const existingWithSameNick = [];
                        if (snap && snap.exists()) {
                            snap.forEach((child) => {
                                const val = child.val() || {};
                                if (nickDedupeKey(val.nickname) === entry.nickKey) {
                                    existingWithSameNick.push({
                                        key: child.key,
                                        val
                                    });
                                }
                            });
                        }

                        if (existingWithSameNick.length > 0) {
                            const bestExisting = existingWithSameNick
                                .map((x) => x.val)
                                .reduce((best, cur) => (isBetterScore(cur, best) ? cur : best), null);

                            if (!isBetterScore(entry, bestExisting)) {
                                return Promise.resolve();
                            }

                            const updates = {};
                            existingWithSameNick.forEach((x) => {
                                updates[x.key] = null;
                            });
                            const newKey = dayRef.push().key;
                            updates[newKey] = entry;
                            return dayRef.update(updates);
                        }

                        return dayRef.push(entry);
                    })
                    .then(finalizeSuccess)
                    .catch(finalizeSuccess);
            } else {
                finalizeSuccess();
            }
        }

        getDailyWord() {
            const todayKey = this.getTodayKey();
            if (typeof hashSeedString === "function") {
                const idx = hashSeedString(`nesinsen-wordle:${todayKey}`) % WORDS.length;
                return WORDS[idx];
            }
            const epoch = new Date(2026, 0, 1).setHours(0, 0, 0, 0);
            const today = new Date().setHours(0, 0, 0, 0);
            const diffDays = Math.floor((today - epoch) / (1000 * 60 * 60 * 24));
            return WORDS[Math.abs(diffDays) % WORDS.length];
        }

        getRandomWord(length = 5) {
            const validLen = [5, 6, 7].includes(Number(length)) ? Number(length) : 5;
            const pool = WORD_POOLS[validLen] && WORD_POOLS[validLen].length > 0
                ? WORD_POOLS[validLen]
                : WORDS;

            const STORAGE_KEY = `ns_wordle_seen_unlimited_${validLen}`;
            let seen = [];
            try {
                seen = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
            } catch (_) {
                seen = [];
            }

            let available = pool.filter((w) => !seen.includes(w));
            if (available.length === 0) {
                seen = [];
                available = pool.slice();
            }

            const picked = available[Math.floor(Math.random() * available.length)];
            seen.push(picked);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
            return picked;
        }

        initGame(mode, requestedLength = null) {
            const todayKey = this.getTodayKey();
            this.subscribeToTodayLeaderboard();
            this.renderLeaderboard();

            if (mode === "daily" && this.isDailyDoneToday(todayKey)) {
                this.mode = "daily";
                this.wordLength = 5;
                this.dailyLockedToday = true;
                this.gameOver = true;
                const doneMeta = this.getDailyDoneMeta(todayKey) || {};
                this.won = Boolean(doneMeta.won);
                this.dailyScoreSaved = Boolean(doneMeta.savedNick);
                this.dailyElapsedSeconds = Number(doneMeta.seconds || 0);
                this.currentRow = 0;
                this.currentCol = 0;
                this.guesses = Array.from({ length: this.maxAttempts }, () => Array(this.wordLength).fill(""));
                this.evaluationsHistory = [];
                this.keyStates = {};
                this.targetWord = this.getDailyWord();

                this.btnDaily.classList.toggle("active", true);
                this.btnUnlimited.classList.toggle("active", false);
                this.updateLengthButtons();
                this.renderBoard();
                this.renderKeyboard();
                this.loadDailyState();
                this.gameOver = true;
                this.dailyLockedToday = true;
                this.lockKeyboard();
                this.shareBar.classList.remove("hidden");
                if (this.btnNext) this.btnNext.classList.add("hidden");
                this.setStatus(
                    this.won
                        ? "Bugünkü hakkını kullandın! 🎉 Tebrikler, günün kelimesini buldun. Yarın yeni kelime veya Sınırsız Mod!"
                        : `Bugünkü hakkını kullandın! Doğru kelime: ${this.targetWord}. Yarın yeni kelime veya Sınırsız Mod!`
                );
                this.updateNickBoxVisibility();
                return;
            }

            this.mode = mode;
            if (mode === "daily") {
                this.wordLength = 5;
                this.dailyLockedToday = false;
                this.dailyScoreSaved = false;
                this.dailyStartTime = Date.now();
                this.dailyElapsedSeconds = 0;
            } else {
                const nextLen = [5, 6, 7].includes(Number(requestedLength))
                    ? Number(requestedLength)
                    : this.unlimitedLength;
                this.wordLength = nextLen;
                this.unlimitedLength = nextLen;
                this.dailyLockedToday = false;
            }

            this.currentRow = 0;
            this.currentCol = 0;
            this.guesses = Array.from({ length: this.maxAttempts }, () => Array(this.wordLength).fill(""));
            this.evaluationsHistory = [];
            this.gameOver = false;
            this.won = false;
            this.keyStates = {};
            this.targetWord = mode === "daily" ? this.getDailyWord() : this.getRandomWord(this.wordLength);

            this.btnDaily.classList.toggle("active", mode === "daily");
            this.btnUnlimited.classList.toggle("active", mode === "unlimited");
            this.updateLengthButtons();
            this.shareBar.classList.add("hidden");
            if (this.btnNext) {
                this.btnNext.classList.toggle("hidden", mode === "daily");
            }
            this.updateNickBoxVisibility();

            this.setStatus(
                mode === "daily"
                    ? "Günün 5 harfli kelimesini bul! (Günde 1 hak)"
                    : `Sınırsız mod (${this.wordLength} harf): Yeni kelime hazır!`
            );

            this.renderBoard();
            this.renderKeyboard();

            if (mode === "daily") {
                this.loadDailyState();
            }
        }

        renderBoard() {
            this.boardEl.innerHTML = "";
            this.boardEl.dataset.wordLength = String(this.wordLength);

            const tileSize = this.wordLength === 7 ? "34px" : (this.wordLength === 6 ? "38px" : "42px");
            const fontSize = this.wordLength === 7 ? "0.95rem" : (this.wordLength === 6 ? "1.08rem" : "1.2rem");

            for (let r = 0; r < this.maxAttempts; r++) {
                const rowEl = document.createElement("div");
                rowEl.className = "wordle-row";
                rowEl.style.display = "grid";
                rowEl.style.gridTemplateColumns = `repeat(${this.wordLength}, ${tileSize})`;
                rowEl.style.justifyContent = "center";
                rowEl.style.gap = this.wordLength === 7 ? "4px" : "5px";

                for (let c = 0; c < this.wordLength; c++) {
                    const tile = document.createElement("div");
                    tile.className = "wordle-tile";
                    tile.id = `ns-w-tile-${r}-${c}`;
                    tile.style.width = tileSize;
                    tile.style.height = tileSize;
                    tile.style.fontSize = fontSize;
                    rowEl.appendChild(tile);
                }
                this.boardEl.appendChild(rowEl);
            }
        }

        renderKeyboard() {
            this.keyboardEl.innerHTML = "";
            KEYBOARD_ROWS.forEach((row) => {
                const rowEl = document.createElement("div");
                rowEl.className = "kb-row";
                row.forEach((key) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "kb-key" + (key.length > 1 ? " wide" : "");
                    btn.textContent = key;
                    btn.dataset.key = key;
                    let lastPointerTime = 0;
                    btn.addEventListener("pointerdown", (e) => {
                        if (this.gameOver || (this.mode === "daily" && this.dailyLockedToday)) return;
                        if (e.pointerType === "mouse" && e.button !== 0) return;
                        e.preventDefault();
                        lastPointerTime = Date.now();
                        this.handleInput(key);
                    });
                    btn.addEventListener("click", (e) => {
                        if (this.gameOver || (this.mode === "daily" && this.dailyLockedToday)) return;
                        // Klavye erişilebilirliği (Enter/Space) veya pointerdown sonrası çift tetiklemeyi önle
                        if (e.detail !== 0 && Date.now() - lastPointerTime < 400) return;
                        if (Date.now() - lastPointerTime < 400) return;
                        this.handleInput(key);
                    });
                    rowEl.appendChild(btn);
                });
                this.keyboardEl.appendChild(rowEl);
            });
        }

        bindEvents() {
            this.openBtn.addEventListener("click", () => {
                this.initFirebaseLeaderboard();
                this.subscribeToTodayLeaderboard();
                this.renderLeaderboard();
                this.modal.classList.remove("hidden");
                if (typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_open", "wordle", { source: "modal" });
                }
            });

            this.closeBtn.addEventListener("click", () => {
                if (!this.gameOver && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_exit", "wordle");
                }
                this.modal.classList.add("hidden");
            });

            this.modal.addEventListener("click", (e) => {
                if (e.target === this.modal) {
                    if (!this.gameOver && typeof window.trackGameEvent === "function") {
                        window.trackGameEvent("game_exit", "wordle");
                    }
                    this.modal.classList.add("hidden");
                }
            });

            this.btnDaily.addEventListener("click", () => this.initGame("daily", 5));
            this.btnUnlimited.addEventListener("click", () => this.initGame("unlimited", this.unlimitedLength));
            this.btnNext.addEventListener("click", () => {
                if (this.mode === "unlimited") {
                    this.initGame("unlimited", this.unlimitedLength);
                }
            });
            this.btnShare.addEventListener("click", () => this.copyShareResult());

            if (this.saveNickBtn) {
                this.saveNickBtn.addEventListener("click", () => this.handleSaveNickname());
            }
            if (this.nickInput) {
                this.nickInput.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        this.handleSaveNickname();
                    }
                });
            }

            let lastTouchEndTime = 0;
            document.addEventListener(
                "touchend",
                (e) => {
                    if (this.modal.classList.contains("hidden")) return;
                    const now = Date.now();
                    if (now - lastTouchEndTime <= 320) {
                        e.preventDefault();
                    }
                    lastTouchEndTime = now;
                },
                { passive: false }
            );

            document.addEventListener("keydown", (e) => {
                if (this.modal.classList.contains("hidden")) return;
                if (document.activeElement === this.nickInput) return;
                if (e.ctrlKey || e.metaKey || e.altKey) return;

                if (e.key === "Escape") {
                    this.modal.classList.add("hidden");
                    return;
                }
                if (this.gameOver || (this.mode === "daily" && this.dailyLockedToday)) return;
                if (e.key === "Enter") {
                    e.preventDefault();
                    this.handleInput("ENTER");
                } else if (e.key === "Backspace") {
                    e.preventDefault();
                    this.handleInput("SİL");
                } else {
                    const upper = e.key.toLocaleUpperCase("tr-TR");
                    if (/^[A-ZÇĞİÖŞÜ]$/.test(upper)) {
                        this.handleInput(upper);
                    }
                }
            });
        }

        handleInput(key) {
            if (this.gameOver) return;
            if (this.mode === "daily" && this.dailyLockedToday) return;

            if (key === "SİL") {
                if (this.currentCol > 0) {
                    this.currentCol--;
                    this.guesses[this.currentRow][this.currentCol] = "";
                    const tile = document.getElementById(`ns-w-tile-${this.currentRow}-${this.currentCol}`);
                    tile.textContent = "";
                    tile.classList.remove("filled");
                }
                return;
            }

            if (key === "ENTER") {
                if (this.currentCol < this.wordLength) {
                    this.setStatus(`Eksik harf! ${this.wordLength} harf girmelisin.`);
                    return;
                }
                this.submitGuess();
                return;
            }

            if (this.currentCol < this.wordLength) {
                this.guesses[this.currentRow][this.currentCol] = key;
                const tile = document.getElementById(`ns-w-tile-${this.currentRow}-${this.currentCol}`);
                tile.textContent = key;
                tile.classList.add("filled");
                this.currentCol++;
            }
        }

        evaluateGuess(guessWord) {
            const result = Array(this.wordLength).fill("absent");
            const targetArr = this.targetWord.split("");
            const guessArr = guessWord.split("");
            const counts = {};

            targetArr.forEach((ch) => {
                counts[ch] = (counts[ch] || 0) + 1;
            });

            for (let i = 0; i < this.wordLength; i++) {
                if (guessArr[i] === targetArr[i]) {
                    result[i] = "correct";
                    counts[guessArr[i]]--;
                }
            }

            for (let i = 0; i < this.wordLength; i++) {
                if (result[i] === "correct") continue;
                const ch = guessArr[i];
                if (counts[ch] > 0) {
                    result[i] = "present";
                    counts[ch]--;
                }
            }

            return result;
        }

        submitGuess(isRestoring = false) {
            const guessWord = this.guesses[this.currentRow].join("");
            const evalRow = this.evaluateGuess(guessWord);
            this.evaluationsHistory.push(evalRow);

            evalRow.forEach((status, idx) => {
                const tile = document.getElementById(`ns-w-tile-${this.currentRow}-${idx}`);
                tile.textContent = guessWord[idx];
                tile.classList.add(status);
                this.updateKeyState(guessWord[idx], status);
            });

            const finishedNow =
                guessWord === this.targetWord || this.currentRow === this.maxAttempts - 1;

            if (guessWord === this.targetWord) {
                this.gameOver = true;
                this.won = true;
                this.setStatus(`Helal! ${this.currentRow + 1}/6 denemede bildin 🎉`);
                this.shareBar.classList.remove("hidden");
                if (!isRestoring && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_complete", "wordle", {
                        score_or_result: `win_${this.currentRow + 1}`
                    });
                }
            } else if (this.currentRow === this.maxAttempts - 1) {
                this.gameOver = true;
                this.won = false;
                this.setStatus(`Olmadı! Doğru kelime: ${this.targetWord}`);
                this.shareBar.classList.remove("hidden");
                if (!isRestoring && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_complete", "wordle", {
                        score_or_result: "loss"
                    });
                }
            } else {
                this.currentRow++;
                this.currentCol = 0;
            }

            if (this.gameOver) {
                this.lockKeyboard();
            }

            if (this.mode === "daily" && !isRestoring) {
                if (finishedNow) {
                    const elapsed = this.dailyStartTime
                        ? Math.max(1, Math.round((Date.now() - this.dailyStartTime) / 1000))
                        : 1;
                    this.dailyElapsedSeconds = elapsed;
                    this.dailyLockedToday = true;
                    this.markDailyDoneToday(this.getTodayKey(), {
                        won: this.won,
                        attempts: this.evaluationsHistory.length,
                        seconds: elapsed,
                        savedNick: null
                    });
                    this.updateNickBoxVisibility();
                }
                this.saveDailyState();
            } else if (this.mode === "daily" && isRestoring && this.gameOver) {
                this.updateNickBoxVisibility();
            }
        }

        updateKeyState(letter, status) {
            const rank = { correct: 3, present: 2, absent: 1 };
            if (!this.keyStates[letter] || rank[status] > rank[this.keyStates[letter]]) {
                this.keyStates[letter] = status;
                const btn = this.keyboardEl.querySelector(`[data-key="${letter}"]`);
                if (btn) {
                    btn.classList.remove("correct", "present", "absent");
                    btn.classList.add(status);
                }
            }
        }

        copyShareResult() {
            const emojiMap = { correct: "🟩", present: "🟨", absent: "⬜" };
            const gridText = this.evaluationsHistory
                .map((row) => row.map((s) => emojiMap[s]).join(""))
                .join("\n");

            const score = this.won ? `${this.evaluationsHistory.length}/6` : "X/6";
            const modeLabel =
                this.mode === "daily"
                    ? "Günün Kelimesi (5 Harf)"
                    : `Sınırsız Mod (${this.wordLength} Harf)`;
            const shareText = `nesinsen.com.tr · Kelime Oyunu (${modeLabel}) ${score}\n\n${gridText}\n\nSen de dene: https://nesinsen.com.tr`;

            if (!navigator.clipboard) {
                this.setStatus("Kopyalama bu tarayıcıda desteklenmiyor.");
                return;
            }

            navigator.clipboard.writeText(shareText).then(() => {
                if (typeof showToast === "function") {
                    showToast("Oyun sonucu kopyalandı!");
                } else {
                    this.setStatus("Sonuç panoya kopyalandı!");
                }
            });
        }

        lockKeyboard() {
            if (!this.keyboardEl) return;
            this.keyboardEl.querySelectorAll(".kb-key").forEach((btn) => {
                btn.disabled = true;
            });
        }

        saveDailyState() {
            const todayKey = this.getTodayKey();
            const submittedCount = this.gameOver ? Math.min(this.maxAttempts, this.currentRow + 1) : this.currentRow;
            const rowsToSave = this.guesses.slice(0, submittedCount);
            localStorage.setItem(
                "ns_wordle_daily",
                JSON.stringify({
                    date: todayKey,
                    guesses: rowsToSave,
                    currentRow: this.currentRow,
                    status: this.gameOver ? (this.won ? "won" : "lost") : "playing",
                    evaluations: this.evaluationsHistory,
                    keyStates: this.keyStates
                })
            );
        }

        loadDailyState() {
            const todayKey = this.getTodayKey();
            const raw = localStorage.getItem("ns_wordle_daily");
            if (!raw) return;

            try {
                const parsed = JSON.parse(raw);
                if (parsed.date !== todayKey) {
                    localStorage.removeItem("ns_wordle_daily");
                    return;
                }
                const savedRows = Array.isArray(parsed.guesses)
                    ? parsed.guesses
                    : (Array.isArray(parsed.rows) ? parsed.rows : null);
                if (!savedRows) return;

                this.currentRow = 0;
                this.currentCol = 0;
                this.evaluationsHistory = [];
                this.keyStates = {};

                savedRows.forEach((rowArr, rIdx) => {
                    if (!Array.isArray(rowArr) || rowArr.length !== this.wordLength) return;
                    if (rIdx >= this.maxAttempts) return;
                    this.guesses[rIdx] = rowArr;
                    const guessWord = rowArr.join("");
                    const evalRow =
                        Array.isArray(parsed.evaluations) &&
                        Array.isArray(parsed.evaluations[rIdx]) &&
                        parsed.evaluations[rIdx].length === this.wordLength
                            ? parsed.evaluations[rIdx]
                            : this.evaluateGuess(guessWord);

                    this.evaluationsHistory.push(evalRow);
                    evalRow.forEach((status, cIdx) => {
                        const tile = document.getElementById(`ns-w-tile-${rIdx}-${cIdx}`);
                        if (tile) {
                            tile.textContent = guessWord[cIdx];
                            tile.classList.add(status);
                        }
                        this.updateKeyState(guessWord[cIdx], status);
                    });
                    this.currentRow = rIdx + 1;
                });

                if (parsed.keyStates && typeof parsed.keyStates === "object") {
                    Object.entries(parsed.keyStates).forEach(([letter, status]) => {
                        this.updateKeyState(letter, status);
                    });
                }

                const isFinished =
                    parsed.status === "won" ||
                    parsed.status === "lost" ||
                    this.isDailyDoneToday(todayKey);

                if (isFinished) {
                    this.gameOver = true;
                    this.dailyLockedToday = true;
                    this.won =
                        parsed.status === "won" ||
                        Boolean((this.getDailyDoneMeta(todayKey) || {}).won);
                    this.currentRow = Math.max(0, savedRows.length - 1);
                    this.shareBar.classList.remove("hidden");
                    this.lockKeyboard();
                    this.updateNickBoxVisibility();
                    this.setStatus(
                        this.won
                            ? "Bugünkü hakkını kullandın! 🎉 Tebrikler, günün kelimesini buldun. Yarın yeni kelime veya Sınırsız Mod!"
                            : `Bugünkü hakkını kullandın! Doğru kelime: ${this.targetWord}. Yarın yeni kelime veya Sınırsız Mod!`
                    );
                } else {
                    this.currentCol = 0;
                    this.gameOver = false;
                    this.dailyLockedToday = false;
                }
            } catch (_) {
                localStorage.removeItem("ns_wordle_daily");
            }
        }

        setStatus(text) {
            if (this.statusEl) this.statusEl.textContent = text;
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        new NesinsenWordle();
    });
})();
