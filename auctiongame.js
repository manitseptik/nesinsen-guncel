(function () {
    const AUCTION_SCENARIOS = [
        {
            id: "siginak",
            label: "☢️ Hayatta Kalma Sığınağı",
            desc: "Kıyamet koptu! 20$ bütçeyle en sağlam 5'li yeraltı sığınağını kuran hayatta kalır.",
            coreCats: ["Yaşam", "Su", "Gıda", "Enerji", "Sağlık"],
            cards: [
                { id: "sg11", emoji: "🌬️", name: "HEPA & Nükleer Hava Filtresi", cat: "Yaşam", val: 98, desc: "Radyoaktif tozu ve zehirli gazları süzen havalandırma." },
                { id: "sg2", emoji: "💧", name: "Yeraltı Su Arıtma Sistemi", cat: "Su", val: 96, desc: "Yağmur ve yeraltı suyunu sınırsız içme suyuna çevirir." },
                { id: "sg7", emoji: "🌱", name: "Hidroponik Tarım Kabini", cat: "Gıda", val: 92, desc: "Topraksız ortamda taze sebze ve meyve üretimi." },
                { id: "sg1", emoji: "🥫", name: "10 Yıllık Konserve Stoğu", cat: "Gıda", val: 88, desc: "Et, bakliyat ve kuru gıdadan oluşan dev erzak deposu." },
                { id: "sg3", emoji: "☀️", name: "Güneş Paneli & Dev Akü", cat: "Enerji", val: 87, desc: "Sığınağa kesintisiz elektrik ve ısınma sağlar." },
                { id: "sg5", emoji: "🩺", name: "Tam Teşekküllü Revir Kiti", cat: "Sağlık", val: 85, desc: "Antibiyotik, cerrahi set ve kronik ilaç stoğu." },
                { id: "sg6", emoji: "🚪", name: "Çelik Zırhlı Sığınak Kapısı", cat: "Güvenlik", val: 82, desc: "Patlamaya ve zorlamaya dayanıklı kilitli giriş." },
                { id: "sg12", emoji: "⛽", name: "Sessiz Dizel Jeneratör & Yakıt", cat: "Enerji", val: 79, desc: "Güneşsiz kış aylarında kesintisiz yedek güç kaynağı." },
                { id: "sg19", emoji: "🐔", name: "Yeraltı Tavuk & Mantar Çiftliği", cat: "Gıda", val: 78, desc: "Sürekli taze yumurta ve protein kaynağı." },
                { id: "sg21", emoji: "🧯", name: "Otomatik Yangın Söndürme Sistemi", cat: "Güvenlik", val: 75, desc: "Yeraltında en büyük kâbus olan yangını anında boğar." },
                { id: "sg13", emoji: "🛠️", name: "Endüstriyel Tamir Atölyesi", cat: "Teknik", val: 73, desc: "Kaynak makinesi, torna ve her türlü el aleti seti." },
                { id: "sg20", emoji: "🚿", name: "Kapalı Devre Sıcak Duş & Hijyen Ünitesi", cat: "Sağlık", val: 71, desc: "Salgın hastalıkları önleyen temiz su geri dönüşümü." },
                { id: "sg4", emoji: "🔫", name: "Pompalı Tüfek & Mühimmat", cat: "Güvenlik", val: 69, desc: "Yağmacılara karşı sığınağın caydırıcı savunma gücü." },
                { id: "sg15", emoji: "😷", name: "Radyasyon Koruyucu Hazmat Tulumları", cat: "Koruma", val: 66, desc: "Dışarıya keşfe çıkarken tam vücut koruması sağlar." },
                { id: "sg9", emoji: "📚", name: "1000 Kitaplık Teknik Arşiv", cat: "Bilgi", val: 64, desc: "Tıp, tarım, tamirat ve mühendislik el kitapları." },
                { id: "sg14", emoji: "📹", name: "360° Gece Görüş Kamera Ağı", cat: "Güvenlik", val: 60, desc: "Yüzeydeki her hareketi sığınaktan izleme imkânı." },
                { id: "sg8", emoji: "📻", name: "Uzun Dalga Uydu Telsizi", cat: "İletişim", val: 58, desc: "Dış dünyadaki diğer kurtulanlarla haberleşme imkânı." },
                { id: "sg22", emoji: "🗺️", name: "Gizli Askeri Depo Haritaları", cat: "İstihbarat", val: 55, desc: "Çevredeki terk edilmiş erzak ve yakıt noktalarını gösterir." },
                { id: "sg16", emoji: "🐕", name: "Eğitimli Koruma Köpeği", cat: "Güvenlik", val: 52, desc: "Tehlikeyi önceden sezer ve yalnızlığı unutturur." },
                { id: "sg23", emoji: "🏋️", name: "Kompakt Spor Salonu Ekipmanları", cat: "Sağlık", val: 48, desc: "Yıllarca yeraltında kas erimesini ve stresi önler." },
                { id: "sg24", emoji: "🕯️", name: "500 Adet LED Fener & Şarjlı Pil", cat: "Aydınlatma", val: 45, desc: "Elektrik kesilse bile karanlıkta kalmama garantisi." },
                { id: "sg18", emoji: "🧂", name: "Dev Tuz, Şeker & Baharat Deposu", cat: "Gıda", val: 42, desc: "Gıda saklama ve yemeklere tat katma güvencesi." },
                { id: "sg25", emoji: "🪙", name: "Altın & Takas Malzemesi Sandığı", cat: "Ticaret", val: 38, desc: "Dışarıdaki diğer kolonilerle alışverişte geçerli para birimi." },
                { id: "sg10", emoji: "☕", name: "Sınırsız Kahve & Çikolata Zulası", cat: "Moral", val: 34, desc: "Kıyamet ortasında akıl sağlığını koruyan tek lüks." },
                { id: "sg17", emoji: "🎮", name: "Offline Oyun & Film Sunucusu", cat: "Moral", val: 28, desc: "İnternetsiz dünyada 10.000 film ve oyun arşivi." }
            ]
        },
        {
            id: "ada",
            label: "🏝️ Issız Ada",
            desc: "Uçak düştü, ıssız bir adadasınız. 20$ ile kurtulma şansı en yüksek 5 eşyayı kap!",
            coreCats: ["Su", "Kurtarma", "Ateş", "Yemek", "Barınak"],
            cards: [
                { id: "ad17", emoji: "📡", name: "Güneş Enerjili Acil Uydu Vericisi", cat: "Kurtarma", val: 98, desc: "Sahil güvenliğe otomatik GPS koordinatı yollar." },
                { id: "ad3", emoji: "🧪", name: "Tuzlu Su Damıtma Cihazı", cat: "Su", val: 95, desc: "Deniz suyunu günde 10 litre tatlı suya dönüştürür." },
                { id: "ad4", emoji: "🔥", name: "Sınırsız Magnezyum Çakmak", cat: "Ateş", val: 90, desc: "Islansa bile tek kıvılcımla ateş yakar." },
                { id: "ad2", emoji: "🔪", name: "Paslanmaz Komando Palası", cat: "Alet", val: 87, desc: "Hindistan cevizi açmaktan barınak yapımına her işe yarar." },
                { id: "ad5", emoji: "🎣", name: "Profesyonel Olta & Ağ Seti", cat: "Yemek", val: 84, desc: "Okyanustan her gün taze protein garantisi." },
                { id: "ad6", emoji: "⛺", name: "Su Geçirmez Branda & Hamak", cat: "Barınak", val: 81, desc: "Muson yağmuru ve böceklerden koruyan konforlu uyku alanı." },
                { id: "ad7", emoji: "🩹", name: "Tropikal İlk Yardım Çantası", cat: "Sağlık", val: 79, desc: "Enfeksiyon, yanık ve zehirli böcek sokmalarına karşı hayat kurtarır." },
                { id: "ad1", emoji: "🧨", name: "İşaret Fişeği Tabancası", cat: "Kurtarma", val: 77, desc: "Geçen gemi ve uçaklara yerini belli etmenin en net yolu." },
                { id: "ad18", emoji: "🪣", name: "Katlanır Su Bidonları & Filtre Pipet", cat: "Su", val: 74, desc: "Yağmur suyunu depolama ve dere suyunu güvenle içme." },
                { id: "ad11", emoji: "🪓", name: "Çelik Kamp Baltası & Testere", cat: "Alet", val: 71, desc: "Sal inşa etmek ve kalın kütükleri kesmek için birebir." },
                { id: "ad13", emoji: "🪞", name: "Büyük Sinyal Aynası & Düdük", cat: "Kurtarma", val: 68, desc: "Güneş ışığını kilometrelerce uzaktaki uçaklara yansıtır." },
                { id: "ad12", emoji: "🪢", name: "200 Metre Sağlam Denizci Halatı", cat: "Alet", val: 65, desc: "Sal bağlamaktan tuzak kurmaya yüzlerce kullanım alanı." },
                { id: "ad14", emoji: "🤿", name: "Zıpkın & Dalış Maskesi", cat: "Yemek", val: 62, desc: "Mercan kayalıklarında büyük balık avlama imkânı." },
                { id: "ad19", emoji: "🍳", name: "Döküm Tava & Çelik Tencere", cat: "Yemek", val: 59, desc: "Su kaynatma ve yemek pişirme konforu." },
                { id: "ad23", emoji: "🧥", name: "Termal Rüzgârlık & Yağmurluk", cat: "Giyim", val: 56, desc: "Gece okyanus esintisinde hipotermiyi önler." },
                { id: "ad8", emoji: "🧭", name: "Denizci Haritası & Pusula", cat: "Kurtarma", val: 54, desc: "Yakındaki yerleşim adalarına sal ile ulaşma şansı." },
                { id: "ad20", emoji: "🛶", name: "Şişme Kano & Kürek Takımı", cat: "Ulaşım", val: 51, desc: "Çevre adacıkları keşfetme ve açıkta balık tutma aracı." },
                { id: "ad24", emoji: "🏹", name: "Kompozit Av Yayı & Ok Seti", cat: "Av", val: 48, desc: "Adadaki yabani hayvanları uzaktan avlama şansı." },
                { id: "ad16", emoji: "🍯", name: "5 Kavanoz Saf Bal & Kuru Yemiş", cat: "Enerji", val: 45, desc: "Bozulmayan acil durum kalori deposu." },
                { id: "ad21", emoji: "📖", name: "Yenilebilir Bitkiler & Hayatta Kalma Rehberi", cat: "Bilgi", val: 42, desc: "Zehirli meyveleri ayırt etmeni sağlayan resimli kitap." },
                { id: "ad9", emoji: "🧴", name: "Güneş Kremi & Sineklik", cat: "Konfor", val: 39, desc: "Güneş çarpması ve sivrisinek kâbusunu bitirir." },
                { id: "ad15", emoji: "🥾", name: "Su Tahliyeli Kayalık Yürüyüş Botu", cat: "Giyim", val: 36, desc: "Keskin mercanlarda ayak yaralanmalarını önler." },
                { id: "ad25", emoji: "🍫", name: "1 Koli Enerji Barı & Multivitamin", cat: "Sağlık", val: 33, desc: "Vitamin eksikliğini ve halsizliği engelleyen takviye." },
                { id: "ad22", emoji: "🔦", name: "Dinamolu (Kurmalı) El Feneri", cat: "Aydınlatma", val: 30, desc: "Pil gerektirmeyen gece görüş güvencesi." },
                { id: "ad10", emoji: "🏐", name: "Voleybol Topu Wilson", cat: "Moral", val: 22, desc: "Adada tek başına delirmemek için en sadık dert ortağı." }
            ]
        },
        {
            id: "halisaha",
            label: "⚽ Efsane 5v5 Halı Saha",
            desc: "20$ bütçeyle dünyanın en yenilmez 5 kişilik halı saha takımını kur!",
            coreCats: ["Kaleci", "Defans", "Orta Saha", "Forvet"],
            cards: [
                { id: "hs1", emoji: "🐐", name: "Prime Lionel Messi", cat: "Forvet", val: 99, desc: "Dar alanda 4 kişiyi çalımlayıp doksana bırakır." },
                { id: "hs2", emoji: "🚀", name: "Prime Cristiano Ronaldo", cat: "Forvet", val: 97, desc: "Her açıdan füze çıkarır, hava toplarında rakipsiz." },
                { id: "hs3", emoji: "🪄", name: "Prime Ronaldinho", cat: "Orta Saha", val: 95, desc: "Rakibe bacak arası atıp gülerek pas verir." },
                { id: "hs5", emoji: "🧤", name: "Prime Manuel Neuer", cat: "Kaleci", val: 93, desc: "Hem kaleyi kapatır hem libero gibi oyun kurar." },
                { id: "hs13", emoji: "🎩", name: "Prime Zinedine Zidane", cat: "Orta Saha", val: 91, desc: "Rulet dönüşleri ve sıfır top kaybıyla orkestra şefi." },
                { id: "hs4", emoji: "🧱", name: "Prime Sergio Ramos", cat: "Defans", val: 89, desc: "Halı sahada kimseyi geçirmez, son dakika kafa golü atar." },
                { id: "hs6", emoji: "🎯", name: "Prime Kevin De Bruyne", cat: "Orta Saha", val: 88, desc: "Gözü kapalı adrese teslim asist yapar." },
                { id: "hs7", emoji: "🔋", name: "Prime N'Golo Kanté", cat: "Orta Saha", val: 87, desc: "60 dakika boyunca sahanın her yerinde iki kişilik koşar." },
                { id: "hs20", emoji: "🧱", name: "Prime Paolo Maldini", cat: "Defans", val: 86, desc: "Faul yapmadan tertemiz müdahalelerle topu söker." },
                { id: "hs14", emoji: "⚡", name: "Prime Kylian Mbappé", cat: "Forvet", val: 85, desc: "Kontratakta halı sahanın bir ucundan diğerine 2 saniyede uçar." },
                { id: "hs11", emoji: "🇧🇷", name: "Prime Neymar Jr.", cat: "Forvet", val: 84, desc: "Gökkuşağı çalımlarıyla rakip savunmayı oyundan düşürür." },
                { id: "hs15", emoji: "🛡️", name: "Prime Virgil van Dijk", cat: "Defans", val: 83, desc: "Birebirde geçilmesi imkânsız duvar." },
                { id: "hs19", emoji: "🦊", name: "Prime Andrés Iniesta", cat: "Orta Saha", val: 82, desc: "En sıkışık anda iki kişinin arasından tereyağından kıl çeker gibi çıkar." },
                { id: "hs12", emoji: "🕷️", name: "Prime Gianluigi Buffon", cat: "Kaleci", val: 81, desc: "Birebirlerde devleşen efsane refleksler." },
                { id: "hs16", emoji: "🎼", name: "Prime Luka Modrić", cat: "Orta Saha", val: 80, desc: "Dış ayak paslarıyla tüm sahayı tek hamlede açar." },
                { id: "hs23", emoji: "🐙", name: "Prime Thibaut Courtois", cat: "Kaleci", val: 79, desc: "2 metrelik boyuyla kalenin tüm açılarını kapatır." },
                { id: "hs9", emoji: "💣", name: "Prime Roberto Carlos", cat: "Defans", val: 78, desc: "Frikiklerde barajdakilerin korkulu rüyası." },
                { id: "hs25", emoji: "⚙️", name: "Prime Rodri", cat: "Orta Saha", val: 77, desc: "Takımın sigortası, hem top keser hem uzaktan gol atar." },
                { id: "hs8", emoji: "🥋", name: "Prime Zlatan Ibrahimović", cat: "Forvet", val: 76, desc: "Akrobatik goller ve saha içi maksimum özgüven." },
                { id: "hs21", emoji: "🔥", name: "Prime Mohamed Salah", cat: "Forvet", val: 75, desc: "Sağ çizgiden içeri kat edip sol köşeye plase bırakır." },
                { id: "hs17", emoji: "👑", name: "Prime Alex de Souza", cat: "Orta Saha", val: 74, desc: "Ceza sahası çevresinden her şutu gol tehlikesi." },
                { id: "hs18", emoji: "🦁", name: "Prime Didier Drogba", cat: "Forvet", val: 73, desc: "Sırtı dönük topu alır, iki defansı sırtında taşır." },
                { id: "hs24", emoji: "🌪️", name: "Prime Vinicius Jr.", cat: "Forvet", val: 71, desc: "Bitmek bilmeyen deparlar ve birebir üstünlüğü." },
                { id: "hs22", emoji: "🎯", name: "Prime Hakan Çalhanoğlu", cat: "Orta Saha", val: 68, desc: "Yarı sahadan bile kaleciyi avlayan sert şutlar." },
                { id: "hs10", emoji: "🇹🇷", name: "Prime Arda Turan", cat: "Orta Saha", val: 66, desc: "Topu saklar, tempoyu ayarlar, takımı yönetir." }
            ]
        },
        {
            id: "ogrencievi",
            label: "🏠 Efsane Öğrenci Evi",
            desc: "20$ ile şehrin en yaşanılır, en efsane öğrenci evini kim dizecek?",
            coreCats: ["Altyapı", "Mutfak", "Konfor", "Konum", "Eğlence"],
            cards: [
                { id: "oe22", emoji: "⚡", name: "Faturalar Dahil Sabit Kira Sözleşmesi", cat: "Ekonomi", val: 98, desc: "Doğalgaz ve elektrik faturası korkusu olmadan yaşam." },
                { id: "oe2", emoji: "🚀", name: "1000 Mbps Fiber İnternet", cat: "Altyapı", val: 95, desc: "Sıfır ping, saniyede inen oyunlar ve kesintisiz yayın." },
                { id: "oe13", emoji: "🚇", name: "Metro & Kampüse 3 Dakika Konum", cat: "Konum", val: 92, desc: "Sabah 09.00 dersine 08.45'te uyanabilme lüksü." },
                { id: "oe1", emoji: "🧊", name: "Ağzına Kadar Dolu Buzdolabı", cat: "Mutfak", val: 89, desc: "Kıyma, peynir, soslar ve donmuş pizzalarla dolu." },
                { id: "oe6", emoji: "❄️", name: "Inverter Klima & Kombi", cat: "Konfor", val: 86, desc: "Yazın kutup serinliği, kışın tişörtle oturma lüksü." },
                { id: "oe20", emoji: "🍕", name: "Aylık Sınırsız Yemek Siparişi Kredisi", cat: "Mutfak", val: 84, desc: "Yemek yapmaya üşenilen günlerde kurtarıcı." },
                { id: "oe3", emoji: "🎮", name: "Dev Ekran TV + PS5", cat: "Eğlence", val: 81, desc: "Sabahlara kadar FIFA turnuvası garantisi." },
                { id: "oe7", emoji: "🧹", name: "Haftalık Temizlik Aboneliği", cat: "Temizlik", val: 78, desc: "Bulaşık ve dağınıklık kavgasını tarihe gömer." },
                { id: "oe16", emoji: "🚿", name: "Yüksek Basınçlı Kesintisiz Sıcak Su", cat: "Konfor", val: 75, desc: "Kış ortasında soğuk su şoku yaşamama garantisi." },
                { id: "oe11", emoji: "🍽️", name: "Bulaşık Makinesi & Sınırsız Tablet", cat: "Mutfak", val: 72, desc: "Lavaboda dağ gibi biriken tabak stresini bitirir." },
                { id: "oe10", emoji: "🧺", name: "Kurutmalı Çamaşır Makinesi", cat: "Altyapı", val: 69, desc: "Evin ortasında çamaşır askısı görme devrine son." },
                { id: "oe4", emoji: "🛋️", name: "Devasa L Koltuk Takımı", cat: "Konfor", val: 66, desc: "Hem tüm arkadaşları ağırlar hem yataktan rahattır." },
                { id: "oe12", emoji: "🛏️", name: "Ortopedik Çift Kişilik Yatak", cat: "Uyku", val: 63, desc: "Sabah dersine bel ağrısız uyanma keyfi." },
                { id: "oe9", emoji: "🔇", name: "Profesyonel Ses Yalıtımı", cat: "Altyapı", val: 60, desc: "Yan komşu kapıya dayanmadan sabaha kadar müzik ve sohbet." },
                { id: "oe5", emoji: "🥪", name: "Sanayi Tipi Tost & Airfryer", cat: "Mutfak", val: 58, desc: "Gece 03.00 açlığını 5 dakikada çözen ikili." },
                { id: "oe17", emoji: "💻", name: "Çift Monitörlü Çalışma Masası", cat: "Ders", val: 55, desc: "Hem ödev hem oyun için ergonomik köşe." },
                { id: "oe8", emoji: "☕", name: "Tam Otomatik Espresso Makinesi", cat: "Mutfak", val: 52, desc: "Vize-final haftasında hayat kurtaran kafein istasyonu." },
                { id: "oe23", emoji: "🛒", name: "Apartman Altında 7/24 Açık Market", cat: "Konum", val: 49, desc: "Gece yarısı canın ne çekerse terlikle inip alma." },
                { id: "oe19", emoji: "🚰", name: "Tezgâh Altı Su Arıtma Cihazı", cat: "Mutfak", val: 46, desc: "5. kata damacana taşıma çilesine son." },
                { id: "oe14", emoji: "🌇", name: "Barbekülü Geniş Teras / Balkon", cat: "Ortam", val: 43, desc: "Akşamları mangal ve semaver keyfi için açık alan." },
                { id: "oe15", emoji: "🤖", name: "Akıllı Robot Süpürge", cat: "Temizlik", val: 40, desc: "Yerdeki cips kırıntılarını kendi kendine temizler." },
                { id: "oe18", emoji: "🔊", name: "Sinema Ses Sistemi & Akıllı LED", cat: "Ortam", val: 37, desc: "Odayı anında konser veya sinema salonuna çevirir." },
                { id: "oe24", emoji: "🫖", name: "Elektrikli Çaycı & Waffle Makinesi", cat: "Mutfak", val: 34, desc: "Sabah kahvaltılarının ve gece sohbetlerinin yıldızı." },
                { id: "oe21", emoji: "🎲", name: "Kutu Oyunları & Langırt Masası", cat: "Eğlence", val: 30, desc: "Eve gelen misafirlerin sıkılmasına imkân yok." },
                { id: "oe25", emoji: "🐱", name: "Evin Maskotu Uysal Tekir Kedi", cat: "Moral", val: 26, desc: "Sınav stresini sıfırlayan mırıl mırıl ev arkadaşı." }
            ]
        },
        {
            id: "zombi",
            label: "🧟 Zombi İstilası Yol Ekibi",
            desc: "Şehir düştü! Güvenli bölgeye ulaşmak için 20$ ile en iyi 5'li konvoy paketini kur.",
            coreCats: ["Araç", "Yakıt", "Silah", "Sağlık", "Su"],
            cards: [
                { id: "zm1", emoji: "🚛", name: "Zırhlı Karavan Kamyon", cat: "Araç", val: 98, desc: "Demir parmaklıklı, kar küreyici tamponlu yürüyen kale." },
                { id: "zm2", emoji: "⛽", name: "500 Litre Dizel Yakıt Tankı", cat: "Yakıt", val: 94, desc: "Yolda kalma korkusu olmadan binlerce kilometre menzil." },
                { id: "zm3", emoji: "🗡️", name: "Samuray Kılıcı & Tatar Yayı", cat: "Silah", val: 90, desc: "Sıfır ses çıkarır, sürüleri üstüne çekmez, mermisi bitmez." },
                { id: "zm5", emoji: "💊", name: "Askeri Travma & Antibiyotik Çantası", cat: "Sağlık", val: 87, desc: "Enfeksiyon ve yaralanmalara karşı tek güvence." },
                { id: "zm12", emoji: "💧", name: "Portatif Su Arıtma & 200L Tank", cat: "Su", val: 84, desc: "Kirli nehir suyunu bile anında içilebilir hale getirir." },
                { id: "zm8", emoji: "🛡️", name: "Isırık Geçirmez Kevlar Zırh", cat: "Savunma", val: 81, desc: "Kalabalık zombi arasına girsen bile çizik almazsın." },
                { id: "zm6", emoji: "🥫", name: "Askeri Tayın Paketi (MRE)", cat: "Erzak", val: 78, desc: "Pişirme gerektirmeyen yüksek kalorili 6 aylık kumanya." },
                { id: "zm24", emoji: "🧰", name: "Run-Flat (Patlamaz) Arazi Lastikleri", cat: "Araç", val: 75, desc: "Barikat ve cam kırıkları üzerinden hız kesmeden geçer." },
                { id: "zm9", emoji: "🔧", name: "Mobil Tamir & Kaynak Seti", cat: "Teknik", val: 72, desc: "Patlayan lastiği ve bozulan motoru yolda ayağa kaldırır." },
                { id: "zm16", emoji: "🔫", name: "Susturuculu Keskin Nişancı Tüfeği", cat: "Silah", val: 69, desc: "Çatıdan sessizce yol temizleme imkânı." },
                { id: "zm15", emoji: "🗺️", name: "Çevrimdışı Askeri Sığınak Haritası", cat: "Navigasyon", val: 66, desc: "Güvenli adaları ve askeri üsleri gösteren detaylı atlas." },
                { id: "zm19", emoji: "🧪", name: "Deneysel Antivirüs Serum Kiti", cat: "Sağlık", val: 64, desc: "Isırılma sonrası ilk 10 dakikada enfeksiyonu yavaşlatır." },
                { id: "zm11", emoji: "🚁", name: "Keşif Dronu (Termal Kameralı)", cat: "Keşif", val: 61, desc: "Şehre girmeden önce sokaklardaki kalabalığı havadan tarar." },
                { id: "zm4", emoji: "🐕", name: "Eğitimli Alman Kurdu", cat: "Keşif", val: 58, desc: "Tehlikeyi 500 metre öteden koklar, sadık koruma." },
                { id: "zm7", emoji: "🔭", name: "Gece Görüş Dürbünü & Termal", cat: "Ekipman", val: 55, desc: "Karanlıkta pusu kurmayı ve pusudan kaçmayı sağlar." },
                { id: "zm14", emoji: "🏍️", name: "Kamyon Arkasında Sessiz Elektrikli Cross", cat: "Ulaşım", val: 52, desc: "Dar sokaklarda ve tıkanmış otoyollarda hızlı kaçış." },
                { id: "zm18", emoji: "🪓", name: "Titanyum Levye & Kapı Kırıcı", cat: "Alet", val: 49, desc: "Kilitli eczane ve market kapılarını ses çıkarmadan açar." },
                { id: "zm21", emoji: "📻", name: "Askeri Frekans Tarayıcı Telsiz", cat: "İletişim", val: 46, desc: "Tahliye helikopterlerinin anonslarını yakalar." },
                { id: "zm17", emoji: "☀️", name: "Katlanır Güneş Paneli & Lityum Batarya", cat: "Enerji", val: 43, desc: "Telsiz, dron ve fenerleri sessizce şarj eder." },
                { id: "zm13", emoji: "💣", name: "Ses Bombası & Sis Perdesi Kutusu", cat: "Taktik", val: 40, desc: "Sürüyü başka yöne çekip kuşatmadan kaçma aracı." },
                { id: "zm20", emoji: "🧥", name: "Kamuflaj Yağmurluk & Koku Maskesi", cat: "Gizlilik", val: 37, desc: "Zombilerin koku ve görüş algısından saklanma." },
                { id: "zm22", emoji: "🪜", name: "Teleskopik Karbon Merdiven & Kanca", cat: "Taktik", val: 34, desc: "Yüksek duvarlara ve çatılara saniyeler içinde tırmanma." },
                { id: "zm23", emoji: "🔦", name: "Strobe Flaşlı Kör Edici Taktik Fener", cat: "Ekipman", val: 31, desc: "Karanlık tünellerde görüş ve savunma avantajı." },
                { id: "zm25", emoji: "☕", name: "Kamp Ocağı & Hazır Kahve Stoğu", cat: "Moral", val: 27, desc: "Gece nöbetlerinde gözünü açık tutan en iyi dost." },
                { id: "zm10", emoji: "🎸", name: "Akustik Gitar & Telsiz", cat: "Moral", val: 22, desc: "Kamp ateşi başında umudu canlı tutar." }
            ]
        },
        {
            id: "soygun",
            label: "🎭 Yüzyılın Banka Soygunu",
            desc: "Merkez Bankası kasasına giriyorsunuz! 20$ ile kusursuz 5'li soygun planını kur.",
            coreCats: ["Ekip", "Teknoloji", "Ekipman", "Kaçış", "Sonrası"],
            cards: [
                { id: "sy1", emoji: "🧠", name: "Dahi Planlayıcı (Profesör)", cat: "Ekip", val: 98, desc: "Polisin sonraki 10 hamlesini önceden hesaplayan beyin." },
                { id: "sy2", emoji: "💻", name: "Siber Güvenlik & Kamera Hackeri", cat: "Teknoloji", val: 95, desc: "Alarmları susturur, güvenlik kameralarını döngüye alır." },
                { id: "sy3", emoji: "🧨", name: "Termal Kasa Delici Lazer", cat: "Ekipman", val: 91, desc: "2 metrelik titanyum kasa kapısını tereyağı gibi keser." },
                { id: "sy7", emoji: "🚁", name: "Çatıda Bekleyen Kaçış Helikopteri", cat: "Kaçış", val: 88, desc: "Trafiğe takılmadan doğrudan uluslararası sulara uçuş." },
                { id: "sy5", emoji: "🕵️", name: "İçerideki Köstebek Müdür", cat: "İstihbarat", val: 86, desc: "Şifreleri, vardiya saatlerini ve gizli çıkışları verir." },
                { id: "sy8", emoji: "💼", name: "Para Aklama & Sahte Pasaport Ağı", cat: "Sonrası", val: 84, desc: "Çalınan parayı yakalanmadan harcama garantisi." },
                { id: "sy4", emoji: "🏎️", name: "Modifiyeli Kaçış Aracı & Şoför", cat: "Kaçış", val: 81, desc: "Polis barikatlarından sıfır çizikle sıyrılan usta sürücü." },
                { id: "sy12", emoji: "🔓", name: "Efsane Kasa Çilingiri (Parmak İzi Kopyalayıcı)", cat: "Ekip", val: 78, desc: "Biyometrik kilitleri saniyeler içinde açar." },
                { id: "sy10", emoji: "🍀", name: "B Planı Tünel Kazıcısı", cat: "Kaçış", val: 75, desc: "Binanın altından metro hattına bağlanan gizli tünel." },
                { id: "sy9", emoji: "💨", name: "Uyku Gazı & Sinyal Kesici", cat: "Ekipman", val: 72, desc: "Tek bir kurşun sıkmadan binayı etkisiz hale getirir." },
                { id: "sy23", emoji: "⚖️", name: "İade Anlaşması Olmayan Ada Ülkesi Sığınağı", cat: "Sonrası", val: 69, desc: "Operasyon sonrası ömür boyu dokunulmazlık." },
                { id: "sy11", emoji: "⚡", name: "Şehir Trafo Merkezi Sabotajı", cat: "Taktik", val: 66, desc: "Tam giriş anında tüm mahallede elektrikleri keser." },
                { id: "sy6", emoji: "🎭", name: "Sahte Polis Üniforması & Kimlik", cat: "Kamuflaj", val: 63, desc: "Kapıdan elini kolunu sallayarak girmeni sağlar." },
                { id: "sy13", emoji: "🚐", name: "Sahte Zırhlı Para Nakil Aracı", cat: "Kamuflaj", val: 60, desc: "Altınları sanki resmi sevkiyatmış gibi yükleyip çıkarır." },
                { id: "sy17", emoji: "🚤", name: "Kanalizasyondan Boğaza Açılan Sürat Teknesi", cat: "Kaçış", val: 57, desc: "Karadaki tüm ablukaları boşa çıkaran deniz kaçışı." },
                { id: "sy14", emoji: "📱", name: "Polis Telsizi Dinleme & Sahte İhbar", cat: "İstihbarat", val: 54, desc: "Tüm ekipleri şehrin öbür ucuna yönlendirir." },
                { id: "sy15", emoji: "🥽", name: "Lazer Sensör Görüş Gözlüğü", cat: "Ekipman", val: 51, desc: "Kasa dairesindeki görünmez kızılötesi ağları gösterir." },
                { id: "sy16", emoji: "🧨", name: "Sessiz Kimyasal Kilit Eritici", cat: "Ekipman", val: 48, desc: "Patlama sesi çıkarmadan çelik kapı menteşelerini eritir." },
                { id: "sy22", emoji: "💎", name: "Seri Numarasız Elmas & Külçe Altın Odağı", cat: "Ganimet", val: 45, desc: "Takip edilemeyen en hafif ve en değerli ganimet." },
                { id: "sy25", emoji: "⏱️", name: "Saniye Saniye Senkronize Zamanlama", cat: "Disiplin", val: 42, desc: "Ekip içinde panik ve hata payını sıfıra indirir." },
                { id: "sy20", emoji: "🤖", name: "Havalandırmadan Giren Mini Keşif Robotu", cat: "İstihbarat", val: 39, desc: "İçerideki nöbetçi sayısını canlı yayınlar." },
                { id: "sy19", emoji: "📦", name: "Kasa İçi Yem & Sahte Banknot Desteleri", cat: "Taktik", val: 36, desc: "Soygunun fark edilmesini 48 saat geciktirir." },
                { id: "sy21", emoji: "🧥", name: "Termal İz Gizleyici Elbiseler", cat: "Gizlilik", val: 33, desc: "Polis helikopterlerinin ısı kameralarında görünmezsin." },
                { id: "sy18", emoji: "🎨", name: "Hollywood Makyaj & Protez Uzmanı", cat: "Kamuflaj", val: 30, desc: "Kameralara yakalansan bile bambaşka biri görünürsün." },
                { id: "sy24", emoji: "🎧", name: "Kemik İletimli Gizli Kulaklık Ağı", cat: "İletişim", val: 26, desc: "Dışarıdan duyulmayan kristal netliğinde ekip iletişimi." }
            ]
        },
        {
            id: "dugun",
            label: "💍 Kusursuz Türk Düğünü",
            desc: "20$ bütçeyle yıllarca konuşulacak, akraba dedikodusu çıkmayacak düğünü kim yapar?",
            coreCats: ["Yemek", "Müzik", "Mekan", "Konfor", "Yönetim"],
            cards: [
                { id: "dg1", emoji: "🥩", name: "Sınırsız Kavurma & Pilav Menüsü", cat: "Yemek", val: 98, desc: "Davetlilerin 10 yıl boyunca öveceği lokum gibi kavurma." },
                { id: "dg2", emoji: "🎤", name: "Canlı Orkestra & Davul-Zurna", cat: "Müzik", val: 95, desc: "Pist bir saniye bile boş kalmaz, halay başı coşar." },
                { id: "dg3", emoji: "🏛️", name: "Boğaz Manzaralı Lüks Salon", cat: "Mekan", val: 91, desc: "Fotoğraflarda masal gibi görünen prestijli atmosfer." },
                { id: "dg8", emoji: "✨", name: "Düğün Organizatörü & Kriz Çözücü", cat: "Yönetim", val: 88, desc: "Kaynana-görümce krizlerini daha başlamadan çözer." },
                { id: "dg5", emoji: "❄️", name: "Devasa Klimalar & Jeneratör", cat: "Konfor", val: 85, desc: "Temmuz sıcağında kimse terlemez, elektrik kesilmez." },
                { id: "dg10", emoji: "🏝️", name: "Düğün Ertesi Maldivler Balayı", cat: "Ödül", val: 82, desc: "Tüm düğün yorgunluğunu unutturan rüya tatil." },
                { id: "dg4", emoji: "📸", name: "Drone & Sinematik Dış Çekim Ekibi", cat: "Anı", val: 79, desc: "Düğün videosunu Netflix belgeseli kalitesine taşır." },
                { id: "dg13", emoji: "🍮", name: "Gaziantep'ten Özel Baklava & Künefe", cat: "İkram", val: 76, desc: "Yemek üstüne fıstıklı şölen." },
                { id: "dg25", emoji: "🛡️", name: "Takı Sandığı Güvenliği & Dijital QR Takı", cat: "Güvenlik", val: 73, desc: "Kuyruk beklemeden QR ile takı ve sıfır kayıp riski." },
                { id: "dg11", emoji: "👗", name: "Özel Dikim Masalsı Gelinlik & Damatlık", cat: "Şıklık", val: 70, desc: "Gecenin en göz kamaştıran çifti olma garantisi." },
                { id: "dg6", emoji: "🎂", name: "7 Katlı Gerçek Belçika Çikolatalı Pasta", cat: "İkram", val: 67, desc: "Karton değil, herkesin ikinci dilimi istediği efsane pasta." },
                { id: "dg16", emoji: "🎙️", name: "Enerjisi Tavan Profesyonel Sunucu & DJ", cat: "Müzik", val: 64, desc: "Takı törenini bile sıkıcı olmaktan çıkaran akış." },
                { id: "dg7", emoji: "🚌", name: "Misafirler İçin VIP Servis Filosu", cat: "Ulaşım", val: 61, desc: "Uzak akrabanın 'Nasıl döneceğiz?' stresini bitirir." },
                { id: "dg22", emoji: "🔊", name: "Kulak Tırmalamayan Kristal Ses Sistemi", cat: "Konfor", val: 58, desc: "Yaşlı akrabaların 'Başımız şişti' demeyeceği net ses." },
                { id: "dg17", emoji: "🅿️", name: "Ücretsiz Vale & Geniş Otopark", cat: "Ulaşım", val: 55, desc: "Misafirlerin park yeri arama çilesini bitirir." },
                { id: "dg14", emoji: "🧸", name: "Çocuklar İçin Palyaço & Oyun Odası", cat: "Konfor", val: 52, desc: "Pistte koşup düşen çocuk derdine son, aileler rahat." },
                { id: "dg9", emoji: "🎆", name: "Volkan Şovu & Havai Fişek", cat: "Şov", val: 49, desc: "İlk dansta gökyüzünü aydınlatan görsel şölen." },
                { id: "dg23", emoji: "🥳", name: "Düğün Sonrası Sabaha Kadar After Party", cat: "Eğlence", val: 46, desc: "Genç ekibin kurtlarını dökeceği özel kapanış." },
                { id: "dg12", emoji: "💃", name: "Özel Dans Dersi & Sürpriz Koreografi", cat: "Şov", val: 43, desc: "İlk dansta herkesi alkışa boğan profesyonel performans." },
                { id: "dg21", emoji: "💄", name: "Gelin & Aile İçin VIP Kuaför Ekibi", cat: "Hazırlık", val: 40, desc: "Sabah telaşı olmadan salonda anında rötuş imkânı." },
                { id: "dg18", emoji: "🌸", name: "Gerçek Çiçeklerle Masalsı Masa Süsleme", cat: "Dekor", val: 37, desc: "Yapay çiçek yerine mis kokulu zarif atmosfer." },
                { id: "dg15", emoji: "🚗", name: "Klasik Üstü Açık Gelin Arabası", cat: "Ulaşım", val: 34, desc: "Konvoyun en havalı başlangıcı." },
                { id: "dg20", emoji: "☕", name: "Girişte Türk Kahvesi & Lokum Karşılaması", cat: "İkram", val: 31, desc: "Daha kapıdan girerken misafirlerin gönlünü alır." },
                { id: "dg19", emoji: "📷", name: "Anında Baskı Veren Photo Booth Köşesi", cat: "Eğlence", val: 28, desc: "Davetlilerin buzdolabına asacağı anı fotoğrafları." },
                { id: "dg24", emoji: "🎁", name: "Misafirlere Özel Tasarım Hatıra Hediyesi", cat: "Anı", val: 24, desc: "Çöpe atılmayacak, yıllarca saklanacak şık hediye." }
            ]
        },
        {
            id: "tatil",
            label: "🚐 Efsane Yaz Tatili",
            desc: "7 günlük Ege-Akdeniz turuna çıkıyorsunuz! 20$ ile en unutulmaz tatil paketini kap.",
            coreCats: ["Konaklama", "Ulaşım", "Yemek", "Aktivite", "Eğlence"],
            cards: [
                { id: "tt2", emoji: "🏡", name: "Özel Havuzlu Taş Villa", cat: "Konaklama", val: 98, desc: "Denize sıfır, sabah kahvaltısı dahil lüks konaklama." },
                { id: "tt3", emoji: "⛵", name: "Özel Gulet Tekne Turu", cat: "Aktivite", val: 94, desc: "Kimsenin bilmediği turkuaz koylarda sadece size özel tekne." },
                { id: "tt1", emoji: "🚙", name: "Üstü Açık Cabrio & Sınırsız Benzin", cat: "Ulaşım", val: 90, desc: "Sahil yollarında rüzgârı hissederek özgürce gezme." },
                { id: "tt4", emoji: "🦞", name: "Sınırsız Balık & Meze Restoran Bütçesi", cat: "Yemek", val: 87, desc: "Hesaba bakmadan en iyi sahil restoranlarında akşam yemeği." },
                { id: "tt14", emoji: "🚐", name: "Tam Donanımlı Lüks Kamp Karavanı", cat: "Konaklama", val: 84, desc: "Her sabah başka bir koyda uyanma özgürlüğü." },
                { id: "tt5", emoji: "🎟️", name: "VIP Beach Club & Konser Girişleri", cat: "Eğlence", val: 81, desc: "Kapıda sıra beklemeden en iyi localarda eğlence." },
                { id: "tt24", emoji: "🚕", name: "7/24 Özel Şoförlü VIP Vito", cat: "Ulaşım", val: 78, desc: "Gece eğlencesinden sonra direksiyon başına geçme derdi yok." },
                { id: "tt10", emoji: "🛫", name: "Dönüş İçin Business Class Uçak Bileti", cat: "Konfor", val: 75, desc: "Tatil bitiminde yorucu otobüs yolculuğundan kurtuluş." },
                { id: "tt22", emoji: "🎈", name: "Kapadokya Sıcak Hava Balonu Eklentisi", cat: "Deneyim", val: 72, desc: "Tatilin finalinde gün doğumunda gökyüzü turu." },
                { id: "tt6", emoji: "🤿", name: "Tüplü Dalış & Su Sporları Paketi", cat: "Macera", val: 69, desc: "Jet-ski, parasailing ve batık gemi dalışı." },
                { id: "tt11", emoji: "🪂", name: "Ölüdeniz Yamaç Paraşütü", cat: "Macera", val: 66, desc: "Bulutların üzerinden turkuaz lagüne süzülme deneyimi." },
                { id: "tt13", emoji: "🏖️", name: "Tüm Hafta Özel İskele & Loca Rezervasyonu", cat: "Konfor", val: 63, desc: "Sabah erken kalkıp şezlong kapma derdine son." },
                { id: "tt12", emoji: "🍳", name: "Deniz Kenarında Serpme Ege Kahvaltısı", cat: "Yemek", val: 60, desc: "Ev yapımı reçeller, sıcak boyoz ve sınırsız çay." },
                { id: "tt16", emoji: "🏛️", name: "VIP Rehberli Antik Kent & Safari Turu", cat: "Kültür", val: 57, desc: "Sıra beklemeden Efes, Saklıkent ve gizli şelaleler." },
                { id: "tt9", emoji: "💆", name: "Hamam, Masaj & Spa Günü", cat: "Dinlenme", val: 54, desc: "Tüm yılın yorgunluğunu sıfırlayan bakım." },
                { id: "tt15", emoji: "🍉", name: "Gün Batımında Kumsalda Canlı Müzik & Ateş", cat: "Ortam", val: 51, desc: "Yıldızların altında unutulmaz akşam sohbetleri." },
                { id: "tt23", emoji: "🍇", name: "Urla Bağ Yolu & Gurme Tadım Turu", cat: "Yemek", val: 48, desc: "Zeytinyağı ve yöresel lezzetlerle sakin bir gün." },
                { id: "tt18", emoji: "🏄", name: "Rüzgâr Sörfü & Paddleboard Dersi", cat: "Aktivite", val: 45, desc: "Alaçatı rüzgârında dalgalarla dans." },
                { id: "tt19", emoji: "🍹", name: "Havuz Başında Özel Barmen Hizmeti", cat: "Keyif", val: 42, desc: "İstediğin an taze meyveli kokteyller elinde." },
                { id: "tt20", emoji: "📱", name: "Sınırsız 5G İnternet & Taşınabilir Şarj", cat: "Teknoloji", val: 39, desc: "En ücra koyda bile bağlantın hiç kopmaz." },
                { id: "tt7", emoji: "📷", name: "GoPro & Su Altı Fotoğraf Seti", cat: "Anı", val: 36, desc: "Tatil dönüşü sosyal medyayı sallayacak kareler." },
                { id: "tt8", emoji: "🍦", name: "Sınırsız Soğuk İçecek & Dondurma Kartı", cat: "Keyif", val: 33, desc: "40 derece sıcakta plajda her an buz gibi ferahlık." },
                { id: "tt25", emoji: "💳", name: "Sınırsız Hediyelik Eşya & Pazar Bütçesi", cat: "Alışveriş", val: 30, desc: "Sahil kasabalarından kendine ve sevdiklerine hatıralar." },
                { id: "tt17", emoji: "🕶️", name: "Tasarım Güneş Gözlüğü & Plaj Gardırobu", cat: "Stil", val: 27, desc: "Tatilde valiz hazırlama derdini bitiren şıklık." },
                { id: "tt21", emoji: "🧴", name: "Güneş Yanığı Önleyici Bakım & Kurtarma Kiti", cat: "Sağlık", val: 24, desc: "İlk günden kıpkırmızı olup tatili zehir etmeme garantisi." }
            ]
        },
        {
            id: "uzay",
            label: "🚀 Mars Kolonisi Kurulumu",
            desc: "Kızıl Gezegen'e ayak bastınız! 20$ ile ilk insan kolonisini ayakta tutacak 5 modülü seç.",
            coreCats: ["Yaşam", "Enerji", "Su", "Gıda", "Koruma"],
            cards: [
                { id: "uz1", emoji: "🫧", name: "Basınçlı Oksijen Üretim Kubbesi", cat: "Yaşam", val: 99, desc: "Atmosferdeki karbondioksiti nefes alınabilir havaya çevirir." },
                { id: "uz2", emoji: "⚛️", name: "Mini Nükleer Füzyon Reaktörü", cat: "Enerji", val: 96, desc: "Kum fırtınalarından etkilenmeyen 50 yıllık enerji." },
                { id: "uz3", emoji: "🧊", name: "Kutup Buzulu Madencilik Sondajı", cat: "Su", val: 93, desc: "Mars toprağının altındaki buzu çıkarıp içme suyuna dönüştürür." },
                { id: "uz11", emoji: "🛡️", name: "Manyetik Radyasyon Kalkanı Jeneratörü", cat: "Koruma", val: 90, desc: "Güneş patlamalarına karşı üssü koruyan görünmez kalkan." },
                { id: "uz4", emoji: "🥔", name: "Kapalı Devre Sera Laboratuvarı", cat: "Gıda", val: 87, desc: "Mars toprağında patates ve protein üreten biyolojik üs." },
                { id: "uz14", emoji: "♻️", name: "%99 Verimli Su & Atık Geri Dönüşümü", cat: "Yaşam", val: 84, desc: "Tek bir damla suyun bile kaybolmadığı kapalı sistem." },
                { id: "uz19", emoji: "🌡️", name: "Jeotermal Yeraltı Isıtma Sistemi", cat: "Yaşam", val: 81, desc: "-80 derece Mars gecelerinde üssü 22 derecede tutar." },
                { id: "uz8", emoji: "🧬", name: "Tam Otomatik Medikal Kapsül", cat: "Sağlık", val: 78, desc: "Cerrahi müdahale ve radyasyon tedavisi yapabilen robot doktor." },
                { id: "uz5", emoji: "🤖", name: "Otonom İnşaat Robotları Filosu", cat: "Altyapı", val: 75, desc: "Radyasyon kalkanlı yeraltı tünellerini kendi kazar." },
                { id: "uz21", emoji: "🧫", name: "Alg & Spirulina Biyoreaktörü", cat: "Gıda", val: 72, desc: "Hem oksijen üretir hem yüksek proteinli besin sağlar." },
                { id: "uz12", emoji: "🖨️", name: "Dev 3D Beton & Metal Yazıcı", cat: "Altyapı", val: 69, desc: "Mars toprağından yedek parça ve yeni odalar basar." },
                { id: "uz20", emoji: "🧠", name: "Üs Yönetim Yapay Zekâsı", cat: "Yönetim", val: 66, desc: "Basınç kaçaklarını ve arızaları oluşmadan tespit eder." },
                { id: "uz9", emoji: "🚀", name: "Acil Durum Dönüş Roketi", cat: "Güvenlik", val: 64, desc: "İşler ters giderse Dünya yörüngesine kaçış bileti." },
                { id: "uz15", emoji: "☀️", name: "Toz Tutmaz Nano Güneş Tarlası", cat: "Enerji", val: 61, desc: "Mars fırtınalarından sonra kendini temizleyen yedek enerji." },
                { id: "uz16", emoji: "🧪", name: "Roket Yakıtı Üretim Tesisi (Sabatié)", cat: "Lojistik", val: 58, desc: "Mars atmosferinden metan ve sıvı oksijen üretir." },
                { id: "uz6", emoji: "🛰️", name: "Lazer İletişim Uydusu", cat: "İletişim", val: 55, desc: "Dünya ile gecikmesiz veri ve yardım bağlantısı." },
                { id: "uz13", emoji: "👨‍🚀", name: "Yeni Nesil Esnek Uzay Giysileri", cat: "Ekipman", val: 52, desc: "Dışarıda saatlerce rahat hareket imkânı." },
                { id: "uz7", emoji: "🚙", name: "6 Tekerlekli Keşif Aracı (Rover)", cat: "Ulaşım", val: 49, desc: "Kraterler arası güvenli seyahat ve maden taraması." },
                { id: "uz17", emoji: "🏋️", name: "Yapay Yerçekimi & Santrifüj Salonu", cat: "Sağlık", val: 46, desc: "Düşük yerçekiminde kemik ve kas erimesini durdurur." },
                { id: "uz24", emoji: "📡", name: "Derin Uzay Meteor Erken Uyarı Radarı", cat: "Güvenlik", val: 43, desc: "Atmosferi ince olan Mars'ta göktaşı tehdidini önceden görür." },
                { id: "uz22", emoji: "⛏️", name: "Derin Magma & Demir Madeni Matkabı", cat: "Sanayi", val: 40, desc: "Koloninin kendi çeliğini üretmesini sağlar." },
                { id: "uz25", emoji: "🌱", name: "Dünya Tohum & DNA Bankası", cat: "Gelecek", val: 37, desc: "Binlerce bitki türünü Kızıl Gezegen'de çoğaltma hazinesi." },
                { id: "uz18", emoji: "🚁", name: "Otonom Mars Keşif Helikopteri", cat: "Keşif", val: 34, desc: "Kanyonları ve mağaraları havadan haritalar." },
                { id: "uz10", emoji: "🎬", name: "Sanal Gerçeklik Dünya Simülatörü", cat: "Moral", val: 29, desc: "Orman, deniz ve yağmur hissiyle uzay depresyonunu önler." },
                { id: "uz23", emoji: "☕", name: "Düşük Basınçlı Espresso & Fırın Ünitesi", cat: "Moral", val: 24, desc: "Uzayda taze ekmek ve kahve kokusu." }
            ]
        },
        {
            id: "eski_cag",
            label: "⚔️ Orta Çağ Kalesi Savunması",
            desc: "10.000 kişilik ordu kapıya dayandı! 20$ ile kaleyi düşürmeyecek 5 savunmayı kur.",
            coreCats: ["Savunma", "Ordu", "Silah", "Lojistik", "Diplomasi"],
            cards: [
                { id: "ec1", emoji: "🏰", name: "Çift Katlı Granit Sur & Hendek", cat: "Savunma", val: 98, desc: "Koçbaşlarının kıramayacağı derin hendekli dev surlar." },
                { id: "ec4", emoji: "🌾", name: "2 Yıllık Tahıl & Kuyu Suyu Deposu", cat: "Lojistik", val: 94, desc: "Kuşatma aylarca sürse bile içeride açlık yaşanmaz." },
                { id: "ec2", emoji: "🏹", name: "500 Usta Uzun Yay Okçusu", cat: "Ordu", val: 90, desc: "Düşman surlara yaklaşmadan gökyüzünden ok yağdırır." },
                { id: "ec3", emoji: "🔥", name: "Kazanlarla Kaynar Yağ & Rum Ateşi", cat: "Silah", val: 87, desc: "Kuşatma kulelerini saniyeler içinde küle çevirir." },
                { id: "ec9", emoji: "🕊️", name: "Müttefik Krala Ulaşan Posta Güvercini", cat: "Diplomasi", val: 85, desc: "3 gün içinde arkadan yetişecek destek ordusunu çağırır." },
                { id: "ec17", emoji: "💰", name: "Düşman Paralı Askerlerini Satın Alma Altını", cat: "Diplomasi", val: 82, desc: "Kuşatma ordusunun yarısını savaşmadan safına çeker." },
                { id: "ec12", emoji: "💣", name: "Erken Dönem Barutlu Top Bataryası", cat: "Silah", val: 79, desc: "Düşman saflarında panik yaratan gürültülü yıkım gücü." },
                { id: "ec15", emoji: "⚔️", name: "300 Kişilik Elit Kalkan Duvarı Piyadesi", cat: "Ordu", val: 76, desc: "Kapı kırılsa bile geçidi tek adım geri atmadan tutar." },
                { id: "ec5", emoji: "🛡️", name: "Ağır Zırhlı Süvari Birliği", cat: "Ordu", val: 73, desc: "Gizli kapıdan çıkıp düşman kuşatma hattını yaran şövalyeler." },
                { id: "ec8", emoji: "🧪", name: "Kale Hekimi & Simyacı", cat: "Sağlık", val: 70, desc: "Yaralı askerleri hızla iyileştirir, salgın hastalıkları önler." },
                { id: "ec7", emoji: "🕳️", name: "Gizli Kaçış & İkmal Tüneli", cat: "Strateji", val: 67, desc: "Dışarıdan gizlice erzak ve takviye kuvvet sokma yolu." },
                { id: "ec11", emoji: "⚒️", name: "7/24 Çalışan Demirci & Silah Atölyesi", cat: "Lojistik", val: 64, desc: "Kırılan kılıçları onarır, bitmeyen ok ucu döver." },
                { id: "ec6", emoji: "🪨", name: "Dev Mancınık Bataryası", cat: "Silah", val: 61, desc: "Düşman mancınıklarını uzaktan imha eden ağır topçu." },
                { id: "ec16", emoji: "🌉", name: "Zincirli Asma Köprü & Demir Mazgal", cat: "Savunma", val: 58, desc: "İçeri sızan düşmanı iki kapı arasında kapana kıstırır." },
                { id: "ec14", emoji: "🕵️", name: "Düşman Kampındaki Casus Şebekesi", cat: "İstihbarat", val: 55, desc: "Gece baskını planlarını ve düşman erzak yerini bildirir." },
                { id: "ec24", emoji: "🌪️", name: "Düşman Kampına Gece Kundakçı Baskını", cat: "Strateji", val: 52, desc: "Kuşatma kulelerini ve erzak arabalarını gece yakar." },
                { id: "ec21", emoji: "🧱", name: "Hızlı Onarım İçin Hazır Taş & Harç Stoğu", cat: "Savunma", val: 49, desc: "Gedik açılan surları gece boyunca yeniden örer." },
                { id: "ec10", emoji: "📯", name: "Efsanevi Komutan & Savaş Davulları", cat: "Moral", val: 46, desc: "Askerin cesaretini ikiye katlayan liderlik." },
                { id: "ec23", emoji: "🎯", name: "Çelik Kurmalı Ağır Arbalet Nişancıları", cat: "Silah", val: 43, desc: "En kalın şövalye zırhını bile delen oklar." },
                { id: "ec25", emoji: "👑", name: "Halkın Tam Desteği & Gönüllü Milisler", cat: "Moral", val: 40, desc: "Kale içindeki herkesin omuz omuza savunmaya katılması." },
                { id: "ec19", emoji: "🪵", name: "Surlardan Yuvarlanan Alevli Tomruklar", cat: "Silah", val: 37, desc: "Merdivenle tırmanan düşman dalgalarını silip süpürür." },
                { id: "ec13", emoji: "🐊", name: "Hendekte Timsahlar & Kazıklı Tuzaklar", cat: "Savunma", val: 34, desc: "Sur dibine yüzerek yaklaşmayı imkânsız kılar." },
                { id: "ec18", emoji: "🔭", name: "Yüksek Gözetleme Kulesi & İşaret Ateşleri", cat: "İstihbarat", val: 31, desc: "Gece sızma girişimlerini kilometrelerce öteden görür." },
                { id: "ec20", emoji: "🐺", name: "Eğitimli Savaş Tazıları Birliği", cat: "Ordu", val: 28, desc: "Gece baskınlarında düşman okçularını dağıtır." },
                { id: "ec22", emoji: "🍷", name: "Asker Moralini Zirvede Tutan Ziyafet Mutfağı", cat: "Moral", val: 24, desc: "Sıcak çorba ve etle yorgunluğu unutturur." }
            ]
        },
        {
            id: "restoran",
            label: "🥙 Efsane Esnaf Lokantası",
            desc: "20$ ile kapısında her öğlen metrelerce kuyruk oluşacak restoranı kur!",
            coreCats: ["Mutfak", "Konum", "Malzeme", "Menü", "Hizmet"],
            cards: [
                { id: "rs1", emoji: "👨‍🍳", name: "40 Yıllık Usta Aşçıbaşı", cat: "Mutfak", val: 98, desc: "Eli değdiği her yemeği bağımlılık yapan efsane usta." },
                { id: "rs2", emoji: "📍", name: "İşlek Cadde Köşe Başı Dükkan", cat: "Konum", val: 95, desc: "Günde 50.000 kişinin önünden geçtiği altın lokasyon." },
                { id: "rs3", emoji: "🥩", name: "Özel Çiftlikten Günlük Et & Tereyağı", cat: "Malzeme", val: 91, desc: "Malzemeden asla çalmayan birinci sınıf hammadde." },
                { id: "rs21", emoji: "🏢", name: "Çevre Plazalarla Kurumsal Yemek Anlaşması", cat: "Ekonomi", val: 88, desc: "Her gün garantili 300 porsiyon sabit satış." },
                { id: "rs12", emoji: "🌯", name: "Közde Yaprak Döner Tezgâhı", cat: "Menü", val: 85, desc: "Öğlen 14.00'te tükenen özel terbiyeli yaprak döner." },
                { id: "rs7", emoji: "📱", name: "Viral Yemek Gurmesi Ziyareti", cat: "Reklam", val: 82, desc: "Tek videoyla 5 milyon izlenme ve 3 aylık rezervasyon." },
                { id: "rs10", emoji: "🧼", name: "Açık Mutfak & Sıfır Kusur Hijyen", cat: "Güven", val: 79, desc: "Herkesin gözü önünde tertemiz üretim." },
                { id: "rs11", emoji: "🍲", name: "12 Saat Kaynayan Efsane Kemik Suyu Çorba", cat: "Menü", val: 76, desc: "Sabah 06.00'da bile kapıda kuyruk yaptıran lezzet." },
                { id: "rs4", emoji: "🔥", name: "Meşe Odunlu Taş Fırın", cat: "Ekipman", val: 73, desc: "Pidesi, lahmacunu ve güveciyle mahalleyi kokusuyla çeker." },
                { id: "rs13", emoji: "💵", name: "Öğrenci & Esnaf Dostu Fiyat Politikası", cat: "Ekonomi", val: 70, desc: "Sürümden kazandıran bereketli fiyatlandırma." },
                { id: "rs6", emoji: "⚡", name: "Işık Hızında Güler Yüzlü Garsonlar", cat: "Hizmet", val: 67, desc: "Öğle arasında 15 dakikada yemeği masaya indiren ekip." },
                { id: "rs20", emoji: "⭐", name: "Google & Yemek Sitelerinde 4.9 Puan", cat: "İtibar", val: 64, desc: "Şehre gelen turistlerin ilk uğradığı nokta." },
                { id: "rs17", emoji: "🥣", name: "İspir Fasulyesi & Tereyağlı Pirinç Pilavı", cat: "Menü", val: 61, desc: "Esnaf lokantasının tartışmasız milli ikilisi." },
                { id: "rs8", emoji: "🛵", name: "Kendi Kurye Filosu & Sıcak Çanta", cat: "Paket", val: 58, desc: "Yemek uygulamalarına komisyon vermeden sıcak teslimat." },
                { id: "rs5", emoji: "🍮", name: "İmza Tatlı: Fırın Sütlaç & Künefe", cat: "Menü", val: 55, desc: "Sadece tatlısını yemek için şehir dışından gelenler olur." },
                { id: "rs9", emoji: "🥗", name: "Sınırsız Ücretsiz Meze & Çay İkramı", cat: "Müşteri", val: 52, desc: "Müşterinin gönlünü fetheden esnaf cömertliği." },
                { id: "rs15", emoji: "🥖", name: "Masaya Sıcak Gelen Kendi Tandır Ekmeğin", cat: "Malzeme", val: 49, desc: "Yemek gelmeden tereyağıyla bitirilen sıcacık ekmek." },
                { id: "rs24", emoji: "🌙", name: "Gece 03.00'e Kadar Açık Gece Servisi", cat: "Hizmet", val: 46, desc: "Gece acıkanların şehirdeki tek adresi." },
                { id: "rs14", emoji: "🌳", name: "Asma Altında Geniş Bahçe Oturma Alanı", cat: "Mekan", val: 43, desc: "Yaz akşamları esintide keyifli yemek ortamı." },
                { id: "rs22", emoji: "🧑‍💼", name: "Kasa Başında Herkesi İsmiyle Tanıyan Patron", cat: "Hizmet", val: 40, desc: "Müşteriye kendini evinde hissettiren samimiyet." },
                { id: "rs19", emoji: "❄️", name: "Güçlü Havalandırma & Klima Sistemi", cat: "Konfor", val: 37, desc: "Üstüne yemek kokusu sinmeden çıkma garantisi." },
                { id: "rs16", emoji: "🚗", name: "Dükkan Önü Ücretsiz Müşteri Otoparkı", cat: "Konum", val: 34, desc: "Aracıyla gelen müşterinin en sevdiği detay." },
                { id: "rs23", emoji: "🧆", name: "Anne Eli Değmiş Zeytinyağlılar Köşesi", cat: "Menü", val: 31, desc: "Hafif ve ev yemeği arayanların vazgeçilmezi." },
                { id: "rs18", emoji: "🍋", name: "Ev Yapımı Turşu & Yayık Ayranı", cat: "İçecek", val: 28, desc: "Köpüklü bakır maşrapada gelen tamamlayıcı." },
                { id: "rs25", emoji: "🧾", name: "Tüm Yemek Kartları Geçerli Hızlı POS", cat: "Hizmet", val: 24, desc: "Ödeme sırasında sıfır bekleme ve kolaylık." }
            ]
        },
        {
            id: "super_guc",
            label: "⚡ Süper Kahraman Güç Paketi",
            desc: "Evreni korumak için 20$ bütçeyle en yenilmez 5 süper gücü birleştir!",
            coreCats: ["Zaman", "Savunma", "Hareket", "Zihin", "Güç"],
            cards: [
                { id: "sp1", emoji: "⏳", name: "Zamanı Durdurma & Geri Alma", cat: "Zaman", val: 99, desc: "Yaptığın her hatayı düzeltme ve rakibi dondurma gücü." },
                { id: "sp20", emoji: "🍀", name: "Olasılıkları Değiştirme (Mutlak Şans)", cat: "Kader", val: 96, desc: "Binde birlik ihtimaller bile hep senin lehine işler." },
                { id: "sp4", emoji: "🧬", name: "Anında Hücre Yenilenmesi (Ölümsüzlük)", cat: "Savunma", val: 93, desc: "Hiçbir darbe ve hastalık sana kalıcı zarar veremez." },
                { id: "sp15", emoji: "🧪", name: "Dokunduğun Her Maddenin Yapısını Değiştirme", cat: "Madde", val: 90, desc: "Kurşunu çiçeğe, duvarı havaya dönüştürürsün." },
                { id: "sp3", emoji: "🧠", name: "Zihin Okuma & Kontrol", cat: "Zihin", val: 87, desc: "Kimse sana yalan söyleyemez, iradeleri yönlendirirsin." },
                { id: "sp19", emoji: "🧬", name: "Başkasının Süper Gücünü Kopyalama", cat: "Joker", val: 85, desc: "Karşındaki rakibin en iyi özelliğini anında alırsın." },
                { id: "sp2", emoji: "🌀", name: "Işınlanma (Teleportasyon)", cat: "Hareket", val: 82, desc: "Düşündüğün an dünyanın veya galaksinin öbür ucundasın." },
                { id: "sp8", emoji: "🔮", name: "Geleceği 24 Saat Önceden Görme", cat: "Öngörü", val: 79, desc: "Sana kurulacak hiçbir tuzak işe yaramaz." },
                { id: "sp11", emoji: "💨", name: "Işık Hızında Hareket (Speedforce)", cat: "Hareket", val: 76, desc: "Zaman senin için yavaş akar, kurşunları havada yakalarsın." },
                { id: "sp6", emoji: "🦾", name: "Sınırsız Fiziksel Güç & Uçuş", cat: "Güç", val: 73, desc: "Gökdelen kaldırır, ses hızında gökyüzünde süzülürsün." },
                { id: "sp7", emoji: "⚡", name: "Tüm Elementleri Kontrol Etme", cat: "Doğa", val: 70, desc: "Ateş, su, yıldırım ve toprağa hükmetme yeteneği." },
                { id: "sp25", emoji: "🔋", name: "Gelen Her Saldırı Enerjisini Emip Güçlenme", cat: "Savunma", val: 67, desc: "Sana vurdukça daha da güçlenirsin." },
                { id: "sp10", emoji: "🧲", name: "Telekinezi (Düşünceyle Nesne Kontrolü)", cat: "Zihin", val: 64, desc: "Elini bile kıpırdatmadan orduları durdurursun." },
                { id: "sp14", emoji: "🕳️", name: "Boyutlar Arası Portal Açma", cat: "Hareket", val: 61, desc: "Saldırıları rakibin kendine geri yönlendiren geçitler." },
                { id: "sp16", emoji: "🤖", name: "Tüm Teknoloji ve Makinelere Hükmetme", cat: "Teknoloji", val: 58, desc: "Dünyadaki tüm uydu, bilgisayar ve silahlar emrinde." },
                { id: "sp13", emoji: "🛡️", name: "Kırılmaz Enerji Kalkanı Oluşturma", cat: "Savunma", val: 55, desc: "Nükleer patlamayı bile durduran güç alanı." },
                { id: "sp12", emoji: "👥", name: "Kendini 100 Kişiye Kopyalama", cat: "Taktik", val: 52, desc: "Aynı anda 100 farklı yerde olup tek başına ordu kurarsın." },
                { id: "sp17", emoji: "🌑", name: "Yerçekimini Kontrol Etme", cat: "Fizik", val: 49, desc: "Düşmanları havaya uçurur veya yere mıhlarsın." },
                { id: "sp5", emoji: "👻", name: "Görünmezlik & Duvarlardan Geçme", cat: "Gizlilik", val: 46, desc: "Hiçbir kilit ve radar seni yakalayamaz." },
                { id: "sp24", emoji: "💤", name: "Rüyalara Girme & İllüzyon Yaratma", cat: "Zihin", val: 43, desc: "Rakibine gerçekle hayali ayırt ettirmezsin." },
                { id: "sp9", emoji: "🦊", name: "İstediğin Canlıya & İnsana Dönüşme", cat: "Dönüşüm", val: 40, desc: "Kusursuz kılık değiştirme ve hayvan yetenekleri." },
                { id: "sp18", emoji: "👁️", name: "Lazer Bakış & X-Ray Görüş", cat: "Saldırı", val: 37, desc: "Duvarların arkasını görür, bakışınla çelik kesersin." },
                { id: "sp23", emoji: "🌿", name: "Doğayı ve Tüm Canlıları Yönetme", cat: "Doğa", val: 34, desc: "Ormanlar ve hayvanlar ordun haline gelir." },
                { id: "sp21", emoji: "🐜", name: "Atom Boyutuna Küçülme & Devleşme", cat: "Boyut", val: 30, desc: "Gözle görülmez olup bir anda gökdelen boyuna çıkarsın." },
                { id: "sp22", emoji: "🔊", name: "Sonik Çığlık & Ses Dalgası Kontrolü", cat: "Saldırı", val: 26, desc: "Binaları titreten yıkıcı ses dalgaları." }
            ]
        },
        {
            id: "kamp",
            label: "🏕️ Vahşi Doğada Kış Kampı",
            desc: "-15 derecede Uludağ zirvesinde 3 gece! 20$ ile donmadan dönecek 5 ekipmanı al.",
            coreCats: ["Barınak", "Isınma", "Uyku", "Giyim", "Güvenlik"],
            cards: [
                { id: "km1", emoji: "⛺", name: "5 Mevsim Ekspedisyon Çadırı", cat: "Barınak", val: 98, desc: "Fırtınaya ve metrelerce kara dayanan termal çadır." },
                { id: "km3", emoji: "🔥", name: "Çadır İçi Portatif Odun Sobası", cat: "Isınma", val: 95, desc: "Çadırın içini hamam gibi yapan bacalı mini soba." },
                { id: "km2", emoji: "🛌", name: "-30°C Kaz Tüyü Uyku Tulumu", cat: "Uyku", val: 92, desc: "Dışarıda tipi varken içeride sıcacık uyuma garantisi." },
                { id: "km8", emoji: "📡", name: "Uydu SOS Acil Yardım Cihazı", cat: "Güvenlik", val: 89, desc: "Telefon çekmeyen zirvede kurtarma ekibini çağırır." },
                { id: "km4", emoji: "🥾", name: "Gore-Tex Dağcı Botu & Termal İçlik", cat: "Giyim", val: 86, desc: "Ayakların ve vücudun asla ıslanmaz ve üşümez." },
                { id: "km21", emoji: "🧥", name: "800 Fill Kaz Tüyü Ekspedisyon Montu", cat: "Giyim", val: 83, desc: "En sert rüzgârı bile içeri sokmayan zırh." },
                { id: "km11", emoji: "🧘", name: "Yüksek R-Değerli Şişme Termal Mat", cat: "Uyku", val: 79, desc: "Karın soğuğunun alttan vücuduna geçmesini keser." },
                { id: "km15", emoji: "🩹", name: "Hipotermi Battaniyesi & İlk Yardım Çantası", cat: "Sağlık", val: 76, desc: "Acil durumlarda vücut ısısını hızla geri kazandırır." },
                { id: "km5", emoji: "🍲", name: "Kamp Ocağı & Sucuk-Kuru Fasulye Stoğu", cat: "Yemek", val: 73, desc: "Karda sıcak yemek ve sınırsız çay keyfi." },
                { id: "km18", emoji: "🪣", name: "Kar Eritme Tenceresi & Su Filtresi", cat: "Su", val: 70, desc: "Donmuş doğada sınırsız içme suyu üretimi." },
                { id: "km14", emoji: "🪵", name: "Kuru Meşe Odunu & Çıra Paketi", cat: "Isınma", val: 67, desc: "Islak ormanda odun aramadan anında dev kamp ateşi." },
                { id: "km6", emoji: "🪓", name: "İsveç Çeliği Balta & Testere", cat: "Alet", val: 64, desc: "Ateş için odun kesme ve barınak güçlendirme." },
                { id: "km17", emoji: "🧭", name: "Çevrimdışı Topoğrafik GPS & Pusula", cat: "Navigasyon", val: 61, desc: "Sis çöktüğünde kamp yolunu kaybetmeme garantisi." },
                { id: "km12", emoji: "🧤", name: "Isıtmalı Dağcı Eldiveni & Kar Gözlüğü", cat: "Giyim", val: 58, desc: "Tipide körlüğü ve parmak donmasını önler." },
                { id: "km7", emoji: "🔋", name: "Soğuğa Dayanıklı Powerbank & Kafa Lambası", cat: "Enerji", val: 55, desc: "Saat 17.00'de kararan havada gözün kulağın olur." },
                { id: "km13", emoji: "🎿", name: "Kar Ayakkabısı (Hedik) & Baton Takımı", cat: "Ulaşım", val: 52, desc: "Beline kadar kara batmadan yürüme imkânı." },
                { id: "km16", emoji: "🍫", name: "Yüksek Kalorili Dağcı Kumanyası & Kuruyemiş", cat: "Enerji", val: 49, desc: "Soğukta harcanan enerjiyi anında yerine koyar." },
                { id: "km24", emoji: "🧦", name: "6 Çift Merinos Yünü Çorap & Ayak Isıtıcı", cat: "Konfor", val: 46, desc: "Kış kampının altın kuralı: Kuru ve sıcak ayaklar." },
                { id: "km22", emoji: "🪏", name: "Alüminyum Çığ Küreği & Kar Testeresi", cat: "Güvenlik", val: 43, desc: "Çadır yeri açma ve kar duvarı örme aracı." },
                { id: "km10", emoji: "🐻", name: "Ayı Kovucu Sprey & İşaret Fişeği", cat: "Savunma", val: 40, desc: "Vahşi hayvanlara karşı gece nöbeti güvencesi." },
                { id: "km9", emoji: "🫖", name: "48 Saat Sıcak Tutan Çelik Termos", cat: "Konfor", val: 37, desc: "Yürüyüş sırasında her an kaynar salep ve kahve." },
                { id: "km23", emoji: "📻", name: "Hava Durumu Telsizi", cat: "İstihbarat", val: 34, desc: "Yaklaşan fırtınayı saatler önceden haber verir." },
                { id: "km20", emoji: "🔦", name: "Çadır İçi Sıcak Işıklı Kamp Feneri", cat: "Aydınlatma", val: 30, desc: "Uzun kış gecelerinde sıcacık çadır atmosferi." },
                { id: "km19", emoji: "🪑", name: "Katlanır Kamp Sandalyesi & Post", cat: "Konfor", val: 26, desc: "Karın üstünde ateş başında kral gibi oturma keyfi." },
                { id: "km25", emoji: "🎸", name: "Kamp Ateşi Gitarı & Sıcak Çikolata Seti", cat: "Moral", val: 22, desc: "Kar yağarken yıldızların altında unutulmaz gece." }
            ]
        },
        {
            id: "festival",
            label: "🎪 3 Günlük Müzik Festivali",
            desc: "Çadırlı dev yaz festivali başlıyor! 20$ ile 3 günü kral gibi geçirecek 5'liyi kur.",
            coreCats: ["Giriş", "Uyku", "Yeme-İçme", "Hijyen", "Konfor"],
            cards: [
                { id: "fs1", emoji: "🎫", name: "Sahne Önü & Backstage VIP Bilekliği", cat: "Giriş", val: 98, desc: "Sanatçılarla kuliste tanışma ve en önden konser izleme." },
                { id: "fs2", emoji: "🚐", name: "Klimalı VIP Karavan Konaklama", cat: "Uyku", val: 95, desc: "Sıcak çadır yerine duşlu, yataklı serin karavan." },
                { id: "fs3", emoji: "🍻", name: "Sınırsız İçecek & Yemek Token Kartı", cat: "Yeme-İçme", val: 91, desc: "Festival içi fahiş fiyatlara takılmadan sınırsız ikram." },
                { id: "fs5", emoji: "🚿", name: "Özel Sıcak Duş & Temiz Tuvalet Kartı", cat: "Hijyen", val: 88, desc: "Festivalin en büyük lüksü: sıra beklemeden tertemiz duş." },
                { id: "fs11", emoji: "⛺", name: "Gölgelikli Karanlık Teknoloji Fresh&Black Çadır", cat: "Uyku", val: 84, desc: "Sabah güneşi vursa bile öğlene kadar serin uyku." },
                { id: "fs4", emoji: "🔋", name: "Dev Güneş Enerjili Şarj İstasyonu", cat: "Teknoloji", val: 80, desc: "Şarj kuyruğuna girmeden tüm grubun telefonunu doldurur." },
                { id: "fs12", emoji: "🍔", name: "Gurme Sokak Lezzetleri Sınırsız Pass", cat: "Yeme-İçme", val: 77, desc: "Burger, taco ve gece çorbası kuyruğunda VIP geçiş." },
                { id: "fs10", emoji: "🚕", name: "Festival Sonu Özel Transfer Aracı", cat: "Dönüş", val: 74, desc: "Pazar gecesi yorgun argın eve kapı önüne bırakılma." },
                { id: "fs7", emoji: "💊", name: "Baş Ağrısı, Güneş Kremi & Kulak Tıkacı Seti", cat: "Sağlık", val: 71, desc: "Sabah akşam ayıltan ve güneş çarpmasını önleyen kurtarıcı." },
                { id: "fs6", emoji: "🪑", name: "Gölgelikli Kamp Sandalyesi & Soğutucu", cat: "Konfor", val: 68, desc: "Konser aralarında gölgede buz gibi içecekle dinlenme." },
                { id: "fs14", emoji: "🎧", name: "Silent Disco & Gece After Party Girişi", cat: "Eğlence", val: 65, desc: "Ana sahne kapandıktan sonra sabaha kadar müzik." },
                { id: "fs16", emoji: "🔐", name: "Kilitli Emanet Dolabı & Güvenlik Kasası", cat: "Güvenlik", val: 62, desc: "Cüzdan, anahtar ve değerli eşyalar güvende." },
                { id: "fs15", emoji: "🛏️", name: "Çift Kişilik Elektrikli Şişme Yatak", cat: "Uyku", val: 59, desc: "Taşlı toprakta sırt ağrısı çekmeden ev konforu." },
                { id: "fs24", emoji: "🚗", name: "Sahne Arkası VIP Otopark Kartı", cat: "Ulaşım", val: 56, desc: "Eşyaları kilometrelerce taşımadan arabadan indirme." },
                { id: "fs9", emoji: "🌧️", name: "Su Geçirmez Panço & Çamur Çizmesi", cat: "Hazırlık", val: 53, desc: "Aniden bastıran yaz yağmurunda eğlenceyi bozmaz." },
                { id: "fs13", emoji: "🧊", name: "Sınırsız Buz & Soğuk Su Aboneliği", cat: "Konfor", val: 50, desc: "Öğle sıcağında hayat kurtaran ferahlık." },
                { id: "fs20", emoji: "☕", name: "Sabahları Ücretsiz Specialty Kahve & Kruvasan", cat: "Yeme-İçme", val: 47, desc: "Güne bomba gibi başlama ritüeli." },
                { id: "fs22", emoji: "💆", name: "Festival İçi Masaj & Dinlenme Hamak Alanı", cat: "Dinlenme", val: 44, desc: "Saatlerce ayakta zıpladıktan sonra bacakları sıfırlama." },
                { id: "fs18", emoji: "💦", name: "Taşınabilir Duş & Islak Mendil Ordusu", cat: "Hijyen", val: 41, desc: "Toz toprak içinde her an taze kalma sırrı." },
                { id: "fs19", emoji: "🚩", name: "Işıklı Dev Grup Totemi & Telsiz", cat: "İletişim", val: 38, desc: "Telefon çekmeyen kalabalıkta arkadaşlarını anında bul." },
                { id: "fs8", emoji: "📸", name: "Analog Fotoğraf Makinesi & Sınırsız Film", cat: "Anı", val: 35, desc: "Ömür boyu saklanacak efsane festival kareleri." },
                { id: "fs21", emoji: "🎡", name: "Festival Alanı Dönme Dolap & Lunapark Pass", cat: "Eğlence", val: 32, desc: "En yüksekten tüm festival kalabalığını izleme keyfi." },
                { id: "fs25", emoji: "🍉", name: "Öğle Sıcağında Soğuk Karpuz & Limonata Servisi", cat: "Keyif", val: 29, desc: "Çadır alanının en popüler noktası olma garantisi." },
                { id: "fs17", emoji: "👕", name: "Sınırsız Festival Merch & Tişört Kuponu", cat: "Hatıra", val: 26, desc: "Sevdiğin grupların imzalı tişört ve posterleri." },
                { id: "fs23", emoji: "🕶️", name: "Neon Festival Gözlükleri & Yüz Boyası Seti", cat: "Stil", val: 22, desc: "Gece kalabalığın en havalı ekibi olma garantisi." }
            ]
        },
        {
            id: "zengin",
            label: "💎 Milyarder Hayat Tarzı",
            desc: "Sınırsız servet simülasyonu! 20$ ile en havalı 5 lüks varlığı koleksiyonuna kat.",
            coreCats: ["Ulaşım", "Mülk", "Deniz", "Ayrıcalık", "Deneyim"],
            cards: [
                { id: "zg5", emoji: "🏝️", name: "Karayipler'de Özel Ada", cat: "Mülk", val: 99, desc: "Sadece senin davet ettiğin kişilerin girebildiği cennet." },
                { id: "zg1", emoji: "🛩️", name: "Özel Jet (Gulfstream G650)", cat: "Ulaşım", val: 96, desc: "Havalimanı sırası beklemeden istediğin ülkeye anında uçuş." },
                { id: "zg25", emoji: "💳", name: "Limitsiz Siyah Prestij Kart & Concierge", cat: "Ayrıcalık", val: 93, desc: "Dünyanın en dolu restoranında 5 dakikada masa açtıran güç." },
                { id: "zg2", emoji: "🛥️", name: "Helikopter Pistli Mega Yat", cat: "Deniz", val: 90, desc: "Akdeniz koylarında yüzen 5 yıldızlı saray." },
                { id: "zg3", emoji: "🏰", name: "İstanbul Boğazı'nda Tarihi Yalı", cat: "Mülk", val: 87, desc: "Özel rıhtımlı, paha biçilemez Boğaz manzaralı yalı." },
                { id: "zg10", emoji: "🚀", name: "Uzay Turizmi & Ay Yörüngesi Bileti", cat: "Deneyim", val: 84, desc: "Dünya'yı uzaydan izleyen sayılı insanlardan biri olma." },
                { id: "zg6", emoji: "⚽", name: "Avrupa'dan Bir Futbol Kulübü", cat: "Prestij", val: 81, desc: "Transferleri kendin yap, Şampiyonlar Ligi heyecanı yaşa." },
                { id: "zg15", emoji: "🧬", name: "Kişisel Uzun Ömür & Biyohacking Kliniği", cat: "Sağlık", val: 78, desc: "En iyi doktorlarla 120 yaşına kadar zinde kalma." },
                { id: "zg4", emoji: "🏎️", name: "10 Araçlık Süper Spor Garajı", cat: "Otomobil", val: 75, desc: "Ferrari, Bugatti ve klasik koleksiyon arabaları." },
                { id: "zg23", emoji: "🏙️", name: "New York Central Park Manzaralı Penthouse", cat: "Mülk", val: 72, desc: "Dünyanın merkezinde bulutların üzerinde yaşam." },
                { id: "zg11", emoji: "🏔️", name: "İsviçre Alpleri'nde Özel Pistli Dağ Evi", cat: "Mülk", val: 69, desc: "Kışın helikopterle inilen lüks kayak şalesi." },
                { id: "zg12", emoji: "🚁", name: "Şehir İçi Özel VIP Helikopter", cat: "Ulaşım", val: 66, desc: "İstanbul trafiğini 5 dakikada aşma lüksü." },
                { id: "zg7", emoji: "👨‍🍳", name: "7/24 Özel Michelin Yıldızlı Şef", cat: "Yaşam", val: 63, desc: "Canın ne isterse dünyanın en iyi malzemeleriyle masanda." },
                { id: "zg19", emoji: "🤖", name: "Tam Otomatik Yapay Zekâlı Akıllı Malikâne", cat: "Teknoloji", val: 60, desc: "Sesinle yönetilen, görünmez hizmetli sistem." },
                { id: "zg16", emoji: "🍇", name: "Toskana'da Tarihi Üzüm Bağı & Şato", cat: "Mülk", val: 57, desc: "İtalya'nın kalbinde kendi adını taşıyan malikâne." },
                { id: "zg22", emoji: "🤿", name: "Özel Lüks Denizaltı (Derin Okyanus)", cat: "Deniz", val: 54, desc: "Yatından ayrılıp okyanus tabanını keşfetme aracı." },
                { id: "zg9", emoji: "🛡️", name: "Eski Özel Kuvvetler Koruma Ekibi", cat: "Güvenlik", val: 51, desc: "Her an görünmez bir kalkan gibi seni koruyan profesyoneller." },
                { id: "zg17", emoji: "🏎️", name: "Formula 1 Paddock VIP Ömür Boyu Pass", cat: "Deneyim", val: 48, desc: "Tüm yarışları pit duvarından izleme ayrıcalığı." },
                { id: "zg13", emoji: "🖼️", name: "Özel Sanat Galerisi (Picasso & Van Gogh)", cat: "Koleksiyon", val: 45, desc: "Duvarlarında müzelik başyapıtlar." },
                { id: "zg24", emoji: "🎓", name: "Kendi Adını Taşıyan Teknoloji & Burs Vakfı", cat: "Miras", val: 42, desc: "Binlerce gencin hayatını değiştiren kalıcı iz." },
                { id: "zg8", emoji: "⌚", name: "Nadir Patek Philippe Saat Koleksiyonu", cat: "Aksesuar", val: 39, desc: "Değeri her yıl katlanan elit koleksiyon." },
                { id: "zg20", emoji: "🎤", name: "Doğum Günümde Özel Dünya Starı Konseri", cat: "Eğlence", val: 36, desc: "Sadece senin ve 50 arkadaşının önünde canlı konser." },
                { id: "zg14", emoji: "🎬", name: "Ev Altında IMAX Özel Sinema Salonu", cat: "Eğlence", val: 33, desc: "Vizyondaki filmleri evinde gala kalitesinde izleme." },
                { id: "zg21", emoji: "🏇", name: "Şampiyon Yarış Atları Çiftliği", cat: "Prestij", val: 29, desc: "Kraliyet kupalarında koşan safkanlar." },
                { id: "zg18", emoji: "👔", name: "İtalyan Terzilerden Özel Gardırop", cat: "Stil", val: 25, desc: "Sadece senin ölçülerine göre dikilen eşsiz parçalar." }
            ]
        },
        {
            id: "ideal_erkek",
            label: "💘 İdeal Erkek Sevgili Yapma",
            desc: "20$ bütçeyle hayalindeki ideal erkek sevgiliyi oluştur! En dengeli 5 özelliği kapan kazanır.",
            coreCats: ["Karakter", "İletişim", "Sadakat", "Mizah", "Vizyon"],
            cards: [
                { id: "ie1", emoji: "🛡️", name: "Sarsılmaz Güven & Sadakat", cat: "Sadakat", val: 98, desc: "Gözü senden başkasını görmeyen, sözünün eri duruş." },
                { id: "ie2", emoji: "🧠", name: "Yüksek Duygusal Zekâ", cat: "İletişim", val: 95, desc: "Seni konuşmadan anlayan, empati kurabilen olgunluk." },
                { id: "ie3", emoji: "💬", name: "Açık & Dürüst İletişim", cat: "İletişim", val: 92, desc: "Tribe girmeyen, sorunları sakince konuşarak çözen yapı." },
                { id: "ie4", emoji: "❤️", name: "Koşulsuz Sevgi & İlgi", cat: "Karakter", val: 90, desc: "Yoğun gününde bile seni hissettiren sıcak ilgi." },
                { id: "ie5", emoji: "🚀", name: "Kariyer & Hayat Vizyonu", cat: "Vizyon", val: 87, desc: "Hedefleri olan, kendi ayakları üzerinde duran gelecek planı." },
                { id: "ie6", emoji: "😂", name: "Zeki & Yerinde Mizah", cat: "Mizah", val: 85, desc: "En gergin anı bile tek espriyle yumuşatan neşe." },
                { id: "ie7", emoji: "🍳", name: "Mutfakta Harikalar Yaratan Şeflik", cat: "Yaşam", val: 82, desc: "Sürpriz akşam yemekleri ve pazar kahvaltıları." },
                { id: "ie8", emoji: "🏋️", name: "Fit & Bakımlı Fizik", cat: "Görünüm", val: 79, desc: "Spor yapan, sağlığına ve giyimine özen gösteren tarz." },
                { id: "ie9", emoji: "🧘", name: "Kriz Anında Soğukkanlılık", cat: "Karakter", val: 77, desc: "Panik yapmadan çözüm üreten sakin güç." },
                { id: "ie10", emoji: "🎁", name: "İnce Düşünceli Sürprizler", cat: "Romantizm", val: 74, desc: "Özel günleri unutmayan, küçük detaylarla mutlu eden." },
                { id: "ie11", emoji: "🤝", name: "Arkadaş Çevrene Saygı", cat: "Sosyal", val: 71, desc: "Sevdiklerinle iyi anlaşan, sınırları bilen uyum." },
                { id: "ie12", emoji: "💰", name: "Cömert & Hesaplı Denge", cat: "Vizyon", val: 69, desc: "Ne cimri ne savurgan, geleceği düşünen finansal akıl." },
                { id: "ie13", emoji: "🚗", name: "Güvenli & Keyifli Yol Arkadaşlığı", cat: "Yaşam", val: 66, desc: "Uzun yolda bile sıkılmadan sohbet edilen eşlik." },
                { id: "ie14", emoji: "🎵", name: "Harika Müzik & Film Zevki", cat: "Kültür", val: 63, desc: "Ortak playlistler ve bitmeyen gece sohbetleri." },
                { id: "ie15", emoji: "🐶", name: "Hayvan & Doğa Sevgisi", cat: "Karakter", val: 60, desc: "Sokak hayvanlarına bile şefkatle yaklaşan kalp." },
                { id: "ie16", emoji: "👔", name: "Her Ortama Yakışan Stil", cat: "Görünüm", val: 57, desc: "Abartısız ama her zaman şık ve temiz giyim." },
                { id: "ie17", emoji: "🛠️", name: "Evdeki Her İşi Çözen Pratiklik", cat: "Yaşam", val: 54, desc: "Ampulden mobilyaya her tamiratı halleden el becerisi." },
                { id: "ie18", emoji: "✈️", name: "Macera & Seyahat Ruhu", cat: "Sosyal", val: 51, desc: "Hafta sonu spontane rota çizebilen enerji." },
                { id: "ie19", emoji: "📖", name: "Genel Kültür & Merak", cat: "Kültür", val: 48, desc: "Her konuda iki kelam edebilen donanım." },
                { id: "ie20", emoji: "🕰️", name: "Dakiklik & Sözünde Durma", cat: "Karakter", val: 45, desc: "Seni asla bekletmeyen, zamanına saygı duyan." },
                { id: "ie21", emoji: "💐", name: "Sebepsiz Çiçek & Notlar", cat: "Romantizm", val: 42, desc: "Sıradan bir salı gününü güzelleştiren jest." },
                { id: "ie22", emoji: "🎮", name: "Kendi Alanına Saygı", cat: "İletişim", val: 39, desc: "Bireysel zamanlara ve hobilere alan tanıyan denge." },
                { id: "ie23", emoji: "📸", name: "Güzel Fotoğraf Çekme Yeteneği", cat: "Sosyal", val: 35, desc: "Tek seferde harika kare yakalayan sabır." },
                { id: "ie24", emoji: "☕", name: "Sabah Kahvesi Ritüeli", cat: "Yaşam", val: 31, desc: "Güne birlikte keyifle başlamayı sağlayan alışkanlık." },
                { id: "ie25", emoji: "🕺", name: "Düğün & Konserde Dans Enerjisi", cat: "Mizah", val: 27, desc: "Utanmadan eğlenebilen özgüvenli neşe." }
            ]
        },
        {
            id: "ideal_kiz",
            label: "💖 İdeal Kız Sevgili Yapma",
            desc: "20$ bütçeyle hayalindeki ideal kız sevgiliyi oluştur! En uyumlu 5 özelliği kapan kazanır.",
            coreCats: ["Karakter", "İletişim", "Sadakat", "Mizah", "Vizyon"],
            cards: [
                { id: "ik1", emoji: "💎", name: "Sonsuz Güven & Sadakat", cat: "Sadakat", val: 98, desc: "Her koşulda yanında duran, güven veren bağlılık." },
                { id: "ik2", emoji: "🌸", name: "Yüksek Empati & Şefkat", cat: "İletişim", val: 95, desc: "Ruh halini tek bakışta anlayan sıcak kalp." },
                { id: "ik3", emoji: "🗣️", name: "Net & Samimi İletişim", cat: "İletişim", val: 92, desc: "İma yerine ne istediğini açıkça söyleyen netlik." },
                { id: "ik4", emoji: "✨", name: "Pozitif Enerji & Neşe", cat: "Karakter", val: 90, desc: "Girdiği ortama ışık saçan, modunu yükselten aura." },
                { id: "ik5", emoji: "🎯", name: "Kendi Ayakları Üstünde Vizyon", cat: "Vizyon", val: 87, desc: "Hedefleri ve tutkuları olan bağımsız duruş." },
                { id: "ik6", emoji: "😄", name: "Tatlı & Zeki Espriler", cat: "Mizah", val: 85, desc: "Birlikte kahkahalara boğulduğun doğal mizah." },
                { id: "ik7", emoji: "🤗", name: "Zor Günde Destekleyici Omuz", cat: "Karakter", val: 82, desc: "En kötü gününde bile seni toparlayan güç." },
                { id: "ik8", emoji: "👗", name: "Zarif & Kendine Özgün Stil", cat: "Görünüm", val: 79, desc: "Her ortamda göz kamaştıran doğal şıklık." },
                { id: "ik9", emoji: "🍰", name: "Birlikte Mutfak & Tatlı Keyfi", cat: "Yaşam", val: 76, desc: "Beraber yemek yapıp gülüşülen sıcak akşamlar." },
                { id: "ik10", emoji: "💌", name: "Anlamlı Küçük Jestler", cat: "Romantizm", val: 73, desc: "El yazısı notlar ve düşünülmüş minik hediyeler." },
                { id: "ik11", emoji: "👯", name: "Arkadaşlarınla Harika Uyum", cat: "Sosyal", val: 70, desc: "Sosyal çevrenle kolayca kaynaşan sıcakkanlılık." },
                { id: "ik12", emoji: "⚖️", name: "Kıskançlıkta Sağlıklı Denge", cat: "Sadakat", val: 68, desc: "Sahiplenici ama asla boğmayan olgun sevgi." },
                { id: "ik13", emoji: "🌍", name: "Keşfetme & Seyahat Tutkusu", cat: "Sosyal", val: 65, desc: "Yeni yerler ve yeni tatlar denemeye açık ruh." },
                { id: "ik14", emoji: "🎬", name: "Ortak Dizi & Film Maratonu", cat: "Kültür", val: 62, desc: "Battaniye altında bitmeyen yorumlu film geceleri." },
                { id: "ik15", emoji: "🐾", name: "Merhamet & Hayvan Sevgisi", cat: "Karakter", val: 59, desc: "Canlılara karşı ince ve koruyucu yaklaşım." },
                { id: "ik16", emoji: "🧘‍♀️", name: "Olaylara Sakin & Mantıklı Bakış", cat: "Karakter", val: 56, desc: "Küçük şeyleri büyütmeyen huzurlu yaklaşım." },
                { id: "ik17", emoji: "📚", name: "Kültürlü & Sohbeti Saran Zekâ", cat: "Kültür", val: 53, desc: "Saatlerce sıkılmadan konuşulabilen derinlik." },
                { id: "ik18", emoji: "🎮", name: "Oyun & Rekabet Ruhu", cat: "Mizah", val: 50, desc: "Tavla, okey ya da konsolda tatlı rekabet." },
                { id: "ik19", emoji: "💸", name: "Ortak Gelecek & Bütçe Bilinci", cat: "Vizyon", val: 47, desc: "Birlikte plan yapabilen ayakları yere basan akıl." },
                { id: "ik20", emoji: "🌺", name: "Bakımlı & Doğal Güzellik", cat: "Görünüm", val: 44, desc: "Kendine özen gösteren taze ve doğal görünüm." },
                { id: "ik21", emoji: "🚗", name: "Yolculukta DJ & Eşlikçi", cat: "Yaşam", val: 41, desc: "Yolda şarkılara eşlik eden en iyi yardımcı pilot." },
                { id: "ik22", emoji: "🕒", name: "Özel Alana & Zamana Saygı", cat: "İletişim", val: 38, desc: "Hobilerine ve yalnız kalma ihtiyacına anlayış." },
                { id: "ik23", emoji: "📷", name: "Anıları Ölümsüzleştirme", cat: "Romantizm", val: 35, desc: "Birlikte geçirilen güzel anları albüm yapan özen." },
                { id: "ik24", emoji: "🍵", name: "Akşam Çayı & Sohbet Ritüeli", cat: "Yaşam", val: 31, desc: "Günün yorgunluğunu atan huzurlu paylaşım." },
                { id: "ik25", emoji: "🎶", name: "Konserde & Dans Pistinde Enerji", cat: "Mizah", val: 27, desc: "Anın tadını çıkaran özgür ve neşeli ruh." }
            ]
        }
    ];

    class NesinsenAuctionGame {
        constructor() {
            this.modal = document.getElementById("auctionModal");
            this.openBtn = document.getElementById("openAuctionBtn");
            this.closeBtn = document.getElementById("closeAuctionBtn");

            if (!this.modal || !this.openBtn) return;

            this.setupScreen = document.getElementById("aucSetupScreen");
            this.playScreen = document.getElementById("aucPlayScreen");
            this.resultScreen = document.getElementById("aucResultScreen");

            this.inputNameA = document.getElementById("aucNameA");
            this.inputNameB = document.getElementById("aucNameB");
            this.scenarioSelect = document.getElementById("aucScenarioSelect");
            this.judgePills = document.getElementById("aucJudgePills");
            this.btnStart = document.getElementById("btnAucStart");

            this.roundBadge = document.getElementById("aucRoundBadge");
            this.starterBadge = document.getElementById("aucStarterBadge");

            this.panelA = document.getElementById("aucPlayerPanelA");
            this.panelB = document.getElementById("aucPlayerPanelB");
            this.labelNameA = document.getElementById("aucLabelNameA");
            this.labelNameB = document.getElementById("aucLabelNameB");
            this.budgetAEl = document.getElementById("aucBudgetA");
            this.budgetBEl = document.getElementById("aucBudgetB");
            this.countAEl = document.getElementById("aucCountA");
            this.countBEl = document.getElementById("aucCountB");
            this.miniListA = document.getElementById("aucMiniListA");
            this.miniListB = document.getElementById("aucMiniListB");

            this.cardCatEl = document.getElementById("aucCardCat");
            this.cardEmojiEl = document.getElementById("aucCardEmoji");
            this.cardTitleEl = document.getElementById("aucCardTitle");
            this.cardDescEl = document.getElementById("aucCardDesc");

            this.bidStatusEl = document.getElementById("aucBidStatus");
            this.turnPromptEl = document.getElementById("aucTurnPrompt");
            this.bidButtonsRow = document.getElementById("aucBidButtonsRow");
            this.btnConcede = document.getElementById("btnAucConcede");
            this.autoNoticeEl = document.getElementById("aucAutoNotice");

            this.finalTitleA = document.getElementById("aucFinalTitleA");
            this.finalTitleB = document.getElementById("aucFinalTitleB");
            this.finalMetaA = document.getElementById("aucFinalMetaA");
            this.finalMetaB = document.getElementById("aucFinalMetaB");
            this.finalListA = document.getElementById("aucFinalListA");
            this.finalListB = document.getElementById("aucFinalListB");

            this.verdictBox = document.getElementById("aucVerdictBox");
            this.manualVoteBox = document.getElementById("aucManualVoteBox");
            this.btnVoteA = document.getElementById("btnAucVoteA");
            this.btnVoteB = document.getElementById("btnAucVoteB");
            this.btnVoteDraw = document.getElementById("btnAucVoteDraw");

            this.btnShare = document.getElementById("btnAucShare");
            this.btnRestart = document.getElementById("btnAucRestart");

            this.judgeMode = "ai";
            this.lastWinnerText = "";
            this.usedCardsByScenario = {};
            this.autoAssignTimer = null;
            this.gameSessionId = 0;

            this.populateScenarios();
            this.bindEvents();
            this.showSetup();
        }

        shuffleArray(arr) {
            const copy = arr.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        clearPendingTimers() {
            if (this.autoAssignTimer) {
                clearTimeout(this.autoAssignTimer);
                this.autoAssignTimer = null;
            }
        }

        populateScenarios() {
            if (!this.scenarioSelect) return;
            this.scenarioSelect.innerHTML = "";
            AUCTION_SCENARIOS.forEach((sc, idx) => {
                const opt = document.createElement("option");
                opt.value = sc.id;
                opt.textContent = `${idx + 1}. ${sc.label} (${sc.cards.length} Kart)`;
                this.scenarioSelect.appendChild(opt);
            });
        }

        drawDeckForScenario(scenario) {
            if (!this.usedCardsByScenario[scenario.id]) {
                this.usedCardsByScenario[scenario.id] = new Set();
            }
            const usedSet = this.usedCardsByScenario[scenario.id];
            const unseen = scenario.cards.filter((c) => !usedSet.has(c.id));

            let selected = [];
            if (unseen.length >= 10) {
                selected = this.shuffleArray(unseen).slice(0, 10);
            } else {
                selected = unseen.slice();
                usedSet.clear();
                const pickedIds = new Set(selected.map((c) => c.id));
                const refill = this.shuffleArray(scenario.cards.filter((c) => !pickedIds.has(c.id)))
                    .slice(0, 10 - selected.length);
                selected = selected.concat(refill);
            }

            selected.forEach((c) => usedSet.add(c.id));
            return this.shuffleArray(selected);
        }

        showSetup() {
            this.clearPendingTimers();
            this.gameSessionId++;
            this.setupScreen.classList.remove("hidden");
            this.playScreen.classList.add("hidden");
            this.resultScreen.classList.add("hidden");
        }

        startGame() {
            this.clearPendingTimers();
            this.gameSessionId++;

            const rawNameA = (this.inputNameA?.value || "").trim() || "Oyuncu A";
            const rawNameB = (this.inputNameB?.value || "").trim() || "Oyuncu B";
            const nameA = rawNameA;
            const nameB = rawNameB.toLowerCase() === rawNameA.toLowerCase() ? `${rawNameB} 2` : rawNameB;

            const scId = this.scenarioSelect?.value || AUCTION_SCENARIOS[0].id;
            const scenario = AUCTION_SCENARIOS.find((s) => s.id === scId) || AUCTION_SCENARIOS[0];

            this.state = {
                sessionId: this.gameSessionId,
                scenario,
                players: {
                    A: { id: "A", name: nameA, budget: 20, items: [] },
                    B: { id: "B", name: nameB, budget: 20, items: [] }
                },
                deck: this.drawDeckForScenario(scenario),
                roundIndex: 0,
                currentBid: null,
                highestBidder: null,
                activeTurn: "A"
            };

            this.setupScreen.classList.add("hidden");
            this.resultScreen.classList.add("hidden");
            this.playScreen.classList.remove("hidden");

            this.startRound();
        }

        startRound() {
            const { players, deck, roundIndex } = this.state;

            if (roundIndex >= deck.length) {
                this.finishGame();
                return;
            }

            if (players.A.items.length >= 5 || players.B.items.length >= 5) {
                const receiver = players.A.items.length < 5 ? players.A : players.B;
                const fullPlayer = receiver.id === "A" ? players.B : players.A;

                while (this.state.roundIndex < deck.length && receiver.items.length < 5) {
                    const card = deck[this.state.roundIndex];
                    receiver.items.push({ card, price: 0, autoAssigned: true });
                    this.state.roundIndex++;
                }

                this.updateHUD();
                this.autoNoticeEl.textContent = `⚡ ${fullPlayer.name} 5 seçeneği doldurdu! Kalan kartlar otomatik olarak ${receiver.name} hanesine eklendi.`;
                this.autoNoticeEl.classList.remove("hidden");
                this.bidButtonsRow.innerHTML = "";
                this.btnConcede.classList.add("hidden");

                this.autoAssignTimer = setTimeout(() => {
                    this.autoAssignTimer = null;
                    this.autoNoticeEl.classList.add("hidden");
                    this.finishGame();
                }, 1500);
                return;
            }

            const starter = roundIndex % 2 === 0 ? "A" : "B";
            this.state.currentBid = null;
            this.state.highestBidder = null;
            this.state.activeTurn = starter;

            this.autoNoticeEl.classList.add("hidden");
            this.renderCurrentCard();
            this.updateHUD();
            this.renderTurnControls();
        }

        renderCurrentCard() {
            const card = this.state.deck[this.state.roundIndex];
            const starterPlayer = this.state.players[this.state.roundIndex % 2 === 0 ? "A" : "B"];

            this.roundBadge.textContent = `Kart ${this.state.roundIndex + 1} / 10`;
            this.starterBadge.textContent = `Açılış Sırası: ${starterPlayer.name}`;

            this.cardCatEl.textContent = card.cat;
            this.cardEmojiEl.textContent = card.emoji;
            this.cardTitleEl.textContent = card.name;
            this.cardDescEl.textContent = card.desc;
        }

        updateHUD() {
            const { A, B } = this.state.players;
            this.labelNameA.textContent = A.name;
            this.labelNameB.textContent = B.name;
            this.budgetAEl.textContent = `${A.budget}$`;
            this.budgetBEl.textContent = `${B.budget}$`;
            this.countAEl.textContent = `${A.items.length}/5 Seçim`;
            this.countBEl.textContent = `${B.items.length}/5 Seçim`;

            this.panelA.classList.toggle("is-active-turn", this.state.activeTurn === "A");
            this.panelB.classList.toggle("is-active-turn", this.state.activeTurn === "B");

            this.miniListA.innerHTML = A.items
                .map((it) => `<span class="auc-chip">${it.card.emoji} ${this.escapeHtml(it.card.name)} <b>(${it.price}$)</b></span>`)
                .join("");
            this.miniListB.innerHTML = B.items
                .map((it) => `<span class="auc-chip">${it.card.emoji} ${this.escapeHtml(it.card.name)} <b>(${it.price}$)</b></span>`)
                .join("");
        }

        renderTurnControls() {
            const activePlayer = this.state.players[this.state.activeTurn];
            const isOpeningTurn = this.state.highestBidder === null;
            this.bidButtonsRow.innerHTML = "";

            if (isOpeningTurn) {
                this.btnConcede.classList.add("hidden");
                this.bidStatusEl.innerHTML = `Açılışı <b>${this.escapeHtml(activePlayer.name)}</b> yapıyor (Pas geçme yok, teklif zorunlu).`;
                this.turnPromptEl.textContent = `Sıra: ${activePlayer.name} (Kalan Bütçe: ${activePlayer.budget}$)`;

                if (activePlayer.budget === 0) {
                    const zeroBtn = document.createElement("button");
                    zeroBtn.type = "button";
                    zeroBtn.className = "auc-bid-btn is-zero";
                    zeroBtn.textContent = "0$ Ver Bana (Açılış Yap)";
                    zeroBtn.addEventListener("click", () => this.placeBid(0));
                    this.bidButtonsRow.appendChild(zeroBtn);
                } else {
                    this.renderAmountButtons(activePlayer, 1);
                }

                this.updateHUD();
                return;
            }

            const leader = this.state.players[this.state.highestBidder];
            const minRaise = this.state.currentBid + 1;

            this.bidStatusEl.innerHTML = `Aktif Teklif: <b>${this.escapeHtml(leader.name)} — ${this.state.currentBid}$</b>`;
            this.turnPromptEl.textContent = `Sıra: ${activePlayer.name} (Kalan Bütçe: ${activePlayer.budget}$)`;

            if (activePlayer.budget >= minRaise) {
                this.renderAmountButtons(activePlayer, minRaise);
            }

            this.btnConcede.classList.remove("hidden");
            this.btnConcede.textContent =
                this.state.currentBid === 0
                    ? `Al Senin Olsun (0$'a ${leader.name} Alsın)`
                    : `Çekil (${leader.name} ${this.state.currentBid}$'a Alsın)`;

            this.updateHUD();
        }

        renderAmountButtons(player, minAmount) {
            const steps = [0, 1, 2, 4];
            const amounts = Array.from(
                new Set(
                    steps
                        .map((s) => minAmount + s)
                        .filter((val) => val <= player.budget)
                )
            );

            amounts.forEach((amount) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "auc-bid-btn";
                btn.textContent = `${amount}$ Ver`;
                btn.addEventListener("click", () => this.placeBid(amount));
                this.bidButtonsRow.appendChild(btn);
            });

            if (!amounts.includes(player.budget) && player.budget > minAmount) {
                const allInBtn = document.createElement("button");
                allInBtn.type = "button";
                allInBtn.className = "auc-bid-btn is-allin";
                allInBtn.textContent = `All-In (${player.budget}$)`;
                allInBtn.addEventListener("click", () => this.placeBid(player.budget));
                this.bidButtonsRow.appendChild(allInBtn);
            }
        }

        placeBid(amount) {
            const activePlayer = this.state.players[this.state.activeTurn];
            if (amount > activePlayer.budget) return;

            this.state.currentBid = amount;
            this.state.highestBidder = activePlayer.id;

            const otherId = activePlayer.id === "A" ? "B" : "A";
            const otherPlayer = this.state.players[otherId];

            if (otherPlayer.budget <= amount) {
                this.awardCardTo(activePlayer.id, amount);
                return;
            }

            this.state.activeTurn = otherId;
            this.renderTurnControls();
        }

        handleConcede() {
            if (this.state.highestBidder === null) return;
            this.awardCardTo(this.state.highestBidder, this.state.currentBid);
        }

        awardCardTo(winnerId, price) {
            const winner = this.state.players[winnerId];
            const card = this.state.deck[this.state.roundIndex];

            winner.budget -= price;
            winner.items.push({ card, price, autoAssigned: false });
            this.state.roundIndex++;

            if (typeof showToast === "function") {
                showToast(`${card.emoji} ${card.name} → ${winner.name} (${price}$)`);
            }

            this.startRound();
        }

        evaluatePlayerDeck(player, scenario) {
            const items = player.items;
            const rawCardPower = items.reduce((sum, it) => sum + (it.card.val || 50), 0);

            // 1. Kategori Yayılımı ve Tekrar Cezası
            const catCounts = {};
            items.forEach((it) => {
                catCounts[it.card.cat] = (catCounts[it.card.cat] || 0) + 1;
            });

            const uniqueCats = Object.keys(catCounts);
            const uniqueCatCount = uniqueCats.length;

            // Farklı kategori başına +18 puan, aynı kategoriden 2'den fazla yığmaya -12 ceza
            let spreadBonus = uniqueCatCount * 18;
            let duplicatePenalty = 0;
            Object.values(catCounts).forEach((count) => {
                if (count > 2) {
                    duplicatePenalty += (count - 2) * 14;
                }
            });

            // 2. Temel İhtiyaç (Core Category) Kapsama Bonusu
            const coreCats = scenario.coreCats || [];
            const matchedCoreCount = coreCats.filter((c) => uniqueCats.includes(c)).length;
            const coreBonus = matchedCoreCount * 15;

            // 3. Bütçe & Fiyat/Performans Verimliliği (Kelepir Avcılığı)
            // Kartın gerçek değeri yüksek ama ödenen fiyat düşükse ekstra verimlilik puanı
            let bargainBonus = 0;
            let bestSteal = null;
            let bestStealScore = -999;

            items.forEach((it) => {
                const expectedFairPrice = Math.max(1, Math.round((it.card.val - 20) / 10)); // 25p->1$, 95p->8$
                const diff = expectedFairPrice - it.price;
                if (diff > 0) {
                    bargainBonus += diff * 4;
                }
                const valueRatio = it.card.val - it.price * 4;
                if (valueRatio > bestStealScore) {
                    bestStealScore = valueRatio;
                    bestSteal = it;
                }
            });

            // Kalan her 1$ için +2 taktiksel rezerv puanı (max 16)
            const budgetBonus = Math.min(16, player.budget * 2);

            const totalScore = Math.round(
                rawCardPower + spreadBonus + coreBonus + bargainBonus + budgetBonus - duplicatePenalty
            );

            const mvpItem = [...items].sort((a, b) => b.card.val - a.card.val)[0];
            const weakestItem = [...items].sort((a, b) => a.card.val - b.card.val)[0];

            return {
                player,
                rawCardPower,
                uniqueCatCount,
                matchedCoreCount,
                coreTotal: coreCats.length,
                spreadBonus,
                coreBonus,
                bargainBonus,
                budgetBonus,
                duplicatePenalty,
                totalScore,
                mvpItem,
                bestSteal,
                weakestItem
            };
        }

        finishGame() {
            this.playScreen.classList.add("hidden");
            this.resultScreen.classList.remove("hidden");
            if (typeof window.trackGameEvent === "function") {
                window.trackGameEvent("game_complete", "acik_arttirma", {
                    score_or_result: this.judgeMode
                });
            }

            const { A, B } = this.state.players;
            const evalA = this.evaluatePlayerDeck(A, this.state.scenario);
            const evalB = this.evaluatePlayerDeck(B, this.state.scenario);
            const isManualJudge = this.judgeMode !== "ai";

            if (isManualJudge) {
                this.finalTitleA.textContent = A.name;
                this.finalTitleB.textContent = B.name;
                this.finalMetaA.textContent = `Kalan: ${A.budget}$ · ${evalA.uniqueCatCount} Farklı Kategori`;
                this.finalMetaB.textContent = `Kalan: ${B.budget}$ · ${evalB.uniqueCatCount} Farklı Kategori`;

                this.finalListA.innerHTML = A.items
                    .map((it) => `<li><span>${it.card.emoji} ${this.escapeHtml(it.card.name)} <small style="opacity:.65">(${this.escapeHtml(it.card.cat)})</small></span><strong>${it.price}$</strong></li>`)
                    .join("");
                this.finalListB.innerHTML = B.items
                    .map((it) => `<li><span>${it.card.emoji} ${this.escapeHtml(it.card.name)} <small style="opacity:.65">(${this.escapeHtml(it.card.cat)})</small></span><strong>${it.price}$</strong></li>`)
                    .join("");

                this.verdictBox.classList.add("hidden");
                this.manualVoteBox.classList.remove("hidden");
                this.btnVoteA.textContent = `🏆 ${A.name} Kazandı`;
                this.btnVoteB.textContent = `🏆 ${B.name} Kazandı`;
                this.lastWinnerText = "Karar oyunculara bırakıldı";
            } else {
                this.finalTitleA.textContent = `${A.name} (${evalA.totalScore} Puan)`;
                this.finalTitleB.textContent = `${B.name} (${evalB.totalScore} Puan)`;
                this.finalMetaA.textContent = `Kalan: ${A.budget}$ · ${evalA.uniqueCatCount} Farklı Kategori · Güç: ${evalA.rawCardPower}`;
                this.finalMetaB.textContent = `Kalan: ${B.budget}$ · ${evalB.uniqueCatCount} Farklı Kategori · Güç: ${evalB.rawCardPower}`;

                this.finalListA.innerHTML = A.items
                    .map((it) => `<li><span>${it.card.emoji} ${this.escapeHtml(it.card.name)} <small style="opacity:.65">(${it.card.val}p · ${this.escapeHtml(it.card.cat)})</small></span><strong>${it.price}$</strong></li>`)
                    .join("");
                this.finalListB.innerHTML = B.items
                    .map((it) => `<li><span>${it.card.emoji} ${this.escapeHtml(it.card.name)} <small style="opacity:.65">(${it.card.val}p · ${this.escapeHtml(it.card.cat)})</small></span><strong>${it.price}$</strong></li>`)
                    .join("");

                this.manualVoteBox.classList.add("hidden");
                this.verdictBox.classList.remove("hidden");
                this.runSmartJudge(evalA, evalB);
            }
        }

        runSmartJudge(evalA, evalB) {
            const isDraw = evalA.totalScore === evalB.totalScore;
            if (isDraw) {
                this.lastWinnerText = `Berabere (${evalA.totalScore} - ${evalB.totalScore} Puan)`;
                this.verdictBox.innerHTML = `
                    <div class="auc-verdict-head">⚖️ İnanılmaz Dengeli Kapışma: Berabere! (${evalA.totalScore} Puan)</div>
                    <p>İki oyuncu da hem gizli kart değerlerinde hem kategori yayılımında birebir aynı toplam skora ulaştı!</p>
                `;
                return;
            }

            const win = evalA.totalScore > evalB.totalScore ? evalA : evalB;
            const lose = win.player.id === "A" ? evalB : evalA;
            const diff = win.totalScore - lose.totalScore;

            this.lastWinnerText = `${win.player.name} Kazandı (${win.totalScore} - ${lose.totalScore} Puan)`;

            const stealText = win.bestSteal
                ? `özellikle <b>${win.bestSteal.card.val} güç değerindeki ${this.escapeHtml(win.bestSteal.card.name)}</b> kartını <b>${win.bestSteal.price}$</b>'a kapatması`
                : `<b>${this.escapeHtml(win.mvpItem.card.name)}</b> (${win.mvpItem.card.val}p) hamlesi`;

            let reasonDetail = "";
            if (win.uniqueCatCount > lose.uniqueCatCount) {
                reasonDetail = `${win.uniqueCatCount} farklı kategoriye yayılan dengeli dağılımı (${lose.player.name} ${lose.uniqueCatCount} kategoride kaldı)`;
            } else if (win.rawCardPower > lose.rawCardPower) {
                reasonDetail = `toplam ${win.rawCardPower} gizli kart gücüne ulaşan yüksek kaliteli seçimleri`;
            } else {
                reasonDetail = `bütçe verimliliği ve temel ihtiyaçları eksiksiz kapatması`;
            }

            this.verdictBox.innerHTML = `
                <div class="auc-verdict-head">🏆 Kazanan: ${this.escapeHtml(win.player.name)} (${win.totalScore} Puan · +${diff} Fark)</div>
                <p><b>${this.escapeHtml(win.player.name)}</b>, ${stealText} ve ${reasonDetail} sayesinde toplam <b>${win.totalScore} puana</b> ulaşarak <b>${this.escapeHtml(lose.player.name)}</b> (${lose.totalScore} puan) karşısında galip geldi.</p>
            `;
        }

        escapeHtml(str) {
            return String(str || "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;");
        }

        selectManualWinner(winnerLabel) {
            this.lastWinnerText = winnerLabel;
            this.manualVoteBox.classList.add("hidden");
            this.verdictBox.classList.remove("hidden");
            this.verdictBox.innerHTML = `
                <div class="auc-verdict-head">🏅 Ortak Karar: ${this.escapeHtml(winnerLabel)}!</div>
                <p>İki oyuncu kendi listelerini savundu ve masadan kazanan olarak <b>${this.escapeHtml(winnerLabel)}</b> çıktı.</p>
            `;
        }

        copyShareResult() {
            const { A, B } = this.state.players;
            const evalA = this.evaluatePlayerDeck(A, this.state.scenario);
            const evalB = this.evaluatePlayerDeck(B, this.state.scenario);
            const isManualJudge = this.judgeMode !== "ai";

            const listAText = A.items
                .map((i) => isManualJudge
                    ? `${i.card.emoji} ${i.card.name} (${i.price}$)`
                    : `${i.card.emoji} ${i.card.name} [${i.card.val}p] (${i.price}$)`)
                .join("\n");
            const listBText = B.items
                .map((i) => isManualJudge
                    ? `${i.card.emoji} ${i.card.name} (${i.price}$)`
                    : `${i.card.emoji} ${i.card.name} [${i.card.val}p] (${i.price}$)`)
                .join("\n");

            const headerA = isManualJudge
                ? `🔹 ${A.name} (Kalan: ${A.budget}$):`
                : `🔹 ${A.name} — ${evalA.totalScore} Puan (Kalan: ${A.budget}$):`;
            const headerB = isManualJudge
                ? `🔸 ${B.name} (Kalan: ${B.budget}$):`
                : `🔸 ${B.name} — ${evalB.totalScore} Puan (Kalan: ${B.budget}$):`;

            const shareText = [
                `nesinsen.com.tr · 20$ Açık Arttırma (${this.state.scenario.label})`,
                `Sonuç: ${this.lastWinnerText}`,
                ``,
                headerA,
                listAText,
                ``,
                headerB,
                listBText,
                ``,
                `Sen de arkadaşınla kapış: https://nesinsen.com.tr`
            ].join("\n");

            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(shareText).then(() => {
                if (typeof showToast === "function") {
                    showToast("Açık arttırma sonucu panoya kopyalandı!");
                }
            });
        }

        bindEvents() {
            this.openBtn.addEventListener("click", () => {
                this.modal.classList.remove("hidden");
                this.showSetup();
                if (typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_open", "acik_arttirma", { source: "modal" });
                }
            });

            this.closeBtn.addEventListener("click", () => {
                if (this.resultScreen && this.resultScreen.classList.contains("hidden") && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_exit", "acik_arttirma");
                }
                this.clearPendingTimers();
                this.gameSessionId++;
                this.modal.classList.add("hidden");
            });

            this.modal.addEventListener("click", (e) => {
                if (e.target === this.modal) {
                    if (this.resultScreen && this.resultScreen.classList.contains("hidden") && typeof window.trackGameEvent === "function") {
                        window.trackGameEvent("game_exit", "acik_arttirma");
                    }
                    this.clearPendingTimers();
                    this.gameSessionId++;
                    this.modal.classList.add("hidden");
                }
            });

            this.judgePills.addEventListener("click", (e) => {
                const btn = e.target.closest(".auc-judge-btn");
                if (!btn) return;
                this.judgePills.querySelectorAll(".auc-judge-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                this.judgeMode = btn.dataset.judge;
            });

            this.btnStart.addEventListener("click", () => this.startGame());
            this.btnConcede.addEventListener("click", () => this.handleConcede());
            this.btnShare.addEventListener("click", () => this.copyShareResult());
            this.btnRestart.addEventListener("click", () => this.showSetup());

            this.btnVoteA.addEventListener("click", () => this.selectManualWinner(`${this.state.players.A.name} Kazandı`));
            this.btnVoteB.addEventListener("click", () => this.selectManualWinner(`${this.state.players.B.name} Kazandı`));
            this.btnVoteDraw.addEventListener("click", () => this.selectManualWinner("Berabere Kaldınız"));

            document.addEventListener("keydown", (e) => {
                if (this.modal.classList.contains("hidden")) return;
                if (e.key === "Escape") {
                    this.clearPendingTimers();
                    this.gameSessionId++;
                    this.modal.classList.add("hidden");
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        new NesinsenAuctionGame();
    });
})();
