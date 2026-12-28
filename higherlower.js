(function () {
    const HL_ITEMS = [
        // NÜFUS (İlçe & Şehir - TÜİK verileri)
        { id: "n1", cat: "nufus", catLabel: "Nüfus", title: "Esenyurt İlçe Nüfusu", sub: "İstanbul · Türkiye'nin en kalabalık ilçesi", value: 988000, unit: "kişi", fact: "Tek başına 55'ten fazla ilden daha kalabalık bir ilçe." },
        { id: "n2", cat: "nufus", catLabel: "Nüfus", title: "Çankaya İlçe Nüfusu", sub: "Ankara · Başkentin merkezi", value: 947000, unit: "kişi", fact: "Gündüz nüfusu memurlar ve öğrencilerle 2 milyonu aşıyor." },
        { id: "n3", cat: "nufus", catLabel: "Nüfus", title: "Keçiören İlçe Nüfusu", sub: "Ankara", value: 932000, unit: "kişi", fact: "Çankaya ile yıllardır Ankara birinciliği için yarışıyor." },
        { id: "n4", cat: "nufus", catLabel: "Nüfus", title: "Şahinbey İlçe Nüfusu", sub: "Gaziantep", value: 946000, unit: "kişi", fact: "Gaziantep'in neredeyse yarısı tek başına bu ilçede yaşıyor." },
        { id: "n5", cat: "nufus", catLabel: "Nüfus", title: "Osmangazi İlçe Nüfusu", sub: "Bursa", value: 885000, unit: "kişi", fact: "Bursa'nın tarihi kalbi ve en kalabalık ilçesi." },
        { id: "n6", cat: "nufus", catLabel: "Nüfus", title: "Seyhan İlçe Nüfusu", sub: "Adana", value: 787000, unit: "kişi", fact: "Adana'nın en yoğun nüfuslu merkez ilçesi." },
        { id: "n7", cat: "nufus", catLabel: "Nüfus", title: "Kadıköy İlçe Nüfusu", sub: "İstanbul · Anadolu Yakası", value: 462000, unit: "kişi", fact: "Hafta sonu gelenlerle nüfusu katlansa da yerleşik nüfusu yarım milyonun altında." },
        { id: "n8", cat: "nufus", catLabel: "Nüfus", title: "Beşiktaş İlçe Nüfusu", sub: "İstanbul · Boğaz hattı", value: 167000, unit: "kişi", fact: "Yüzölçümü küçük olduğu için yerleşik nüfusu sanılandan çok daha az." },
        { id: "n9", cat: "nufus", catLabel: "Nüfus", title: "Nilüfer İlçe Nüfusu", sub: "Bursa", value: 561000, unit: "kişi", fact: "Son 20 yılda nüfusu en hızlı büyüyen ilçelerden biri." },
        { id: "n10", cat: "nufus", catLabel: "Nüfus", title: "Konak İlçe Nüfusu", sub: "İzmir · Tarihi merkez", value: 322000, unit: "kişi", fact: "İzmir'in kalbi olsa da Buca ve Karabağlar'ın gerisinde." },
        { id: "n11", cat: "nufus", catLabel: "Nüfus", title: "Buca İlçe Nüfusu", sub: "İzmir · En kalabalık ilçe", value: 523000, unit: "kişi", fact: "Üniversite öğrencilerinin de etkisiyle İzmir'in nüfus lideri." },
        { id: "n12", cat: "nufus", catLabel: "Nüfus", title: "Bayburt İl Nüfusu", sub: "Karadeniz Bölgesi · İl geneli", value: 83600, unit: "kişi", fact: "Türkiye'nin en az nüfuslu ili unvanını sık sık Tunceli ile paylaşıyor." },
        { id: "n13", cat: "nufus", catLabel: "Nüfus", title: "Tunceli İl Nüfusu", sub: "Doğu Anadolu · İl geneli", value: 86600, unit: "kişi", fact: "Okuryazarlık oranında zirvede, nüfus yoğunluğunda en altta." },
        { id: "n14", cat: "nufus", catLabel: "Nüfus", title: "Yalova İl Nüfusu", sub: "Marmara Bölgesi · İl geneli", value: 307000, unit: "kişi", fact: "Türkiye'nin yüzölçümü en küçük ili olmasına rağmen 300 bini geçti." },
        { id: "n15", cat: "nufus", catLabel: "Nüfus", title: "Eskişehir İl Nüfusu", sub: "İç Anadolu · İl geneli", value: 921000, unit: "kişi", fact: "Öğrenci şehri kimliğiyle 1 milyon sınırına dayanmış durumda." },
        { id: "n16", cat: "nufus", catLabel: "Nüfus", title: "Denizli İl Nüfusu", sub: "Ege Bölgesi · İl geneli", value: 1061000, unit: "kişi", fact: "Ege'nin İzmir, Manisa ve Aydın'dan sonraki büyük sanayi ve turizm şehri." },
        { id: "n17", cat: "nufus", catLabel: "Nüfus", title: "Çeşme İlçe Nüfusu", sub: "İzmir · Kışlık yerleşik nüfus", value: 50800, unit: "kişi", fact: "Yazın 1 milyonu bulsa da kışın sakin bir sahil kasabası." },
        { id: "n18", cat: "nufus", catLabel: "Nüfus", title: "Bodrum İlçe Nüfusu", sub: "Muğla · Kışlık yerleşik nüfus", value: 203000, unit: "kişi", fact: "Pandemi sonrası kalıcı göçle 200 bin barajını aştı." },
        { id: "n19", cat: "nufus", catLabel: "Nüfus", title: "Alanya İlçe Nüfusu", sub: "Antalya", value: 361000, unit: "kişi", fact: "Türkiye'deki 30'dan fazla ilden daha büyük bir ilçe." },
        { id: "n20", cat: "nufus", catLabel: "Nüfus", title: "İzlanda Ülke Nüfusu", sub: "Kuzey Avrupa · Ada ülkesi", value: 389000, unit: "kişi", fact: "Koca ülkenin nüfusu İstanbul'daki orta ölçekli tek bir ilçe kadar." },

        // DİZİ & SİNEMA (Bölüm Sayıları & Vizyon / İzlenme)
        { id: "d1", cat: "dizi", catLabel: "Dizi & Film", title: "Kurtlar Vadisi (İlk Seri)", sub: "2003–2005 · Toplam bölüm", value: 97, unit: "bölüm", fact: "97. bölümde Los Angeles'ta çekilen finalle efsaneleşti." },
        { id: "d2", cat: "dizi", catLabel: "Dizi & Film", title: "Ezel Dizisi", sub: "2009–2011 · Toplam bölüm", value: 71, unit: "bölüm", fact: "Ramiz Dayı replikleri hâlâ her yerde ama sadece 71 bölüm sürdü." },
        { id: "d3", cat: "dizi", catLabel: "Dizi & Film", title: "Aşk-ı Memnu", sub: "2008–2010 · Toplam bölüm", value: 79, unit: "bölüm", fact: "Her yaz tekrarları yayınlandığı için 300 bölüm gibi hissediliyor." },
        { id: "d4", cat: "dizi", catLabel: "Dizi & Film", title: "Avrupa Yakası", sub: "2004–2009 · Toplam bölüm", value: 190, unit: "bölüm", fact: "6 sezon boyunca 190 bölümle Türk sit-com tarihinin zirvelerinden." },
        { id: "d5", cat: "dizi", catLabel: "Dizi & Film", title: "Leyla ile Mecnun (TRT Dönemi)", sub: "2011–2013 · İlk 3 sezon", value: 104, unit: "bölüm", fact: "TRT'deki 104. bölüm yayınlanamadan yayından kaldırılmıştı." },
        { id: "d6", cat: "dizi", catLabel: "Dizi & Film", title: "Behzat Ç. (İlk TV Serisi)", sub: "2010–2013 · Star TV dönemi", value: 96, unit: "bölüm", fact: "Ankara'nın gri sokaklarında tam 96 bölüm boyunca cinayet çözüldü." },
        { id: "d7", cat: "dizi", catLabel: "Dizi & Film", title: "Yaprak Dökümü", sub: "2006–2010 · Toplam bölüm", value: 174, unit: "bölüm", fact: "Ali Rıza Bey'in ağzının tadı 174 bölüm boyunca hiç yerine gelmedi." },
        { id: "d8", cat: "dizi", catLabel: "Dizi & Film", title: "Muhteşem Yüzyıl", sub: "2011–2014 · Toplam bölüm", value: 139, unit: "bölüm", fact: "Dünyada 500 milyondan fazla izleyiciye ulaşan 139 bölümlük dev yapım." },
        { id: "d9", cat: "dizi", catLabel: "Dizi & Film", title: "Kuzey Güney", sub: "2011–2013 · Toplam bölüm", value: 80, unit: "bölüm", fact: "Kurabiye var simit var kavgası 80 bölüme sığdı." },
        { id: "d10", cat: "dizi", catLabel: "Dizi & Film", title: "İçerde Dizisi", sub: "2016–2017 · Tek sezon", value: 39, unit: "bölüm", fact: "Planlandığı gibi tek sezonda 39. bölümde tadında final yaptı." },
        { id: "d11", cat: "dizi", catLabel: "Dizi & Film", title: "Çukur Dizisi", sub: "2017–2021 · Toplam bölüm", value: 131, unit: "bölüm", fact: "4 sezon boyunca duvar yazıları ve müzikleriyle gündemden düşmedi." },
        { id: "d12", cat: "dizi", catLabel: "Dizi & Film", title: "Diriliş: Ertuğrul", sub: "2014–2019 · Toplam bölüm", value: 150, unit: "bölüm", fact: "5 sezon ve tam 150 bölüm sürdü." },
        { id: "d13", cat: "dizi", catLabel: "Dizi & Film", title: "Suskunlar Dizisi", sub: "2012 · Toplam bölüm", value: 28, unit: "bölüm", fact: "Kısa ama en vurucu Türk dramalarından biri: sadece 28 bölüm." },
        { id: "d14", cat: "dizi", catLabel: "Dizi & Film", title: "Friends (Yabancı Dizi)", sub: "1994–2004 · 10 sezon toplamı", value: 236, unit: "bölüm", fact: "10 sezonun tamamı 236 bölümden oluşuyor." },
        { id: "d15", cat: "dizi", catLabel: "Dizi & Film", title: "Breaking Bad", sub: "2008–2013 · 5 sezon toplamı", value: 62, unit: "bölüm", fact: "Televizyon tarihinin en yüksek puanlı dizisi sadece 62 bölüm." },
        { id: "d16", cat: "dizi", catLabel: "Dizi & Film", title: "Game of Thrones", sub: "2011–2019 · 8 sezon toplamı", value: 73, unit: "bölüm", fact: "8 sezon sürse de toplam bölüm sayısı 73'te kaldı." },
        { id: "d17", cat: "dizi", catLabel: "Dizi & Film", title: "Recep İvedik 5 Sinema Seyircisi", sub: "2017 · Türk sinema rekoru", value: 7437000, unit: "seyirci", fact: "7,4 milyon biletle Türkiye'de tüm zamanların en çok izlenen sinema filmi." },
        { id: "d18", cat: "dizi", catLabel: "Dizi & Film", title: "Bergen Filmi Sinema Seyircisi", sub: "2022 · Biyografi rekoru", value: 5484000, unit: "seyirci", fact: "Drama türündeki tüm gişe rekorlarını altüst etti." },
        { id: "d19", cat: "dizi", catLabel: "Dizi & Film", title: "Ayla Filmi Sinema Seyircisi", sub: "2017 · Toplam bilet", value: 5589000, unit: "seyirci", fact: "5,5 milyonun üzerinde izleyiciyle salonları doldurdu." },
        { id: "d20", cat: "dizi", catLabel: "Dizi & Film", title: "G.O.R.A. Sinema Seyircisi", sub: "2004 · Cem Yılmaz klasiği", value: 4001000, unit: "seyirci", fact: "2004 şartlarında 4 milyon seyirciyi geçerek dönemine damga vurdu." },

        // SPOR & FUTBOL TARİHİ
        { id: "s1", cat: "spor", catLabel: "Spor", title: "Hakan Şükür Süper Lig Golü", sub: "Lig tarihinin en golcü ismi", value: 249, unit: "gol", fact: "Süper Lig tarihinde 249 golle ulaşılması güç bir rekorun sahibi." },
        { id: "s2", cat: "spor", catLabel: "Spor", title: "Tanju Çolak Süper Lig Golü", sub: "Avrupa Altın Ayakkabı sahibi", value: 240, unit: "gol", fact: "Tek sezonda 39 gol atma rekoru da hâlâ ona ait." },
        { id: "s3", cat: "spor", catLabel: "Spor", title: "Metin Oktay Süper Lig Golü", sub: "Taçsız Kral · 1959 sonrası", value: 217, unit: "gol", fact: "1959 öncesi İstanbul Ligi golleri hariç sadece Süper Lig'de 217 golü var." },
        { id: "s4", cat: "spor", catLabel: "Spor", title: "Burak Yılmaz Süper Lig Golü", sub: "Dört büyüklerde oynayan golcü", value: 188, unit: "gol", fact: "Dört büyüklerin tamamında forma giyip 188 lig golüne ulaştı." },
        { id: "s5", cat: "spor", catLabel: "Spor", title: "Alex de Souza FB Resmi Golü", sub: "2004–2012 · Tüm kulvarlar", value: 171, unit: "gol", fact: "344 resmi maçta 171 gol ve 146 asistle heykelini diktirdi." },
        { id: "s6", cat: "spor", catLabel: "Spor", title: "Sergen Yalçın Süper Lig Golü", sub: "Dört büyüklerde oynayan 10 numara", value: 105, unit: "gol", fact: "Orta saha oynamasına rağmen 100'ler kulübüne girmeyi başardı." },
        { id: "s7", cat: "spor", catLabel: "Spor", title: "Rüştü Reçber A Milli Maç Sayısı", sub: "Milli forma rekoru", value: 120, unit: "maç", fact: "120 kez A Milli formayı giyerek Türkiye tarihinin zirvesinde yer alıyor." },
        { id: "s8", cat: "spor", catLabel: "Spor", title: "Arda Turan A Milli Maç Sayısı", sub: "A Milli Takım kariyeri", value: 100, unit: "maç", fact: "Tam 100 kez A Milli Takım formasıyla sahaya çıktı." },
        { id: "s9", cat: "spor", catLabel: "Spor", title: "Fenerbahçe 1988-89 Sezonu Golü", sub: "Süper Lig tek sezon gol rekoru", value: 103, unit: "gol", fact: "36 maçta 103 gol atarak '103 Gollü Şampiyon' unvanını aldı." },
        { id: "s10", cat: "spor", catLabel: "Spor", title: "Umut Bulut Süper Lig Maç Sayısı", sub: "Lig tarihinin en çok oynayanı", value: 515, unit: "maç", fact: "Oğuz Çetin'in 503 maçlık rekorunu geçerek 515 maça ulaştı." },
        { id: "s11", cat: "spor", catLabel: "Spor", title: "Cüneyt Çakır Süper Lig Maçı", sub: "Yönettiği toplam lig maçı", value: 387, unit: "maç", fact: "İki Dünya Kupası yarı finali dahil ligde 387 maç yönetti." },
        { id: "s12", cat: "spor", catLabel: "Spor", title: "Naim Süleymanoğlu Dünya Rekoru", sub: "Kariyer boyunca kırdığı rekor", value: 46, unit: "rekor", fact: "Kendi ağırlığının 3 katından fazlasını kaldırarak 46 dünya rekoru kırdı." },
        { id: "s13", cat: "spor", catLabel: "Spor", title: "Sabri Sarıoğlu Galatasaray Maçı", sub: "Tüm kulvarlar resmi maç", value: 475, unit: "maç", fact: "Galatasaray formasıyla tam 475 resmi maça çıktı." },
        { id: "s14", cat: "spor", catLabel: "Spor", title: "Fernando Muslera Süper Lig Maçı", sub: "Yabancı oyuncu lig rekoru", value: 443, unit: "maç", fact: "Süper Lig tarihinde en çok forma giyen yabancı futbolcu." },
        { id: "s15", cat: "spor", catLabel: "Spor", title: "Michael Jordan NBA Kariyer Ortalaması", sub: "Maç başı sayı (yuvarlanmış)", value: 30, unit: "sayı", fact: "30.12 sayı ortalamasıyla NBA tarihinin en yüksek kariyer ortalamasına sahip." },
        { id: "s16", cat: "spor", catLabel: "Spor", title: "Usain Bolt 100m Rekor Hızı", sub: "En yüksek anlık hız (km/s)", value: 44, unit: "km/s", fact: "2009 Berlin'de 9.58 koşarken saatte 44.72 km hıza ulaştı." },

        // COĞRAFYA & REKORLAR
        { id: "c1", cat: "cografya", catLabel: "Coğrafya", title: "Ağrı Dağı Yüksekliği", sub: "Türkiye'nin en yüksek noktası", value: 5137, unit: "metre", fact: "5.137 metre ile Avrupa'nın da en yüksek zirvelerinden biri." },
        { id: "c2", cat: "cografya", catLabel: "Coğrafya", title: "Erciyes Dağı Yüksekliği", sub: "Kayseri · İç Anadolu zirvesi", value: 3917, unit: "metre", fact: "Açık havalarda zirvesinden Karadeniz ve Akdeniz'in görüldüğü rivayet edilir." },
        { id: "c3", cat: "cografya", catLabel: "Coğrafya", title: "Kaçkar Dağı Yüksekliği", sub: "Rize · Doğu Karadeniz", value: 3937, unit: "metre", fact: "Erciyes'ten 20 metre daha yüksek olan Karadeniz zirvesi." },
        { id: "c4", cat: "cografya", catLabel: "Coğrafya", title: "Uludağ Yüksekliği", sub: "Bursa · Kış turizmi merkezi", value: 2543, unit: "metre", fact: "Marmara Bölgesi'nin en yüksek dağı." },
        { id: "c5", cat: "cografya", catLabel: "Coğrafya", title: "Van Gölü Yüzölçümü", sub: "Türkiye'nin en büyük gölü", value: 3713, unit: "km²", fact: "Sodalı suyuyla dünyanın en büyük sodalı gölü." },
        { id: "c6", cat: "cografya", catLabel: "Coğrafya", title: "Tuz Gölü Yüzölçümü", sub: "İç Anadolu · Mevsimsel ortalama", value: 1665, unit: "km²", fact: "Türkiye'nin tuz ihtiyacının büyük bölümünü tek başına karşılıyor." },
        { id: "c7", cat: "cografya", catLabel: "Coğrafya", title: "Kızılırmak Nehri Uzunluğu", sub: "Sınırlarımız içindeki en uzun nehir", value: 1355, unit: "km", fact: "Sivas'tan doğup Bafra'dan Karadeniz'e dökülene kadar 1.355 km yol alır." },
        { id: "c8", cat: "cografya", catLabel: "Coğrafya", title: "Fırat Nehri Toplam Uzunluğu", sub: "Türkiye – Suriye – Irak hattı", value: 2800, unit: "km", fact: "Güneybatı Asya'nın en uzun akarsuyu." },
        { id: "c9", cat: "cografya", catLabel: "Coğrafya", title: "1915 Çanakkale Köprüsü Orta Açıklığı", sub: "Dünyanın en uzun orta açıklıklı asma köprüsü", value: 2023, unit: "metre", fact: "Cumhuriyetin 100. yılına ithafen ayak açıklığı tam 2.023 metre yapıldı." },
        { id: "c10", cat: "cografya", catLabel: "Coğrafya", title: "Ovit Tüneli Uzunluğu", sub: "Rize – Erzurum · Çift tüp", value: 14300, unit: "metre", fact: "14,3 km uzunluğuyla Türkiye'nin en uzun kara yolu tünellerinden." },
        { id: "c11", cat: "cografya", catLabel: "Coğrafya", title: "Everest Dağı Yüksekliği", sub: "Dünyanın zirvesi", value: 8849, unit: "metre", fact: "Deniz seviyesinden 8.849 metre yüksekte." },
        { id: "c12", cat: "cografya", catLabel: "Coğrafya", title: "Mariana Çukuru Derinliği", sub: "Büyük Okyanus · En derin nokta", value: 10994, unit: "metre", fact: "Everest'i içine koysan zirvesi suyun 2 km altında kalır." },
        { id: "c13", cat: "cografya", catLabel: "Coğrafya", title: "İstanbul – Ankara Kuş Uçuşu Mesafe", sub: "İki büyük şehir arası direkt çizgi", value: 350, unit: "km", fact: "Kara yoluyla 450 km sürse de kuş uçuşu sadece 350 km." },
        { id: "c14", cat: "cografya", catLabel: "Coğrafya", title: "İstanbul Boğazı Uzunluğu", sub: "Karadeniz – Marmara arası", value: 30, unit: "km", fact: "En dar yeri Rumeli Hisarı – Anadolu Hisarı arası sadece 698 metre." },
        { id: "c15", cat: "cografya", catLabel: "Coğrafya", title: "Çanakkale Boğazı Uzunluğu", sub: "Marmara – Ege arası", value: 61, unit: "km", fact: "İstanbul Boğazı'nın yaklaşık iki katı uzunluğunda." },
        { id: "c16", cat: "cografya", catLabel: "Coğrafya", title: "Türkiye'nin Kara Sınırı Uzunluğu", sub: "8 komşu ülke toplamı", value: 2949, unit: "km", fact: "En uzun kara sınırımız 911 km ile Suriye ile." },

        // KÜLTÜR, TARİH & GÜNLÜK HAYAT
        { id: "k1", cat: "kultur", catLabel: "Kültür", title: "İstanbul'un Fethi Yılı", sub: "Fatih Sultan Mehmet", value: 1453, unit: "yılı", fact: "Orta Çağ'ı kapatıp Yeni Çağ'ı açan tarih." },
        { id: "k2", cat: "kultur", catLabel: "Kültür", title: "Matbaanın Osmanlı'ya Gelişi", sub: "İbrahim Müteferrika", value: 1727, unit: "yılı", fact: "Avrupa'dan yaklaşık 270 yıl sonra ilk Türk matbaası kuruldu." },
        { id: "k3", cat: "kultur", catLabel: "Kültür", title: "Tünel (İstanbul) Açılış Yılı", sub: "Karaköy – Beyoğlu · Dünyanın en eski 2. metrosu", value: 1875, unit: "yılı", fact: "Londra metrosundan sonra dünyanın en eski ikinci yer altı raylı sistemi." },
        { id: "k4", cat: "kultur", catLabel: "Kültür", title: "TRT İlk Televizyon Yayını", sub: "Ankara Mithatpaşa Stüdyosu", value: 1968, unit: "yılı", fact: "31 Ocak 1968 akşamı siyah-beyaz yayınla başladı." },
        { id: "k5", cat: "kultur", catLabel: "Kültür", title: "15 Temmuz Şehitler Köprüsü Açılışı", sub: "İstanbul'un ilk Boğaz köprüsü", value: 1973, unit: "yılı", fact: "Cumhuriyetin 50. yıl dönümünde hizmete açıldı." },
        { id: "k6", cat: "kultur", catLabel: "Kültür", title: "Hababam Sınıfı Vizyon Yılı", sub: "Ertem Eğilmez · İlk film", value: 1975, unit: "yılı", fact: "Yarım asırdır televizyonda her denk gelindiğinde izleniyor." },
        { id: "k7", cat: "kultur", catLabel: "Kültür", title: "Tarkan - Kuzu Kuzu Çıkış Yılı", sub: "Türk pop tarihinin dönüm noktası", value: 2001, unit: "yılı", fact: "Tekli (single) olarak çıkıp satış rekorları kırmıştı." },
        { id: "k8", cat: "kultur", catLabel: "Kültür", title: "Okey Takımındaki Toplam Taş Sayısı", sub: "Sahte okeyler dahil", value: 106, unit: "taş", fact: "4 renk x 13 sayı x 2 set = 104 taş + 2 sahte okey = 106." },
        { id: "k9", cat: "kultur", catLabel: "Kültür", title: "Standart Tavla Pulu Sayısı", sub: "İki oyuncunun toplam pulu", value: 30, unit: "pul", fact: "15 siyah, 15 beyaz olmak üzere toplam 30 pul." },
        { id: "k10", cat: "kultur", catLabel: "Kültür", title: "Satranç Tahtasındaki Kare Sayısı", sub: "8x8 oyun alanı", value: 64, unit: "kare", fact: "32 açık, 32 koyu renk kareden oluşur." },
        { id: "k11", cat: "kultur", catLabel: "Kültür", title: "İnsan Vücudundaki Kemik Sayısı", sub: "Yetişkin bir insanda", value: 206, unit: "kemik", fact: "Bebeklerde yaklaşık 270 kemik vardır, büyüdükçe kaynaşarak 206'ya düşer." },
        { id: "k12", cat: "kultur", catLabel: "Kültür", title: "Eyfel Kulesi Yüksekliği", sub: "Paris · Anten dahil", value: 330, unit: "metre", fact: "Yaz sıcağında demirin genleşmesiyle boyu 15 cm kadar uzar." },
        { id: "k13", cat: "kultur", catLabel: "Kültür", title: "Çamlıca Kulesi Yüksekliği", sub: "İstanbul · Zemin üstü yükseklik", value: 369, unit: "metre", fact: "Eyfel Kulesi'nden 39 metre daha yüksek." },
        { id: "k14", cat: "kultur", catLabel: "Kültür", title: "Titanic Gemisinin Batış Yılı", sub: "Kuzey Atlantik faciası", value: 1912, unit: "yılı", fact: "15 Nisan 1912 gecesi ilk seferinde buz dağına çarparak battı." },
        { id: "k15", cat: "kultur", catLabel: "Kültür", title: "Ay'a İlk İnsanlı İniş Yılı", sub: "Apollo 11 · Neil Armstrong", value: 1969, unit: "yılı", fact: "20 Temmuz 1969'da gerçekleşti." },
        { id: "k16", cat: "kultur", catLabel: "Kültür", title: "Bir Yıldaki Toplam Hafta Sayısı", sub: "Standart takvim yılı", value: 52, unit: "hafta", fact: "52 hafta x 7 gün = 364 gün + 1 artık gün." },
        { id: "k17", cat: "kultur", catLabel: "Kültür", title: "Bir İskambil Destesindeki Kart Sayısı", sub: "Jokerler hariç standart deste", value: 52, unit: "kart", fact: "4 sembol x 13 kart = 52." },
        { id: "k18", cat: "kultur", catLabel: "Kültür", title: "Piyano Tuş Sayısı", sub: "Standart kuyruklu piyano", value: 88, unit: "tuş", fact: "52 beyaz ve 36 siyah tuştan oluşur." },
        { id: "k19", cat: "kultur", catLabel: "Kültür", title: "Işık Hızı (km/saniye)", sub: "Boşluktaki yaklaşık hız", value: 300000, unit: "km/sn", fact: "Saniyede dünyayı yaklaşık 7,5 kez turlayabilecek hız." },
        { id: "k20", cat: "kultur", catLabel: "Kültür", title: "Ay'ın Dünya'ya Ortalama Uzaklığı", sub: "Kilometre cinsinden", value: 384400, unit: "km", fact: "Araya güneş sistemindeki diğer tüm gezegenler yan yana sığabilir." }
    ];

    class NesinsenHigherLower {
        constructor() {
            this.modal = document.getElementById("hlModal");
            this.openBtn = document.getElementById("openHlBtn");
            this.closeBtn = document.getElementById("closeHlBtn");
            this.catPills = document.getElementById("hlCategoryPills");

            this.streakEl = document.getElementById("hlCurrentStreak");
            this.bestEl = document.getElementById("hlBestStreak");

            this.leftCatEl = document.getElementById("hlLeftCat");
            this.leftSubEl = document.getElementById("hlLeftSub");
            this.leftTitleEl = document.getElementById("hlLeftTitle");
            this.leftValEl = document.getElementById("hlLeftValue");
            this.leftUnitEl = document.getElementById("hlLeftUnit");

            this.rightCardEl = document.getElementById("hlRightCard");
            this.rightCatEl = document.getElementById("hlRightCat");
            this.rightSubEl = document.getElementById("hlRightSub");
            this.rightTitleEl = document.getElementById("hlRightTitle");
            this.rightValEl = document.getElementById("hlRightValue");
            this.rightUnitEl = document.getElementById("hlRightUnit");

            this.vsBadgeEl = document.getElementById("hlVsBadge");
            this.guessControlsEl = document.getElementById("hlGuessControls");
            this.revealBoxEl = document.getElementById("hlRevealBox");
            this.factBoxEl = document.getElementById("hlFactBox");
            this.gameOverBarEl = document.getElementById("hlGameOverBar");

            this.btnHigher = document.getElementById("btnHlHigher");
            this.btnLower = document.getElementById("btnHlLower");
            this.btnRestart = document.getElementById("btnHlRestart");
            this.btnShare = document.getElementById("btnHlShare");

            if (!this.modal || !this.openBtn) return;

            this.activeCategory = "all";
            this.streak = 0;
            this.usedIds = new Set();
            this.currentLeft = null;
            this.currentRight = null;
            this.isAnimating = false;
            this.gameOver = false;

            this.bindEvents();
            this.updateBestDisplay();
            this.startNewGame();
        }

        getBestKey() {
            return `ns_hl_best_${this.activeCategory}`;
        }

        getBestScore() {
            return Number(localStorage.getItem(this.getBestKey()) || 0);
        }

        saveBestScore(score) {
            if (score > this.getBestScore()) {
                localStorage.setItem(this.getBestKey(), String(score));
            }
            this.updateBestDisplay();
        }

        updateBestDisplay() {
            if (this.bestEl) {
                this.bestEl.textContent = String(this.getBestScore());
            }
        }

        formatNumber(num) {
            return new Intl.NumberFormat("tr-TR").format(num);
        }

        getPool() {
            if (this.activeCategory === "all") return HL_ITEMS;
            return HL_ITEMS.filter((item) => item.cat === this.activeCategory);
        }

        pickNextItem(referenceItem) {
            const pool = this.getPool();
            let candidates = pool.filter((item) => !this.usedIds.has(item.id));

            if (candidates.length === 0) {
                this.usedIds.clear();
                if (referenceItem) this.usedIds.add(referenceItem.id);
                candidates = pool.filter((item) => !this.usedIds.has(item.id));
            }

            if (!referenceItem) {
                const first = candidates[Math.floor(Math.random() * candidates.length)];
                this.usedIds.add(first.id);
                return first;
            }

            // Düşündürücü eşleşme: Aynı kategori veya yakın sayısal ölçek (0.2x - 5x)
            const smartCandidates = candidates.filter((item) => {
                const ratio = item.value / Math.max(referenceItem.value, 1);
                const isCloseScale = ratio >= 0.2 && ratio <= 5;
                if (this.activeCategory === "all") {
                    return item.cat === referenceItem.cat || isCloseScale;
                }
                return isCloseScale;
            });

            const finalPool = smartCandidates.length > 0 ? smartCandidates : candidates;
            const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
            this.usedIds.add(picked.id);
            return picked;
        }

        startNewGame() {
            this.streak = 0;
            this.gameOver = false;
            this.isAnimating = false;
            this.usedIds.clear();

            if (this.streakEl) this.streakEl.textContent = "0";
            this.updateBestDisplay();

            this.currentLeft = this.pickNextItem(null);
            this.currentRight = this.pickNextItem(this.currentLeft);

            this.renderRound();
        }

        renderRound() {
            this.leftCatEl.textContent = this.currentLeft.catLabel;
            this.leftSubEl.textContent = this.currentLeft.sub;
            this.leftTitleEl.textContent = this.currentLeft.title;
            this.leftValEl.textContent = this.formatNumber(this.currentLeft.value);
            this.leftUnitEl.textContent = this.currentLeft.unit;

            this.rightCatEl.textContent = this.currentRight.catLabel;
            this.rightSubEl.textContent = this.currentRight.sub;
            this.rightTitleEl.textContent = this.currentRight.title;
            this.rightValEl.textContent = "0";
            this.rightUnitEl.textContent = this.currentRight.unit;

            this.rightCardEl.classList.remove("is-correct", "is-wrong");
            this.vsBadgeEl.classList.remove("win", "lose");
            this.vsBadgeEl.textContent = "VS";

            this.guessControlsEl.classList.remove("hidden");
            this.revealBoxEl.classList.add("hidden");
            this.factBoxEl.classList.add("hidden");
            this.gameOverBarEl.classList.add("hidden");
        }

        animateValue(targetValue, duration = 450) {
            return new Promise((resolve) => {
                const startTime = performance.now();
                const step = (now) => {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const currentVal = Math.round(targetValue * eased);
                    this.rightValEl.textContent = this.formatNumber(currentVal);
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        this.rightValEl.textContent = this.formatNumber(targetValue);
                        resolve();
                    }
                };
                requestAnimationFrame(step);
            });
        }

        async handleGuess(direction) {
            if (this.isAnimating || this.gameOver) return;
            this.isAnimating = true;

            this.guessControlsEl.classList.add("hidden");
            this.revealBoxEl.classList.remove("hidden");

            await this.animateValue(this.currentRight.value, 450);

            const isHigherOrEqual = this.currentRight.value >= this.currentLeft.value;
            const isLowerOrEqual = this.currentRight.value <= this.currentLeft.value;
            const isCorrect = direction === "higher" ? isHigherOrEqual : isLowerOrEqual;

            this.factBoxEl.textContent = `💡 ${this.currentRight.fact}`;
            this.factBoxEl.classList.remove("hidden");

            if (isCorrect) {
                this.streak++;
                if (this.streakEl) this.streakEl.textContent = String(this.streak);
                this.saveBestScore(this.streak);

                this.rightCardEl.classList.add("is-correct");
                this.vsBadgeEl.classList.add("win");
                this.vsBadgeEl.textContent = "✓";

                setTimeout(() => {
                    this.currentLeft = this.currentRight;
                    this.currentRight = this.pickNextItem(this.currentLeft);
                    this.isAnimating = false;
                    this.renderRound();
                }, 1350);
            } else {
                this.gameOver = true;
                this.isAnimating = false;
                this.rightCardEl.classList.add("is-wrong");
                this.vsBadgeEl.classList.add("lose");
                this.vsBadgeEl.textContent = "✕";
                this.gameOverBarEl.classList.remove("hidden");
                if (typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_complete", "alti_mi_ustu_mu", {
                        score_or_result: this.streak
                    });
                }
            }
        }

        copyShareScore() {
            const catNames = {
                all: "Karışık",
                nufus: "Nüfus",
                dizi: "Dizi & Film",
                spor: "Spor",
                cografya: "Coğrafya",
                kultur: "Kültür"
            };
            const catLabel = catNames[this.activeCategory] || "Karışık";
            const text = `nesinsen.com.tr · Altı mı Üstü mü? (${catLabel})\n🔥 Serim: ${this.streak} (Rekorum: ${this.getBestScore()})\n\nSen kaç seri yaparsın? https://nesinsen.com.tr`;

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
                if (typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_open", "alti_mi_ustu_mu", { source: "modal" });
                }
            });

            this.closeBtn.addEventListener("click", () => {
                if (!this.gameOver && typeof window.trackGameEvent === "function") {
                    window.trackGameEvent("game_exit", "alti_mi_ustu_mu");
                }
                this.modal.classList.add("hidden");
            });

            this.modal.addEventListener("click", (e) => {
                if (e.target === this.modal) {
                    if (!this.gameOver && typeof window.trackGameEvent === "function") {
                        window.trackGameEvent("game_exit", "alti_mi_ustu_mu");
                    }
                    this.modal.classList.add("hidden");
                }
            });

            this.catPills.addEventListener("click", (e) => {
                const btn = e.target.closest(".hl-cat-btn");
                if (!btn) return;
                this.catPills.querySelectorAll(".hl-cat-btn").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                this.activeCategory = btn.dataset.cat;
                this.startNewGame();
            });

            this.btnHigher.addEventListener("click", () => this.handleGuess("higher"));
            this.btnLower.addEventListener("click", () => this.handleGuess("lower"));
            this.btnRestart.addEventListener("click", () => this.startNewGame());
            this.btnShare.addEventListener("click", () => this.copyShareScore());

            document.addEventListener("keydown", (e) => {
                if (this.modal.classList.contains("hidden")) return;
                if (e.key === "Escape") {
                    this.modal.classList.add("hidden");
                } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
                    e.preventDefault();
                    this.handleGuess("higher");
                } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
                    e.preventDefault();
                    this.handleGuess("lower");
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        new NesinsenHigherLower();
    });
})();