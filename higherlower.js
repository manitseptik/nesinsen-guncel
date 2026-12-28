(function () {
    const HL_ITEMS = [
        // 1. COĞRAFYA
        { id: "cg_dag_1", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Everest Dağı", sub: "Nepal / Çin · Dünyanın zirvesi", value: 8849, unit: "m", fact: "Deniz seviyesinden 8.849 metre yüksekliğiyle dünyanın en yüksek dağı." },
        { id: "cg_dag_2", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "K2 Dağı", sub: "Pakistan / Çin · Karakurum", value: 8611, unit: "m", fact: "Tırmanması Everest'ten bile daha zor kabul edilen ikinci yüksek zirve." },
        { id: "cg_dag_3", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Kangchenjunga", sub: "Nepal / Hindistan · Himalayalar", value: 8586, unit: "m", fact: "Dünyanın en yüksek üçüncü dağı." },
        { id: "cg_dag_4", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Kilimanjaro", sub: "Tanzanya · Afrika'nın zirvesi", value: 5895, unit: "m", fact: "Dünyanın en yüksek tek başına duran volkanik dağı." },
        { id: "cg_dag_5", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Ağrı Dağı", sub: "Ağrı / Iğdır · Türkiye'nin zirvesi", value: 5137, unit: "m", fact: "Türkiye'nin ve Avrupa'nın en yüksek volkanik dağlarından biri." },
        { id: "cg_dag_6", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Mont Blanc", sub: "Fransa / İtalya · Alpler", value: 4808, unit: "m", fact: "Batı Avrupa'nın ve Alpler'in en yüksek noktası." },
        { id: "cg_dag_7", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Süphan Dağı", sub: "Bitlis · Van Gölü kuzeyi", value: 4058, unit: "m", fact: "Türkiye'nin üçüncü en yüksek dağı ve sönmüş bir stratovolkan." },
        { id: "cg_dag_8", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Kaçkar Dağı", sub: "Rize / Artvin · Doğu Karadeniz", value: 3937, unit: "m", fact: "Karadeniz Bölgesi'nin en yüksek zirvesi." },
        { id: "cg_dag_9", cat: "cografya", category: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Erciyes Dağı", sub: "Kayseri · İç Anadolu", value: 3917, unit: "m", fact: "İç Anadolu'nun en yüksek dağı ve popüler kayak merkezi." },
        { id: "cg_dag_10", cat: "cografya", category: "cografya", compareGroup: "dag_yuksekligi", catLabel: "Coğrafya · Dağ", title: "Uludağ", sub: "Bursa · Marmara Bölgesi", value: 2543, unit: "m", fact: "Marmara Bölgesi'nin en yüksek noktası." },
        { id: "cg_seh_1", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Konya İl Yüzölçümü", sub: "Türkiye'nin en büyük ili", value: 40838, unit: "km²", fact: "Hollanda'nın neredeyse tamamı kadar bir yüzölçümüne sahip." },
        { id: "cg_seh_2", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Sivas İl Yüzölçümü", sub: "İç Anadolu · 2. büyük il", value: 28164, unit: "km²", fact: "Türkiye'nin yüzölçümü bakımından en büyük ikinci ili." },
        { id: "cg_seh_3", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Ankara İl Yüzölçümü", sub: "Başkent · 3. büyük il", value: 25632, unit: "km²", fact: "Türkiye'nin yüzölçümü en büyük üçüncü ili." },
        { id: "cg_seh_4", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Erzurum İl Yüzölçümü", sub: "Doğu Anadolu", value: 25006, unit: "km²", fact: "Doğu Anadolu'nun en geniş yüzölçümlü illerinden." },
        { id: "cg_seh_5", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Antalya İl Yüzölçümü", sub: "Akdeniz Bölgesi", value: 20177, unit: "km²", fact: "Uzun kıyı şeridiyle Türkiye'nin 6. büyük ili." },
        { id: "cg_seh_6", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "Denizli İl Yüzölçümü", sub: "Ege Bölgesi", value: 12134, unit: "km²", fact: "Ege'nin iç kesiminde geniş bir alana yayılır." },
        { id: "cg_seh_7", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "İzmir İl Yüzölçümü", sub: "Ege Bölgesi", value: 11891, unit: "km²", fact: "Nüfusu çok yüksek olsa da yüzölçümü orta ölçeklidir." },
        { id: "cg_seh_8", cat: "cografya", category: "cografya", compareGroup: "sehir_yuzolcumu", catLabel: "Coğrafya · Yüzölçümü", title: "İstanbul İl Yüzölçümü", sub: "Marmara Bölgesi", value: 5461, unit: "km²", fact: "Türkiye nüfusunun yaklaşık %18'i bu küçük alanda yaşıyor." },
        { id: "cg_neh_1", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Nil Nehri", sub: "Afrika", value: 6650, unit: "km", fact: "Dünyanın en uzun nehri olarak kabul edilir." },
        { id: "cg_neh_2", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Amazon Nehri", sub: "Güney Amerika", value: 6400, unit: "km", fact: "Su debisi bakımından dünyanın açık ara en büyük nehri." },
        { id: "cg_neh_3", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Yangtze Nehri", sub: "Çin · Asya'nın en uzunu", value: 6300, unit: "km", fact: "Asya kıtasının en uzun, dünyanın üçüncü en uzun nehri." },
        { id: "cg_neh_4", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Tuna Nehri", sub: "Avrupa · 10 ülkeden geçer", value: 2850, unit: "km", fact: "Dünyada en fazla ülkeden geçen nehir." },
        { id: "cg_neh_5", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Fırat Nehri", sub: "Türkiye / Suriye / Irak", value: 2800, unit: "km", fact: "Mezopotamya'ya hayat veren iki büyük nehirden biri." },
        { id: "cg_neh_6", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Dicle Nehri", sub: "Türkiye / Irak", value: 1900, unit: "km", fact: "Elazığ'dan doğup Basra Körfezi'ne kadar uzanır." },
        { id: "cg_neh_7", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Kızılırmak", sub: "Türkiye · Tamamı yurt içinde", value: 1355, unit: "km", fact: "Tamamı Türkiye sınırları içinde akan en uzun nehir." },
        { id: "cg_neh_8", cat: "cografya", category: "cografya", compareGroup: "nehir_uzunlugu", catLabel: "Coğrafya · Nehir", title: "Ren Nehri", sub: "Batı Avrupa", value: 1230, unit: "km", fact: "Avrupa'nın en işlek nehir ticareti yollarından biri." },
        { id: "cg_gol_1", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Hazar Denizi (Gölü)", sub: "Asya / Avrupa", value: 371000, unit: "km²", fact: "Dünyanın yüzölçümü bakımından en büyük kapalı su kütlesi." },
        { id: "cg_gol_2", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Superior Gölü", sub: "ABD / Kanada", value: 82100, unit: "km²", fact: "Dünyanın en büyük tatlı su gölü." },
        { id: "cg_gol_3", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Victoria Gölü", sub: "Doğu Afrika", value: 68800, unit: "km²", fact: "Afrika kıtasının en büyük gölü." },
        { id: "cg_gol_4", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Baykal Gölü", sub: "Rusya · Sibirya", value: 31722, unit: "km²", fact: "1.642 metre ile dünyanın en derin gölü." },
        { id: "cg_gol_5", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Van Gölü", sub: "Van / Bitlis · Türkiye'nin en büyüğü", value: 3713, unit: "km²", fact: "Türkiye'nin en büyük gölü ve dünyanın en büyük sodalı gölü." },
        { id: "cg_gol_6", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Tuz Gölü", sub: "İç Anadolu", value: 1665, unit: "km²", fact: "Türkiye'nin tuz ihtiyacının büyük kısmını karşılar." },
        { id: "cg_gol_7", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "Eğirdir Gölü", sub: "Isparta · Göller Yöresi", value: 482, unit: "km²", fact: "Türkiye'nin dördüncü büyük gölü." },
        { id: "cg_gol_8", cat: "cografya", category: "cografya", compareGroup: "gol_yuzolcumu", catLabel: "Coğrafya · Göl", title: "İznik Gölü", sub: "Bursa · Marmara", value: 298, unit: "km²", fact: "Marmara Bölgesi'nin en büyük doğal gölü." },
        { id: "cg_kop_1", cat: "cografya", category: "cografya", compareGroup: "bogaz_kopru_uzunlugu", catLabel: "Coğrafya · Köprü", title: "1915 Çanakkale Köprüsü", sub: "Çanakkale Boğazı · Toplam uzunluk", value: 4608, unit: "m", fact: "2.023 metrelik orta açıklığıyla dünyanın en uzun orta açıklıklı asma köprüsü." },
        { id: "cg_kop_2", cat: "cografya", category: "cografya", compareGroup: "bogaz_kopru_uzunlugu", catLabel: "Coğrafya · Köprü", title: "Osmangazi Köprüsü", sub: "İzmit Körfezi · Toplam uzunluk", value: 2682, unit: "m", fact: "İstanbul-İzmir ulaşımını saatlerce kısaltan körfez geçişi." },
        { id: "cg_kop_3", cat: "cografya", category: "cografya", compareGroup: "bogaz_kopru_uzunlugu", catLabel: "Coğrafya · Köprü", title: "Yavuz Sultan Selim Köprüsü", sub: "İstanbul Boğazı (3. Köprü)", value: 2164, unit: "m", fact: "Üzerinden hem karayolu hem demiryolu geçen en geniş asma köprülerden." },
        { id: "cg_kop_4", cat: "cografya", category: "cografya", compareGroup: "bogaz_kopru_uzunlugu", catLabel: "Coğrafya · Köprü", title: "15 Temmuz Şehitler Köprüsü", sub: "İstanbul Boğazı (1. Köprü)", value: 1560, unit: "m", fact: "1973'te açılan, Asya ve Avrupa'yı bağlayan ilk Boğaz köprüsü." },
        { id: "cg_kop_5", cat: "cografya", category: "cografya", compareGroup: "bogaz_kopru_uzunlugu", catLabel: "Coğrafya · Köprü", title: "Fatih Sultan Mehmet Köprüsü", sub: "İstanbul Boğazı (2. Köprü)", value: 1510, unit: "m", fact: "1988'de açılan İstanbul Boğazı'nın ikinci asma köprüsü." },

        // 2. NÜFUS
        { id: "nf_il_1", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "İstanbul İl Nüfusu", sub: "Marmara · Türkiye 1.'si", value: 15655924, unit: "kişi", fact: "Avrupa'daki pek çok ülkeden daha kalabalık dev metropol." },
        { id: "nf_il_2", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Ankara İl Nüfusu", sub: "İç Anadolu · Başkent", value: 5803482, unit: "kişi", fact: "Türkiye'nin en kalabalık ikinci ili." },
        { id: "nf_il_3", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "İzmir İl Nüfusu", sub: "Ege Bölgesi", value: 4479525, unit: "kişi", fact: "Türkiye'nin en kalabalık üçüncü ili." },
        { id: "nf_il_4", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Bursa İl Nüfusu", sub: "Marmara Bölgesi", value: 3214571, unit: "kişi", fact: "Sanayi ve otomotiv başkenti olarak 3 milyonu aştı." },
        { id: "nf_il_5", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Antalya İl Nüfusu", sub: "Akdeniz Bölgesi", value: 2696249, unit: "kişi", fact: "Turizm başkenti olmasının yanında hızla büyüyen bir yerleşim merkezi." },
        { id: "nf_il_6", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Konya İl Nüfusu", sub: "İç Anadolu", value: 2320241, unit: "kişi", fact: "Hem yüzölçümü büyük hem de 2,3 milyonun üzerinde nüfusa sahip." },
        { id: "nf_il_7", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Adana İl Nüfusu", sub: "Akdeniz Bölgesi", value: 2270298, unit: "kişi", fact: "Çukurova'nın en büyük şehri." },
        { id: "nf_il_8", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Gaziantep İl Nüfusu", sub: "Güneydoğu Anadolu", value: 2164134, unit: "kişi", fact: "Güneydoğu Anadolu'nun sanayi ve gastronomi merkezi." },
        { id: "nf_il_9", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Kayseri İl Nüfusu", sub: "İç Anadolu", value: 1445683, unit: "kişi", fact: "Orta Anadolu'nun önemli ticaret ve sanayi merkezlerinden." },
        { id: "nf_il_10", cat: "nufus", category: "nufus", compareGroup: "tr_il_nufus", catLabel: "Nüfus · Türkiye İlleri", title: "Denizli İl Nüfusu", sub: "Ege Bölgesi", value: 1059082, unit: "kişi", fact: "1 milyon barajını aşan tekstil ve turizm şehri." },
        { id: "nf_ul_1", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Hindistan Nüfusu", sub: "Güney Asya", value: 1441, unit: "milyon", fact: "Çin'i geçerek dünyanın en kalabalık ülkesi oldu." },
        { id: "nf_ul_2", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Çin Nüfusu", sub: "Doğu Asya", value: 1410, unit: "milyon", fact: "1,4 milyarı aşan nüfusuyla dünyanın en kalabalık ikinci ülkesi." },
        { id: "nf_ul_3", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "ABD Nüfusu", sub: "Kuzey Amerika", value: 335, unit: "milyon", fact: "Dünyanın en kalabalık üçüncü ülkesi." },
        { id: "nf_ul_4", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Endonezya Nüfusu", sub: "Güneydoğu Asya", value: 279, unit: "milyon", fact: "Binlerce adadan oluşan ülkenin nüfusu 280 milyona yakın." },
        { id: "nf_ul_5", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Pakistan Nüfusu", sub: "Güney Asya", value: 245, unit: "milyon", fact: "Dünyanın en kalabalık beşinci ülkesi." },
        { id: "nf_ul_6", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Nijerya Nüfusu", sub: "Batı Afrika", value: 229, unit: "milyon", fact: "Afrika kıtasının en kalabalık ülkesi." },
        { id: "nf_ul_7", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Brezilya Nüfusu", sub: "Güney Amerika", value: 217, unit: "milyon", fact: "Güney Amerika'nın en kalabalık ülkesi." },
        { id: "nf_ul_8", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Japonya Nüfusu", sub: "Doğu Asya", value: 124, unit: "milyon", fact: "Yaşlı nüfus oranı en yüksek ülkelerden biri." },
        { id: "nf_ul_9", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Türkiye Nüfusu", sub: "Avrasya", value: 85, unit: "milyon", fact: "Avrupa'nın en genç ve dinamik nüfuslarından birine sahip." },
        { id: "nf_ul_10", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Almanya Nüfusu", sub: "Orta Avrupa", value: 84, unit: "milyon", fact: "Avrupa Birliği'nin en kalabalık ülkesi." },
        { id: "nf_ul_11", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "İngiltere (Birleşik Krallık) Nüfusu", sub: "Avrupa", value: 68, unit: "milyon", fact: "Ada ülkesi olmasına rağmen 68 milyon nüfusa sahip." },
        { id: "nf_ul_12", cat: "nufus", category: "nufus", compareGroup: "ulke_nufus", catLabel: "Nüfus · Ülkeler", title: "Fransa Nüfusu", sub: "Batı Avrupa", value: 66, unit: "milyon", fact: "AB'nin yüzölçümü en büyük, nüfusça ikinci ülkesi." },

        // 3. SPOR
        { id: "sp_sl_1", cat: "spor", category: "spor", compareGroup: "super_lig_sampiyonluk", catLabel: "Spor · Süper Lig", title: "Galatasaray Süper Lig Şampiyonluğu", sub: "Türkiye Süper Ligi", value: 24, unit: "kupa", fact: "Süper Lig tarihinde en fazla şampiyonluk yaşayan kulüp." },
        { id: "sp_sl_2", cat: "spor", category: "spor", compareGroup: "super_lig_sampiyonluk", catLabel: "Spor · Süper Lig", title: "Fenerbahçe Süper Lig Şampiyonluğu", sub: "Türkiye Süper Ligi", value: 19, unit: "kupa", fact: "Süper Lig'de 19 şampiyonlukla ikinci sırada." },
        { id: "sp_sl_3", cat: "spor", category: "spor", compareGroup: "super_lig_sampiyonluk", catLabel: "Spor · Süper Lig", title: "Beşiktaş Süper Lig Şampiyonluğu", sub: "Türkiye Süper Ligi", value: 16, unit: "kupa", fact: "Namağlup şampiyonluk unvanına da sahip köklü kulüp." },
        { id: "sp_sl_4", cat: "spor", category: "spor", compareGroup: "super_lig_sampiyonluk", catLabel: "Spor · Süper Lig", title: "Trabzonspor Süper Lig Şampiyonluğu", sub: "Türkiye Süper Ligi", value: 7, unit: "kupa", fact: "Anadolu'dan çıkan ilk Süper Lig şampiyonu." },
        { id: "sp_sl_5", cat: "spor", category: "spor", compareGroup: "super_lig_sampiyonluk", catLabel: "Spor · Süper Lig", title: "Bursaspor Süper Lig Şampiyonluğu", sub: "2009-10 Sezonu", value: 1, unit: "kupa", fact: "Dört büyüklerin dışında şampiyon olan ilk Anadolu kulübü." },
        { id: "sp_ucl_1", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Real Madrid Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 15, unit: "kupa", fact: "Avrupa'nın en büyük kupasını açık ara en çok kazanan kulüp." },
        { id: "sp_ucl_2", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "AC Milan Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 7, unit: "kupa", fact: "İtalyan futbolunun Avrupa'daki en başarılı temsilcisi." },
        { id: "sp_ucl_3", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Bayern Münih Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 6, unit: "kupa", fact: "Alman devinin müzesinde 6 Şampiyonlar Ligi kupası var." },
        { id: "sp_ucl_4", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Liverpool Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 6, unit: "kupa", fact: "İstanbul'daki 2005 mucizesi dahil 6 kez kupayı kaldırdı." },
        { id: "sp_ucl_5", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Barcelona Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 5, unit: "kupa", fact: "Tiki-taka dönemiyle Avrupa'ya damga vuran 5 kupa." },
        { id: "sp_ucl_6", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Ajax Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 4, unit: "kupa", fact: "Cruyff'lu altın çağlarıyla 4 kez Avrupa şampiyonu oldu." },
        { id: "sp_ucl_7", cat: "spor", category: "spor", compareGroup: "ucl_sampiyonluk", catLabel: "Spor · Şampiyonlar Ligi", title: "Inter Şampiyonlar Ligi", sub: "UEFA Şampiyonlar Ligi", value: 3, unit: "kupa", fact: "Mourinho ile 2010'da üçleme yaparak 3. kupasını aldı." },
        { id: "sp_std_1", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Camp Nou Kapasitesi", sub: "Barselona · İspanya", value: 99354, unit: "kişi", fact: "Avrupa'nın en büyük kapasiteli futbol stadyumu." },
        { id: "sp_std_2", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Signal Iduna Park Kapasitesi", sub: "Dortmund · Almanya", value: 81365, unit: "kişi", fact: "Sarı Duvar tribünüyle ünlü Almanya'nın en büyük stadı." },
        { id: "sp_std_3", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Santiago Bernabéu Kapasitesi", sub: "Madrid · İspanya", value: 81044, unit: "kişi", fact: "Real Madrid'in yenilenen efsanevi mabedi." },
        { id: "sp_std_4", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Atatürk Olimpiyat Stadyumu", sub: "İstanbul · Türkiye", value: 74753, unit: "kişi", fact: "Türkiye'nin en yüksek kapasiteli stadyumu." },
        { id: "sp_std_5", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Rams Park (Ali Sami Yen)", sub: "İstanbul · Galatasaray", value: 52600, unit: "kişi", fact: "Desibel rekorlarıyla bilinen modern arena." },
        { id: "sp_std_6", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Şükrü Saraçoğlu Stadyumu", sub: "İstanbul · Fenerbahçe", value: 47834, unit: "kişi", fact: "Kadıköy'ün kalbinde yer alan tarihi stadyum." },
        { id: "sp_std_7", cat: "spor", category: "spor", compareGroup: "stadyum_kapasitesi", catLabel: "Spor · Stadyum", title: "Tüpraş Stadyumu (İnönü)", sub: "İstanbul · Beşiktaş", value: 42590, unit: "kişi", fact: "Boğaz manzaralı konumuyla dünyanın en güzel statlarından." },
        { id: "sp_gol_1", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Cristiano Ronaldo Kariyer Golü", sub: "Resmi maçlar", value: 900, unit: "gol", fact: "Futbol tarihinde 900 resmi gol barajını aşan ilk oyuncu." },
        { id: "sp_gol_2", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Lionel Messi Kariyer Golü", sub: "Resmi maçlar", value: 840, unit: "gol", fact: "800'ü aşkın gol ve sayısız asistle futbol tarihinin zirvesinde." },
        { id: "sp_gol_3", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Josef Bican Kariyer Golü", sub: "Resmi maçlar", value: 805, unit: "gol", fact: "20. yüzyılın en golcü futbolcularından biri." },
        { id: "sp_gol_4", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Romário Kariyer Golü", sub: "Resmi maçlar", value: 772, unit: "gol", fact: "Brezilyalı efsanevi ceza sahası golcüsü." },
        { id: "sp_gol_5", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Pelé Kariyer Golü", sub: "Resmi maçlar", value: 767, unit: "gol", fact: "Üç Dünya Kupası kazanan tek futbolcu." },
        { id: "sp_gol_6", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Robert Lewandowski Kariyer Golü", sub: "Resmi maçlar", value: 660, unit: "gol", fact: "Modern dönemin en istikrarlı gol makinelerinden." },
        { id: "sp_gol_7", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Hakan Şükür Kariyer Golü", sub: "Resmi maçlar", value: 392, unit: "gol", fact: "Süper Lig tarihinin en golcü oyuncusu." },
        { id: "sp_gol_8", cat: "spor", category: "spor", compareGroup: "kariyer_gol", catLabel: "Spor · Kariyer Golü", title: "Metin Oktay Kariyer Golü", sub: "Resmi maçlar", value: 364, unit: "gol", fact: "Taçsız Kral lakaplı Türk futbol efsanesi." },
        { id: "sp_tr_1", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Neymar (Barcelona → PSG)", sub: "2017 · Dünya rekoru", value: 222, unit: "milyon €", fact: "222 milyon Euro ile hâlâ kırılmamış dünya transfer rekoru." },
        { id: "sp_tr_2", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Kylian Mbappé (Monaco → PSG)", sub: "2018", value: 180, unit: "milyon €", fact: "Henüz 19 yaşındayken 180 milyon Euro'ya transfer oldu." },
        { id: "sp_tr_3", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Philippe Coutinho (Liverpool → Barça)", sub: "2018", value: 135, unit: "milyon €", fact: "Barcelona tarihinin en pahalı transferlerinden biri." },
        { id: "sp_tr_4", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "João Félix (Benfica → Atlético)", sub: "2019", value: 127, unit: "milyon €", fact: "Portekiz liginden çıkan en pahalı genç yetenek transferi." },
        { id: "sp_tr_5", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Enzo Fernández (Benfica → Chelsea)", sub: "2023", value: 121, unit: "milyon €", fact: "Premier Lig tarihinin en yüksek bonservislerinden biri." },
        { id: "sp_tr_6", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Jude Bellingham (Dortmund → Real Madrid)", sub: "2023", value: 103, unit: "milyon €", fact: "Madrid'deki ilk sezonunda La Liga ve Şampiyonlar Ligi'ni kazandı." },
        { id: "sp_tr_7", cat: "spor", category: "spor", compareGroup: "transfer_bedeli", catLabel: "Spor · Transfer Rekoru", title: "Arda Güler (Fenerbahçe → Real Madrid)", sub: "2023 · Bonuslar hariç", value: 20, unit: "milyon €", fact: "Türk futbolundan doğrudan Real Madrid'e giden genç yıldız." },

        // 4. DİZİ & FİLM
        { id: "dz_im_1", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Breaking Bad IMDb Puanı", sub: "2008–2013 · Dizi", value: 9.5, unit: "puan", fact: "Televizyon tarihinin en yüksek puanlı dizilerinden biri." },
        { id: "dz_im_2", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Band of Brothers IMDb Puanı", sub: "2001 · Mini Dizi", value: 9.4, unit: "puan", fact: "II. Dünya Savaşı'nı anlatan efsanevi HBO mini dizisi." },
        { id: "dz_im_3", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Chernobyl IMDb Puanı", sub: "2019 · Mini Dizi", value: 9.3, unit: "puan", fact: "5 bölümlük gerilim dolu nükleer felaket anlatısı." },
        { id: "dz_im_4", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Esaretin Bedeli (Shawshank) IMDb", sub: "1994 · Film", value: 9.3, unit: "puan", fact: "Yıllardır IMDb Top 250 listesinin 1 numarası." },
        { id: "dz_im_5", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Baba (The Godfather) IMDb Puanı", sub: "1972 · Film", value: 9.2, unit: "puan", fact: "Sinema tarihinin başyapıtlarından biri." },
        { id: "dz_im_6", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Sherlock IMDb Puanı", sub: "2010–2017 · Dizi", value: 9.1, unit: "puan", fact: "Benedict Cumberbatch'in modern Sherlock yorumu." },
        { id: "dz_im_7", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Leyla ile Mecnun IMDb Puanı", sub: "2011–2013 · Türk Dizisi", value: 9.1, unit: "puan", fact: "Absürt komedinin Türkiye'deki kült temsilcisi." },
        { id: "dz_im_8", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Kara Şövalye (The Dark Knight) IMDb", sub: "2008 · Film", value: 9.0, unit: "puan", fact: "Heath Ledger'ın Joker performansıyla efsaneleşti." },
        { id: "dz_im_9", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Şahsiyet IMDb Puanı", sub: "2018 · Türk Dizisi", value: 8.9, unit: "puan", fact: "Haluk Bilginer'e Uluslararası Emmy kazandıran yapım." },
        { id: "dz_im_10", cat: "dizi", category: "dizi", compareGroup: "imdb_puani", catLabel: "Dizi & Film · IMDb", title: "Behzat Ç. IMDb Puanı", sub: "2010–2013 · Türk Dizisi", value: 8.8, unit: "puan", fact: "Ankara polisiyesinin unutulmaz efsanesi." },
        { id: "dz_fs_1", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Yüzüklerin Efendisi: Kralın Dönüşü", sub: "2003 · Sinema versiyonu", value: 201, unit: "dk", fact: "11 Oscar kazanan 3 saat 21 dakikalık epik final." },
        { id: "dz_fs_2", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Titanik (Titanic) Süresi", sub: "1997 · James Cameron", value: 194, unit: "dk", fact: "3 saati aşan süresine rağmen gişede rekor kırdı." },
        { id: "dz_fs_3", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Oppenheimer Süresi", sub: "2023 · Christopher Nolan", value: 180, unit: "dk", fact: "Tam 3 saatlik biyografik gerilim." },
        { id: "dz_fs_4", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Baba (The Godfather) Süresi", sub: "1972 · Francis Ford Coppola", value: 175, unit: "dk", fact: "Her dakikası sinema dersi niteliğinde." },
        { id: "dz_fs_5", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Yıldızlararası (Interstellar) Süresi", sub: "2014 · Bilim Kurgu", value: 169, unit: "dk", fact: "Kara delikler ve zaman genişlemesi üzerine 169 dakika." },
        { id: "dz_fs_6", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Kara Şövalye (The Dark Knight) Süresi", sub: "2008 · Christopher Nolan", value: 152, unit: "dk", fact: "Nefes kesen 2,5 saatlik süper kahraman gerilimi." },
        { id: "dz_fs_7", cat: "dizi", category: "dizi", compareGroup: "film_suresi", catLabel: "Dizi & Film · Süre", title: "Başlangıç (Inception) Süresi", sub: "2010 · Christopher Nolan", value: 148, unit: "dk", fact: "Rüya içinde rüya katmanları 148 dakikaya sığdı." },
        { id: "dz_bl_1", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Simpsonlar (The Simpsons)", sub: "1989–Günümüz · Animasyon", value: 770, unit: "bölüm", fact: "Televizyon tarihinin en uzun soluklu animasyon dizisi." },
        { id: "dz_bl_2", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Arka Sokaklar", sub: "2006–Günümüz · Türk Dizisi", value: 680, unit: "bölüm", fact: "Türk televizyon tarihinin en uzun süren polisiye dizisi." },
        { id: "dz_bl_3", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Friends", sub: "1994–2004 · 10 Sezon", value: 236, unit: "bölüm", fact: "Sit-com tarihinin en ikonik 236 bölümü." },
        { id: "dz_bl_4", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "How I Met Your Mother", sub: "2005–2014 · 9 Sezon", value: 208, unit: "bölüm", fact: "Ted'in çocuklarına anneleriyle tanışma hikayesi 208 bölüm sürdü." },
        { id: "dz_bl_5", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Kurtlar Vadisi (İlk Seri)", sub: "2003–2005 · 4 Sezon", value: 97, unit: "bölüm", fact: "97. bölümde Los Angeles'ta çekilen finalle efsaneleşti." },
        { id: "dz_bl_6", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Game of Thrones", sub: "2011–2019 · 8 Sezon", value: 73, unit: "bölüm", fact: "Westeros taht savaşı toplam 73 bölümde tamamlandı." },
        { id: "dz_bl_7", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Breaking Bad", sub: "2008–2013 · 5 Sezon", value: 62, unit: "bölüm", fact: "Tam kıvamında 62 bölümle televizyon tarihine geçti." },
        { id: "dz_bl_8", cat: "dizi", category: "dizi", compareGroup: "dizi_bolum_sayisi", catLabel: "Dizi & Film · Bölüm", title: "Dark", sub: "2017–2020 · 3 Sezon", value: 26, unit: "bölüm", fact: "Zaman döngüsü hikayesi 26 bölümde kusursuz bağlandı." },
        { id: "dz_gs_1", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Avatar (2009) Gişe Hasılatı", sub: "Dünya geneli", value: 2923, unit: "milyon $", fact: "Tüm zamanların en çok gişe hasılatı elde eden filmi." },
        { id: "dz_gs_2", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Avengers: Endgame Gişesi", sub: "2019 · Dünya geneli", value: 2799, unit: "milyon $", fact: "Marvel evreninin zirve noktası." },
        { id: "dz_gs_3", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Titanic Gişe Hasılatı", sub: "1997 · Dünya geneli", value: 2264, unit: "milyon $", fact: "2 milyar dolar barajını aşan ilk film." },
        { id: "dz_gs_4", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Star Wars: Güç Uyanıyor Gişesi", sub: "2015 · Dünya geneli", value: 2071, unit: "milyon $", fact: "Star Wars serisinin en yüksek gişeli filmi." },
        { id: "dz_gs_5", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Barbie (2023) Gişe Hasılatı", sub: "2023 · Dünya geneli", value: 1445, unit: "milyon $", fact: "2023 yılının en çok kazanan filmi." },
        { id: "dz_gs_6", cat: "dizi", category: "dizi", compareGroup: "gise_hasilati", catLabel: "Dizi & Film · Gişe", title: "Oppenheimer Gişe Hasılatı", sub: "2023 · Dünya geneli", value: 975, unit: "milyon $", fact: "Biyografik bir dram için inanılmaz gişe başarısı." },

        // 5. KÜLTÜR & TARİH & POPÜLER
        { id: "kl_yl_1", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Ayasofya'nın İnşası (M.S.)", sub: "İstanbul · İmparator Justinianus", value: 537, unit: "yıl", fact: "M.S. 537 yılında ibadete açılan dünya mirası." },
        { id: "kl_yl_2", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Galata Kulesi'nin İnşası", sub: "İstanbul · Cenevizliler", value: 1348, unit: "yıl", fact: "1348 yılında İsa Kulesi adıyla inşa edildi." },
        { id: "kl_yl_3", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "İstanbul'un Fethi", sub: "Fatih Sultan Mehmet", value: 1453, unit: "yıl", fact: "Orta Çağ'ı kapatıp Yeni Çağ'ı açan tarihi yıl." },
        { id: "kl_yl_4", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Özgürlük Heykeli'nin Açılışı", sub: "New York · ABD", value: 1886, unit: "yıl", fact: "Fransa tarafından ABD'ye hediye edilen simge." },
        { id: "kl_yl_5", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Eyfel Kulesi'nin Açılışı", sub: "Paris · Fransa", value: 1889, unit: "yıl", fact: "1889 Dünya Fuarı için geçici olarak inşa edilmişti." },
        { id: "kl_yl_6", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Cumhuriyet'in İlanı", sub: "Türkiye Cumhuriyeti", value: 1923, unit: "yıl", fact: "29 Ekim 1923'te ilan edildi." },
        { id: "kl_yl_7", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "Wikipedia'nın Kuruluşu", sub: "İnternet ansiklopedisi", value: 2001, unit: "yıl", fact: "2001 yılında Jimmy Wales ve Larry Sanger tarafından başlatıldı." },
        { id: "kl_yl_8", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "YouTube'un Kuruluşu", sub: "İlk video: Me at the zoo", value: 2005, unit: "yıl", fact: "2005'te kuruldu, 2006'da Google tarafından satın alındı." },
        { id: "kl_yl_9", cat: "kultur", category: "kultur", compareGroup: "eser_yil", catLabel: "Kültür & Tarih · Yıl", title: "İlk iPhone'un Çıkışı", sub: "Apple · Steve Jobs", value: 2007, unit: "yıl", fact: "Akıllı telefon çağını başlatan 2007 tanıtımı." },
        { id: "kl_kt_1", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Sefiller (Victor Hugo)", sub: "Klasik Roman · Tam Metin", value: 1463, unit: "sayfa", fact: "Jean Valjean'ın hikayesini anlatan dev klasik." },
        { id: "kl_kt_2", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Savaş ve Barış (Tolstoy)", sub: "Rus Edebiyatı · Tam Metin", value: 1225, unit: "sayfa", fact: "Yüzlerce karakteriyle edebiyat tarihinin en uzun başyapıtlarından." },
        { id: "kl_kt_3", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Tutunamayanlar (Oğuz Atay)", sub: "Türk Edebiyatı", value: 724, unit: "sayfa", fact: "Modern Türk edebiyatının kült romanı." },
        { id: "kl_kt_4", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Suç ve Ceza (Dostoyevski)", sub: "Rus Edebiyatı", value: 671, unit: "sayfa", fact: "Raskolnikov'un vicdan hesaplaşması." },
        { id: "kl_kt_5", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Uğultulu Tepeler (Emily Brontë)", sub: "İngiliz Edebiyatı", value: 416, unit: "sayfa", fact: "Heathcliff ve Catherine'in tutkulu hikayesi." },
        { id: "kl_kt_6", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "1984 (George Orwell)", sub: "Distopya", value: 328, unit: "sayfa", fact: "Büyük Birader kavramını dünyaya kazandıran roman." },
        { id: "kl_kt_7", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Simyacı (Paulo Coelho)", sub: "Modern Klasik", value: 184, unit: "sayfa", fact: "Kişisel menkıbesini arayan Santiago'nun kısa ama derin yolculuğu." },
        { id: "kl_kt_8", cat: "kultur", category: "kultur", compareGroup: "kitap_sayfa", catLabel: "Kültür · Kitap", title: "Kürk Mantolu Madonna (Sabahattin Ali)", sub: "Türk Edebiyatı", value: 160, unit: "sayfa", fact: "160 sayfaya sığan unutulmaz Raif Efendi hikayesi." },
        { id: "kl_oy_1", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "Tetris Toplam Satışı", sub: "Tüm platformlar", value: 520, unit: "milyon adet", fact: "Tüm zamanların en çok satan video oyunu." },
        { id: "kl_oy_2", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "Minecraft Toplam Satışı", sub: "Tüm platformlar", value: 300, unit: "milyon adet", fact: "300 milyon kopyayı aşan tek modern sandbox oyunu." },
        { id: "kl_oy_3", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "GTA V Toplam Satışı", sub: "Rockstar Games", value: 205, unit: "milyon adet", fact: "Eğlence tarihinin en kârlı ürünlerinden biri." },
        { id: "kl_oy_4", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "Wii Sports Toplam Satışı", sub: "Nintendo", value: 83, unit: "milyon adet", fact: "Nintendo Wii ile birlikte evlere giren efsane." },
        { id: "kl_oy_5", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "Red Dead Redemption 2 Satışı", sub: "Rockstar Games", value: 67, unit: "milyon adet", fact: "Vahşi Batı temasının başyapıtı." },
        { id: "kl_oy_6", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "The Witcher 3: Wild Hunt Satışı", sub: "CD Projekt Red", value: 50, unit: "milyon adet", fact: "RPG türünün en sevilen oyunlarından biri." },
        { id: "kl_oy_7", cat: "kultur", category: "kultur", compareGroup: "oyun_satis", catLabel: "Kültür · Video Oyunu", title: "Elden Ring Satışı", sub: "FromSoftware", value: 25, unit: "milyon adet", fact: "Yılın Oyunu ödüllü açık dünya Souls oyunu." }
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

            if (!referenceItem) {
                let candidates = pool.filter((item) => !this.usedIds.has(item.id));
                if (candidates.length === 0) {
                    this.usedIds.clear();
                    candidates = pool;
                }
                const first = candidates[Math.floor(Math.random() * candidates.length)];
                this.usedIds.add(first.id);
                return first;
            }

            // Katı kıyas kuralı: compareGroup ve unit birebir aynı olmalı, aynı öğe tekrar etmemeli
            const sameGroupPool = pool.filter(
                (item) =>
                    item.id !== referenceItem.id &&
                    item.compareGroup === referenceItem.compareGroup &&
                    item.unit === referenceItem.unit
            );

            let candidates = sameGroupPool.filter((item) => !this.usedIds.has(item.id));
            if (candidates.length === 0) {
                // Bu compareGroup içindeki tüm öğeler kullanıldıysa sadece bu grubu sıfırla
                sameGroupPool.forEach((item) => this.usedIds.delete(item.id));
                this.usedIds.add(referenceItem.id);
                candidates = sameGroupPool;
            }

            // Rekabetçi / yakın değerdeki çiftlere ağırlık ver (0.4x - 2.5x)
            const competitive = candidates.filter((item) => {
                const ratio = item.value / Math.max(referenceItem.value, 0.0001);
                return ratio >= 0.4 && ratio <= 2.5;
            });

            const finalPool = competitive.length > 0 ? competitive : candidates;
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
