/* Ezberler — içerik verisi.
 * Kur'an metni: Tanzil Quran Text (Simple), tanzil.net — metin değiştirilmeden kullanılmıştır.
 * Okunuş, meal ve kısa tefsirler bu uygulama için hazırlanmıştır; kaynaklar her ögenin "kaynak" alanındadır.
 * Bu dosya elle düzenlenebilir. Düzenledikten sonra (depo kökünde): node tools/ezberler-anlatim.mjs
 */
window.EZBER_DATA = {
 "surum": "1.0.0",
 "kari": {
  "ad": "Suûd eş-Şüreym",
  "klasor": "Saood_ash-Shuraym_64kbps"
 },
 "besmele": {
  "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "tr": "Bismillâhirrahmânirrahîm.",
  "meal": "Rahmân ve Rahîm olan Allah'ın adıyla."
 },
 "bolumler": [
  {
   "id": "sureler",
   "ad": "Sureler",
   "aciklama": "Fâtiha ve Duhâ'dan Nâs'a kısa sureler",
   "ogeler": [
    {
     "id": "fatiha",
     "tur": "sure",
     "no": 1,
     "ad": "Fâtiha Suresi",
     "kisaAd": "Fâtiha",
     "arAd": "الفاتحة",
     "anlam": "Açılış",
     "konu": "Kulun Rabbiyle konuşması",
     "yer": "Mekke",
     "ayetSayisi": 7,
     "satirlar": [
      {
       "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
       "tr": "Bismillâhirrahmânirrahîm.",
       "meal": "Rahmân ve Rahîm olan Allah'ın adıyla.",
       "ses": "001001"
      },
      {
       "ar": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
       "tr": "Elhamdü lillâhi rabbil'âlemîn.",
       "meal": "Hamd, âlemlerin Rabbi Allah'a mahsustur.",
       "ses": "001002"
      },
      {
       "ar": "الرَّحْمَٰنِ الرَّحِيمِ",
       "tr": "Errahmânirrahîm.",
       "meal": "O, Rahmân'dır, Rahîm'dir.",
       "ses": "001003"
      },
      {
       "ar": "مَالِكِ يَوْمِ الدِّينِ",
       "tr": "Mâliki yevmiddîn.",
       "meal": "Hesap ve ceza gününün sahibidir.",
       "ses": "001004"
      },
      {
       "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
       "tr": "İyyâke na'büdü ve iyyâke neste'în.",
       "meal": "Yalnız sana kulluk eder, yalnız senden yardım dileriz.",
       "ses": "001005"
      },
      {
       "ar": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
       "tr": "İhdinassırâtalmüstakîm.",
       "meal": "Bizi dosdoğru yola ilet;",
       "ses": "001006"
      },
      {
       "ar": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
       "tr": "Sırâtallezîne en'amte aleyhim, ğayrilmağdûbi aleyhim ve leddâllîn.",
       "meal": "Nimet verdiklerinin yoluna; gazaba uğrayanların ve sapanların yoluna değil.",
       "ses": "001007"
      }
     ],
     "tefsir": "Kur'an'ın özü ve namazın vazgeçilmez suresidir; Peygamberimiz, Fâtiha okunmadan namazın tamam olmayacağını bildirmiştir. İlk ayetleri Allah'ı tanıtır ve över. Ortadaki ayet kulun sözüdür: yalnız sana kulluk eder, yalnız senden yardım dileriz. Son ayetleri ise en büyük duadır: bizi doğru yoldan ayırma.",
     "akilda": "Önce hamd, sonra söz, sonra dua: Fâtiha, kulun Rabbiyle konuşmasıdır.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Ezân 95; Müslim, Salât 34."
    },
    {
     "id": "duha",
     "tur": "sure",
     "no": 93,
     "ad": "Duhâ Suresi",
     "kisaAd": "Duhâ",
     "arAd": "الضحى",
     "anlam": "Kuşluk Vakti",
     "konu": "Rabbin seni bırakmadı",
     "yer": "Mekke",
     "ayetSayisi": 11,
     "satirlar": [
      {
       "ar": "وَالضُّحَىٰ",
       "tr": "Vedduhâ.",
       "meal": "Kuşluk vaktine andolsun,",
       "ses": "093001"
      },
      {
       "ar": "وَاللَّيْلِ إِذَا سَجَىٰ",
       "tr": "Velleyli izâ secâ.",
       "meal": "Karanlığı çöktüğü zaman geceye andolsun ki,",
       "ses": "093002"
      },
      {
       "ar": "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ",
       "tr": "Mâ vedde'ake rabbüke ve mâ kalâ.",
       "meal": "Rabbin seni bırakmadı, sana darılmadı da.",
       "ses": "093003"
      },
      {
       "ar": "وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ",
       "tr": "Ve lel'âhıratü hayrun leke minel'ûlâ.",
       "meal": "Senin için âhiret, dünyadan elbette daha hayırlıdır.",
       "ses": "093004"
      },
      {
       "ar": "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
       "tr": "Ve lesevfe yu'tîke rabbüke feterdâ.",
       "meal": "Rabbin sana verecek, sen de hoşnut olacaksın.",
       "ses": "093005"
      },
      {
       "ar": "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ",
       "tr": "Elem yecidke yetîmen feâvâ.",
       "meal": "O seni yetim bulup barındırmadı mı?",
       "ses": "093006"
      },
      {
       "ar": "وَوَجَدَكَ ضَالًّا فَهَدَىٰ",
       "tr": "Ve vecedeke dâllen fehedâ.",
       "meal": "Seni yol bilmez hâlde bulup yola iletmedi mi?",
       "ses": "093007"
      },
      {
       "ar": "وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ",
       "tr": "Ve vecedeke 'âilen feağnâ.",
       "meal": "Seni ihtiyaç içinde bulup zengin etmedi mi?",
       "ses": "093008"
      },
      {
       "ar": "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ",
       "tr": "Feemmelyetîme felâ takher.",
       "meal": "Öyleyse yetimi sakın ezme.",
       "ses": "093009"
      },
      {
       "ar": "وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ",
       "tr": "Ve emmessâile felâ tenher.",
       "meal": "İsteyeni sakın azarlama.",
       "ses": "093010"
      },
      {
       "ar": "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
       "tr": "Ve emmâ bini'meti rabbike fehaddis.",
       "meal": "Rabbinin nimetini ise durmadan anlat.",
       "ses": "093011"
      }
     ],
     "tefsir": "Vahiy bir süre kesilince müşrikler, Rabbinin Peygamberimizi terk ettiğini söylediler; bu sure onu teselli etmek için indi. Allah, yetimken barındırdığı, yol gösterdiği ve ihtiyaçtan kurtardığı elçisine geçmiş nimetlerini hatırlatır, geleceğin daha güzel olacağını müjdeler. Karşılığında üç görev verir: yetimi ezme, isteyeni azarlama, nimeti anlat.",
     "akilda": "Gece ne kadar karanlık olsa da kuşluk gelir: Rabbin seni bırakmadı.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "insirah",
     "tur": "sure",
     "no": 94,
     "ad": "İnşirâh Suresi",
     "kisaAd": "İnşirâh",
     "arAd": "الشرح",
     "anlam": "Ferahlama",
     "konu": "Zorlukla beraber kolaylık",
     "yer": "Mekke",
     "ayetSayisi": 8,
     "satirlar": [
      {
       "ar": "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ",
       "tr": "Elem neşrah leke sadrek.",
       "meal": "Biz senin göğsünü açıp genişletmedik mi?",
       "ses": "094001"
      },
      {
       "ar": "وَوَضَعْنَا عَنْكَ وِزْرَكَ",
       "tr": "Ve vada'nâ 'anke vizrek.",
       "meal": "Yükünü senden indirmedik mi?",
       "ses": "094002"
      },
      {
       "ar": "الَّذِي أَنْقَضَ ظَهْرَكَ",
       "tr": "Ellezî enkada zahrek.",
       "meal": "O yük ki sırtını çökertmişti.",
       "ses": "094003"
      },
      {
       "ar": "وَرَفَعْنَا لَكَ ذِكْرَكَ",
       "tr": "Ve refa'nâ leke zikrek.",
       "meal": "Senin şânını yüceltmedik mi?",
       "ses": "094004"
      },
      {
       "ar": "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
       "tr": "Feinne me'al'usri yüsrâ.",
       "meal": "Şüphesiz zorlukla beraber bir kolaylık vardır.",
       "ses": "094005"
      },
      {
       "ar": "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
       "tr": "İnne me'al'usri yüsrâ.",
       "meal": "Gerçekten, zorlukla beraber bir kolaylık vardır.",
       "ses": "094006"
      },
      {
       "ar": "فَإِذَا فَرَغْتَ فَانْصَبْ",
       "tr": "Feizâ ferağte fensab.",
       "meal": "Öyleyse bir işi bitirince hemen başka bir işe koyul,",
       "ses": "094007"
      },
      {
       "ar": "وَإِلَىٰ رَبِّكَ فَارْغَبْ",
       "tr": "Ve ilâ rabbike ferğab.",
       "meal": "Ve yalnız Rabbine yönel.",
       "ses": "094008"
      }
     ],
     "tefsir": "Duhâ suresinin devamı gibidir. Allah, Peygamberimizin gönlünü genişlettiğini, yükünü hafiflettiğini ve adını yücelttiğini bildirir. Zorlukla beraber kolaylık müjdesi iki kez tekrarlanır; müfessirler bunu, bir zorluğun iki kolaylığı yenemeyeceği şeklinde açıklar. Sure, boş durmamayı ve yalnız Allah'a yönelmeyi öğütler.",
     "akilda": "Her zorluğun yanında bir kolaylık vardır; işin bitince yenisine koyul, yönün hep Rabbine olsun.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "tin",
     "tur": "sure",
     "no": 95,
     "ad": "Tîn Suresi",
     "kisaAd": "Tîn",
     "arAd": "التين",
     "anlam": "İncir",
     "konu": "En güzel biçimde yaratılış",
     "yer": "Mekke",
     "ayetSayisi": 8,
     "satirlar": [
      {
       "ar": "وَالتِّينِ وَالزَّيْتُونِ",
       "tr": "Vettîni vezzeytûn.",
       "meal": "İncire ve zeytine andolsun,",
       "ses": "095001"
      },
      {
       "ar": "وَطُورِ سِينِينَ",
       "tr": "Ve tûri sînîn.",
       "meal": "Sînâ dağına andolsun,",
       "ses": "095002"
      },
      {
       "ar": "وَهَٰذَا الْبَلَدِ الْأَمِينِ",
       "tr": "Ve hâzelbeledil'emîn.",
       "meal": "Ve bu güvenli şehre (Mekke'ye) andolsun ki,",
       "ses": "095003"
      },
      {
       "ar": "لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ",
       "tr": "Lekad halaknel'insâne fî ahseni takvîm.",
       "meal": "Biz insanı en güzel biçimde yarattık.",
       "ses": "095004"
      },
      {
       "ar": "ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ",
       "tr": "Sümme radednâhü esfele sâfilîn.",
       "meal": "Sonra onu aşağıların aşağısına çevirdik.",
       "ses": "095005"
      },
      {
       "ar": "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ",
       "tr": "İllellezîne âmenû ve 'amilussâlihâti felehüm ecrun ğayru memnûn.",
       "meal": "Ancak iman edip sâlih ameller işleyenler başka; onlar için kesintisiz bir ödül vardır.",
       "ses": "095006"
      },
      {
       "ar": "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ",
       "tr": "Femâ yükezzibüke ba'dü biddîn.",
       "meal": "Öyleyse ey insan, bundan sonra sana hesap gününü ne yalanlatabilir?",
       "ses": "095007"
      },
      {
       "ar": "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ",
       "tr": "Eleysallâhü biahkemilhâkimîn.",
       "meal": "Allah, hükmedenlerin en iyi hükmedeni değil midir?",
       "ses": "095008"
      }
     ],
     "tefsir": "İncir, zeytin, Sînâ dağı ve Mekke; vahyin indiği bereketli yerleri hatırlatır. Allah insanı beden ve ruh yönüyle en güzel biçimde yaratmıştır; ama insan bu değerini iman ve iyi işlerle korumazsa en aşağı seviyeye düşer. Kurtulanlar, iman edip sâlih amel işleyenlerdir.",
     "akilda": "En güzel biçimde yaratıldın; değerini iman ve iyilikle koru.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "alak",
     "tur": "sure",
     "no": 96,
     "ad": "Alak Suresi",
     "kisaAd": "Alak",
     "arAd": "العلق",
     "anlam": "Rahme Tutunan Hücre",
     "konu": "İlk vahiy: Oku!",
     "yer": "Mekke",
     "ayetSayisi": 19,
     "not": "19. ayet secde ayetidir; okuyan veya dinleyen kişinin tilâvet secdesi yapması gerekir.",
     "satirlar": [
      {
       "ar": "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
       "tr": "İkra' bismi rabbikellezî halak.",
       "meal": "Yaratan Rabbinin adıyla oku!",
       "ses": "096001"
      },
      {
       "ar": "خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ",
       "tr": "Halakal'insâne min 'alak.",
       "meal": "O, insanı alaktan (rahme tutunan hücreden) yarattı.",
       "ses": "096002"
      },
      {
       "ar": "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ",
       "tr": "İkra' ve rabbükel'ekrem.",
       "meal": "Oku! Rabbin sonsuz kerem sahibidir.",
       "ses": "096003"
      },
      {
       "ar": "الَّذِي عَلَّمَ بِالْقَلَمِ",
       "tr": "Ellezî 'alleme bilkalem.",
       "meal": "O, kalemle yazmayı öğretendir;",
       "ses": "096004"
      },
      {
       "ar": "عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ",
       "tr": "'Allemel'insâne mâ lem ya'lem.",
       "meal": "İnsana bilmediğini öğretendir.",
       "ses": "096005"
      },
      {
       "ar": "كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغَىٰ",
       "tr": "Kellâ innel'insâne leyetğâ.",
       "meal": "Hayır! Doğrusu insan azar;",
       "ses": "096006"
      },
      {
       "ar": "أَنْ رَآهُ اسْتَغْنَىٰ",
       "tr": "Er raâhüstağnâ.",
       "meal": "Kendini kendine yeterli gördüğü için.",
       "ses": "096007"
      },
      {
       "ar": "إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ",
       "tr": "İnne ilâ rabbikerruc'â.",
       "meal": "Oysa dönüş mutlaka Rabbinedir.",
       "ses": "096008"
      },
      {
       "ar": "أَرَأَيْتَ الَّذِي يَنْهَىٰ",
       "tr": "Eraeytellezî yenhâ.",
       "meal": "Gördün mü şu engelleyeni;",
       "ses": "096009"
      },
      {
       "ar": "عَبْدًا إِذَا صَلَّىٰ",
       "tr": "'Abden izâ sallâ.",
       "meal": "Namaz kıldığı zaman bir kulu?",
       "ses": "096010"
      },
      {
       "ar": "أَرَأَيْتَ إِنْ كَانَ عَلَى الْهُدَىٰ",
       "tr": "Eraeyte in kâne 'alelhüdâ.",
       "meal": "Ne dersin, ya o kul doğru yoldaysa,",
       "ses": "096011"
      },
      {
       "ar": "أَوْ أَمَرَ بِالتَّقْوَىٰ",
       "tr": "Ev emera bittakvâ.",
       "meal": "Yahut takvâyı emrediyorsa?",
       "ses": "096012"
      },
      {
       "ar": "أَرَأَيْتَ إِنْ كَذَّبَ وَتَوَلَّىٰ",
       "tr": "Eraeyte in kezzebe ve tevellâ.",
       "meal": "Ne dersin, ya öteki yalanlıyor ve yüz çeviriyorsa?",
       "ses": "096013"
      },
      {
       "ar": "أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ",
       "tr": "Elem ya'lem biennallâhe yerâ.",
       "meal": "Allah'ın her şeyi gördüğünü bilmiyor mu?",
       "ses": "096014"
      },
      {
       "ar": "كَلَّا لَئِنْ لَمْ يَنْتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ",
       "tr": "Kellâ lein lem yentehi, lenesfe'an binnâsıyeh.",
       "meal": "Hayır! Eğer vazgeçmezse onu perçeminden tutup çekeceğiz;",
       "ses": "096015"
      },
      {
       "ar": "نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ",
       "tr": "Nâsıyetin kâzibetin hâtıeh.",
       "meal": "O yalancı, günahkâr perçeminden!",
       "ses": "096016"
      },
      {
       "ar": "فَلْيَدْعُ نَادِيَهُ",
       "tr": "Felyed'u nâdiyeh.",
       "meal": "Haydi, çağırsın meclisini.",
       "ses": "096017"
      },
      {
       "ar": "سَنَدْعُ الزَّبَانِيَةَ",
       "tr": "Sened'uzzebâniyeh.",
       "meal": "Biz de zebânîleri çağıracağız.",
       "ses": "096018"
      },
      {
       "ar": "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ ۩",
       "tr": "Kellâ, lâ tütı'hü vescüd vakterib.",
       "meal": "Hayır! Ona boyun eğme; secde et ve Rabbine yaklaş.",
       "ses": "096019"
      }
     ],
     "tefsir": "İlk beş ayet, Hira mağarasında inen ilk vahiydir ve oku emriyle başlar; okumanın, yazmanın ve bilginin Allah'ın bir ikramı olduğunu öğretir. Devamı, kendini yeterli görüp azan ve namaz kılanı engellemeye kalkan kimseyi uyarır; rivayetlere göre bu kişi Ebû Cehil'dir. Sure, secde et ve yaklaş emriyle biter; çünkü kul Rabbine en çok secdede yakındır.",
     "akilda": "İlk emir: Oku! Son emir: Secde et ve yaklaş.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Bed'ü'l-vahy 3; Müslim, Salât 215."
    },
    {
     "id": "kadir",
     "tur": "sure",
     "no": 97,
     "ad": "Kadir Suresi",
     "kisaAd": "Kadir",
     "arAd": "القدر",
     "anlam": "Kadir Gecesi",
     "konu": "Bin aydan hayırlı gece",
     "yer": "Mekke",
     "ayetSayisi": 5,
     "satirlar": [
      {
       "ar": "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ",
       "tr": "İnnâ enzelnâhü fî leyletilkadr.",
       "meal": "Biz onu (Kur'an'ı) Kadir gecesinde indirdik.",
       "ses": "097001"
      },
      {
       "ar": "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ",
       "tr": "Ve mâ edrâke mâ leyletülkadr.",
       "meal": "Kadir gecesinin ne olduğunu sen nereden bileceksin?",
       "ses": "097002"
      },
      {
       "ar": "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ",
       "tr": "Leyletülkadri hayrun min elfi şehr.",
       "meal": "Kadir gecesi bin aydan daha hayırlıdır.",
       "ses": "097003"
      },
      {
       "ar": "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ",
       "tr": "Tenezzelülmelâiketü verrûhu fîhâ biizni rabbihim min külli emr.",
       "meal": "Melekler ve Rûh (Cebrâil), o gecede Rablerinin izniyle her iş için iner.",
       "ses": "097004"
      },
      {
       "ar": "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ",
       "tr": "Selâmün hiye hattâ matla'ilfecr.",
       "meal": "O gece, tan yeri ağarıncaya kadar esenliktir.",
       "ses": "097005"
      }
     ],
     "tefsir": "Kur'an'ın indirilmeye başlandığı geceyi anlatır. Bu tek gece, içinde Kadir gecesi bulunmayan bin aydan, yani seksen yılı aşkın bir ömürden daha hayırlıdır. Melekler ve Cebrâil yeryüzüne iner; gece, tan ağarıncaya kadar esenlikle doludur. Peygamberimiz bu geceyi Ramazan'ın son on gününde aramayı tavsiye etmiştir.",
     "akilda": "Bir gece, bin aydan hayırlı; değerini Kur'an'dan alır.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Fazlu Leyleti'l-kadr 3; Müslim, Sıyâm 219."
    },
    {
     "id": "beyyine",
     "tur": "sure",
     "no": 98,
     "ad": "Beyyine Suresi",
     "kisaAd": "Beyyine",
     "arAd": "البينة",
     "anlam": "Apaçık Delil",
     "konu": "Dinin özü ihlâstır",
     "yer": "Medine",
     "ayetSayisi": 8,
     "satirlar": [
      {
       "ar": "لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ",
       "tr": "Lem yekünillezîne keferû min ehlilkitâbi velmüşrikîne münfekkîne hattâ te'tiyehümülbeyyineh.",
       "meal": "Ehl-i kitaptan ve müşriklerden inkâr edenler, kendilerine apaçık delil gelinceye kadar inkârlarından ayrılacak değillerdi.",
       "ses": "098001"
      },
      {
       "ar": "رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً",
       "tr": "Rasûlün minallâhi yetlû suhufen mutahherah.",
       "meal": "O delil, Allah tarafından gönderilen ve tertemiz sayfaları okuyan bir elçidir.",
       "ses": "098002"
      },
      {
       "ar": "فِيهَا كُتُبٌ قَيِّمَةٌ",
       "tr": "Fîhâ kütübün kayyimeh.",
       "meal": "O sayfalarda dosdoğru hükümler vardır.",
       "ses": "098003"
      },
      {
       "ar": "وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ",
       "tr": "Ve mâ teferrekallezîne ûtülkitâbe illâ min ba'di mâ câethümülbeyyineh.",
       "meal": "Kendilerine kitap verilenler, ancak o apaçık delil geldikten sonra ayrılığa düştüler.",
       "ses": "098004"
      },
      {
       "ar": "وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ",
       "tr": "Ve mâ ümirû illâ liya'büdullâhe muhlisîne lehüddîne hunefâe ve yukîmussalâte ve yü'tüzzekâte ve zâlike dînülkayyimeh.",
       "meal": "Oysa onlara yalnızca, dini Allah'a has kılarak ve hakka yönelerek O'na kulluk etmeleri, namazı kılmaları ve zekâtı vermeleri emredilmişti. İşte dosdoğru din budur.",
       "ses": "098005"
      },
      {
       "ar": "إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ",
       "tr": "İnnellezîne keferû min ehlilkitâbi velmüşrikîne fî nâri cehenneme hâlidîne fîhâ, ülâike hüm şerrulberiyyeh.",
       "meal": "Ehl-i kitaptan ve müşriklerden inkâr edenler, içinde ebedî kalmak üzere cehennem ateşindedirler. İşte onlar yaratılmışların en kötüsüdür.",
       "ses": "098006"
      },
      {
       "ar": "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ",
       "tr": "İnnellezîne âmenû ve 'amilussâlihâti ülâike hüm hayrulberiyyeh.",
       "meal": "İman edip sâlih ameller işleyenlere gelince, işte onlar yaratılmışların en hayırlısıdır.",
       "ses": "098007"
      },
      {
       "ar": "جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ",
       "tr": "Cezâühüm 'inde rabbihim cennâtü 'adnin tecrî min tahtihel'enhâru hâlidîne fîhâ ebedâ, radıyallâhü 'anhüm ve radû 'anh, zâlike limen haşiye rabbeh.",
       "meal": "Onların Rableri katındaki ödülü, içinden ırmaklar akan ve içinde ebedî kalacakları Adn cennetleridir. Allah onlardan razı olmuş, onlar da Allah'tan razı olmuşlardır. İşte bu, Rabbine saygı duyan kimse içindir.",
       "ses": "098008"
      }
     ],
     "tefsir": "Beyyine, apaçık delil demektir; bu delil, tertemiz sayfaları okuyan Peygamberimiz ve getirdiği Kur'an'dır. Sure dinin özünü tek ayette toplar: Allah'a içtenlikle kulluk etmek, namazı kılmak ve zekâtı vermek. İnsanlar bu çağrı karşısında ikiye ayrılır: inkâr edenler yaratılmışların en kötüsü, iman edip iyi işler yapanlar ise en hayırlısıdır.",
     "akilda": "Dinin özü ihlâstır: Allah onlardan razı, onlar da Allah'tan razı.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "zilzal",
     "tur": "sure",
     "no": 99,
     "ad": "Zilzâl Suresi",
     "kisaAd": "Zilzâl",
     "arAd": "الزلزلة",
     "anlam": "Sarsıntı",
     "konu": "Zerre kadar iyilik kaybolmaz",
     "yer": "Medine",
     "ayetSayisi": 8,
     "satirlar": [
      {
       "ar": "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا",
       "tr": "İzâ zülziletil'ardu zilzâlehâ.",
       "meal": "Yer, o dehşetli sarsıntısıyla sarsıldığı,",
       "ses": "099001"
      },
      {
       "ar": "وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا",
       "tr": "Ve ahracetil'ardu eskâlehâ.",
       "meal": "Toprak, ağırlıklarını dışarı çıkardığı,",
       "ses": "099002"
      },
      {
       "ar": "وَقَالَ الْإِنْسَانُ مَا لَهَا",
       "tr": "Ve kâlel'insânü mâ lehâ.",
       "meal": "Ve insan \"Buna ne oluyor?\" dediği zaman,",
       "ses": "099003"
      },
      {
       "ar": "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا",
       "tr": "Yevmeizin tühaddisü ahbârahâ.",
       "meal": "İşte o gün yer, bütün haberlerini anlatır;",
       "ses": "099004"
      },
      {
       "ar": "بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا",
       "tr": "Bienne rabbeke evhâ lehâ.",
       "meal": "Çünkü Rabbin ona öyle vahyetmiştir.",
       "ses": "099005"
      },
      {
       "ar": "يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ",
       "tr": "Yevmeizin yasdürunnâsü eştâten liyürav a'mâlehüm.",
       "meal": "O gün insanlar, yaptıkları kendilerine gösterilsin diye bölük bölük çıkarlar.",
       "ses": "099006"
      },
      {
       "ar": "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ",
       "tr": "Femen ya'mel miskâle zerratin hayran yerah.",
       "meal": "Kim zerre kadar hayır işlemişse onu görür.",
       "ses": "099007"
      },
      {
       "ar": "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ",
       "tr": "Ve men ya'mel miskâle zerratin şerran yerah.",
       "meal": "Kim de zerre kadar kötülük işlemişse onu görür.",
       "ses": "099008"
      }
     ],
     "tefsir": "Kıyamet günü yerin şiddetle sarsılacağını, içindekileri dışarı atacağını ve üzerinde yapılan her şeye şahitlik edeceğini haber verir. O gün hiçbir amel kaybolmaz: zerre kadar iyilik de zerre kadar kötülük de sahibinin önüne konur. Peygamberimiz son iki ayeti, benzersiz ve kapsamlı ayet olarak nitelemiştir.",
     "akilda": "Zerre kadar iyilik de zerre kadar kötülük de kaybolmaz.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Müsâkât 12; Müslim, Zekât 24."
    },
    {
     "id": "adiyat",
     "tur": "sure",
     "no": 100,
     "ad": "Âdiyât Suresi",
     "kisaAd": "Âdiyât",
     "arAd": "العاديات",
     "anlam": "Koşanlar",
     "konu": "İnsanın nankörlüğü",
     "yer": "Mekke",
     "ayetSayisi": 11,
     "satirlar": [
      {
       "ar": "وَالْعَادِيَاتِ ضَبْحًا",
       "tr": "Vel'âdiyâti dabhâ.",
       "meal": "Nefes nefese koşanlara,",
       "ses": "100001"
      },
      {
       "ar": "فَالْمُورِيَاتِ قَدْحًا",
       "tr": "Felmûriyâti kadhâ.",
       "meal": "Tırnaklarıyla kıvılcım saçanlara,",
       "ses": "100002"
      },
      {
       "ar": "فَالْمُغِيرَاتِ صُبْحًا",
       "tr": "Felmuğîrâti subhâ.",
       "meal": "Sabah vakti baskın yapanlara,",
       "ses": "100003"
      },
      {
       "ar": "فَأَثَرْنَ بِهِ نَقْعًا",
       "tr": "Feeserne bihî nak'â.",
       "meal": "Orada tozu dumana katanlara,",
       "ses": "100004"
      },
      {
       "ar": "فَوَسَطْنَ بِهِ جَمْعًا",
       "tr": "Fevesatne bihî cem'â.",
       "meal": "Ve bir topluluğun ortasına dalanlara andolsun ki,",
       "ses": "100005"
      },
      {
       "ar": "إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ",
       "tr": "İnnel'insâne lirabbihî lekenûd.",
       "meal": "İnsan, Rabbine karşı gerçekten çok nankördür.",
       "ses": "100006"
      },
      {
       "ar": "وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ",
       "tr": "Ve innehû 'alâ zâlike leşehîd.",
       "meal": "Buna kendisi de şahittir.",
       "ses": "100007"
      },
      {
       "ar": "وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ",
       "tr": "Ve innehû lihubbilhayri leşedîd.",
       "meal": "O, mal sevgisine de aşırı düşkündür.",
       "ses": "100008"
      },
      {
       "ar": "۞ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ",
       "tr": "Efelâ ya'lemü izâ bu'sira mâ filkubûr.",
       "meal": "Bilmez mi ki, kabirlerdekiler dışarı çıkarıldığı,",
       "ses": "100009"
      },
      {
       "ar": "وَحُصِّلَ مَا فِي الصُّدُورِ",
       "tr": "Ve hussıle mâ fissudûr.",
       "meal": "Ve göğüslerdekiler ortaya döküldüğü zaman,",
       "ses": "100010"
      },
      {
       "ar": "إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ",
       "tr": "İnne rabbehüm bihim yevmeizin lehabîr.",
       "meal": "İşte o gün Rableri onların her hâlinden haberdardır.",
       "ses": "100011"
      }
     ],
     "tefsir": "Sure, sahibi için nefes nefese koşan atlara yeminle başlar. At, kendisini besleyen sahibine böylesine bağlıyken; insan, kendisini yaratıp sayısız nimet veren Rabbine karşı nankörlük eder ve mala aşırı düşkündür. Sure, kabirlerin açılıp kalplerdeki gizlilerin ortaya döküleceği günü hatırlatarak uyarır.",
     "akilda": "At sahibine vefalı; ya insan Rabbine?",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "karia",
     "tur": "sure",
     "no": 101,
     "ad": "Kâria Suresi",
     "kisaAd": "Kâria",
     "arAd": "القارعة",
     "anlam": "Büyük Felaket",
     "konu": "Amellerin tartılacağı gün",
     "yer": "Mekke",
     "ayetSayisi": 11,
     "satirlar": [
      {
       "ar": "الْقَارِعَةُ",
       "tr": "Elkâri'ah.",
       "meal": "Kapıları döven o büyük felaket!",
       "ses": "101001"
      },
      {
       "ar": "مَا الْقَارِعَةُ",
       "tr": "Melkâri'ah.",
       "meal": "Nedir o büyük felaket?",
       "ses": "101002"
      },
      {
       "ar": "وَمَا أَدْرَاكَ مَا الْقَارِعَةُ",
       "tr": "Ve mâ edrâke melkâri'ah.",
       "meal": "O büyük felaketin ne olduğunu sen nereden bileceksin?",
       "ses": "101003"
      },
      {
       "ar": "يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ",
       "tr": "Yevme yekûnünnâsü kelferâşilmebsûs.",
       "meal": "O gün insanlar, etrafa saçılmış pervaneler gibi olur.",
       "ses": "101004"
      },
      {
       "ar": "وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ",
       "tr": "Ve tekûnülcibâlü kel'ihnilmenfûş.",
       "meal": "Dağlar da atılmış renkli yün gibi olur.",
       "ses": "101005"
      },
      {
       "ar": "فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ",
       "tr": "Feemmâ men sekulet mevâzînüh.",
       "meal": "Kimin tartıları ağır gelirse,",
       "ses": "101006"
      },
      {
       "ar": "فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ",
       "tr": "Fehüve fî 'îşetin râdıyeh.",
       "meal": "O, hoşnut olacağı bir hayat içindedir.",
       "ses": "101007"
      },
      {
       "ar": "وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ",
       "tr": "Ve emmâ men haffet mevâzînüh.",
       "meal": "Kimin de tartıları hafif gelirse,",
       "ses": "101008"
      },
      {
       "ar": "فَأُمُّهُ هَاوِيَةٌ",
       "tr": "Feümmühû hâviyeh.",
       "meal": "Onun varacağı yer Hâviye'dir.",
       "ses": "101009"
      },
      {
       "ar": "وَمَا أَدْرَاكَ مَا هِيَهْ",
       "tr": "Ve mâ edrâke mâ hiyeh.",
       "meal": "Onun ne olduğunu sen nereden bileceksin?",
       "ses": "101010"
      },
      {
       "ar": "نَارٌ حَامِيَةٌ",
       "tr": "Nârun hâmiyeh.",
       "meal": "O, kızgın bir ateştir.",
       "ses": "101011"
      }
     ],
     "tefsir": "Kâria, kalpleri yerinden oynatan kıyametin adıdır. O gün insanlar ateşin çevresinde uçuşan pervaneler gibi dağılır, dağlar atılmış yün gibi savrulur. Sonucu terazi belirler: iyilikleri ağır gelen hoşnut bir hayata kavuşur, hafif gelen ise kızgın ateşe varır.",
     "akilda": "O gün terazide ağır gelen, iyiliklerindir.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "tekasur",
     "tur": "sure",
     "no": 102,
     "ad": "Tekâsür Suresi",
     "kisaAd": "Tekâsür",
     "arAd": "التكاثر",
     "anlam": "Çoklukla Övünme",
     "konu": "Her nimetin hesabı var",
     "yer": "Mekke",
     "ayetSayisi": 8,
     "satirlar": [
      {
       "ar": "أَلْهَاكُمُ التَّكَاثُرُ",
       "tr": "Elhâkümüttekâsür.",
       "meal": "Çoklukla övünmek sizi oyaladı;",
       "ses": "102001"
      },
      {
       "ar": "حَتَّىٰ زُرْتُمُ الْمَقَابِرَ",
       "tr": "Hattâ zürtümülmekâbir.",
       "meal": "Kabirlere varıncaya kadar.",
       "ses": "102002"
      },
      {
       "ar": "كَلَّا سَوْفَ تَعْلَمُونَ",
       "tr": "Kellâ sevfe ta'lemûn.",
       "meal": "Hayır! Yakında bileceksiniz.",
       "ses": "102003"
      },
      {
       "ar": "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ",
       "tr": "Sümme kellâ sevfe ta'lemûn.",
       "meal": "Yine hayır! Yakında bileceksiniz.",
       "ses": "102004"
      },
      {
       "ar": "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ",
       "tr": "Kellâ lev ta'lemûne 'ilmelyakîn.",
       "meal": "Hayır! Keşke kesin bir bilgiyle bilseydiniz.",
       "ses": "102005"
      },
      {
       "ar": "لَتَرَوُنَّ الْجَحِيمَ",
       "tr": "Leteravünnelcahîm.",
       "meal": "Andolsun, cehennemi mutlaka göreceksiniz.",
       "ses": "102006"
      },
      {
       "ar": "ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ",
       "tr": "Sümme leteravünnehâ 'aynelyakîn.",
       "meal": "Sonra onu gözünüzle, kesin olarak göreceksiniz.",
       "ses": "102007"
      },
      {
       "ar": "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ",
       "tr": "Sümme letüs'elünne yevmeizin 'aninna'îm.",
       "meal": "Sonra o gün, size verilen her nimetten mutlaka sorguya çekileceksiniz.",
       "ses": "102008"
      }
     ],
     "tefsir": "Mal, evlat ve sayı çokluğuyla övünme yarışı, insanı ölüm kapıyı çalana kadar asıl amacından alıkoyar. Sure peş peşe uyarır: gerçeği yakında bileceksiniz. Son ayet hesabı hatırlatır; sağlık, boş vakit, güvenlik, yenilen ve içilen her şey sorulacak nimetlerdendir.",
     "akilda": "Çokluk yarışı kabre kadar sürer; sonra her nimetin hesabı sorulur.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "asr",
     "tur": "sure",
     "no": 103,
     "ad": "Asr Suresi",
     "kisaAd": "Asr",
     "arAd": "العصر",
     "anlam": "Zaman",
     "konu": "Kurtuluşun dört şartı",
     "yer": "Mekke",
     "ayetSayisi": 3,
     "satirlar": [
      {
       "ar": "وَالْعَصْرِ",
       "tr": "Vel'asr.",
       "meal": "Zamana andolsun ki,",
       "ses": "103001"
      },
      {
       "ar": "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
       "tr": "İnnel'insâne lefî husr.",
       "meal": "İnsan gerçekten ziyandadır.",
       "ses": "103002"
      },
      {
       "ar": "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
       "tr": "İllellezîne âmenû ve 'amilussâlihâti ve tevâsav bilhakkı ve tevâsav bissabr.",
       "meal": "Ancak iman edip sâlih ameller işleyenler, birbirine hakkı tavsiye edenler ve birbirine sabrı tavsiye edenler başka.",
       "ses": "103003"
      }
     ],
     "tefsir": "Üç kısa ayette kurtuluşun yolunu özetler. Zaman insanın sermayesidir ve her an erimektedir; bu yüzden insan ziyandadır. Kurtulanlar dört şeyi bir araya getirenlerdir: iman, sâlih amel, hakkı tavsiye ve sabrı tavsiye. İmam Şâfiî, insanlar yalnızca bu sure üzerinde düşünselerdi onlara yeterdi, demiştir.",
     "akilda": "Zaman eriyen bir sermayedir: iman et, iyilik yap, hakkı ve sabrı tavsiye et.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "humeze",
     "tur": "sure",
     "no": 104,
     "ad": "Hümeze Suresi",
     "kisaAd": "Hümeze",
     "arAd": "الهمزة",
     "anlam": "Arkadan Çekiştiren",
     "konu": "Dil ve mal sınavı",
     "yer": "Mekke",
     "ayetSayisi": 9,
     "satirlar": [
      {
       "ar": "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ",
       "tr": "Veylün likülli hümezetin lümezeh.",
       "meal": "İnsanları arkadan çekiştiren, kaş göz işaretiyle alay eden herkesin vay hâline!",
       "ses": "104001"
      },
      {
       "ar": "الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ",
       "tr": "Ellezî ceme'a mâlen ve 'addedeh.",
       "meal": "O ki mal toplar ve onu sayıp durur.",
       "ses": "104002"
      },
      {
       "ar": "يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ",
       "tr": "Yahsebü enne mâlehû ahledeh.",
       "meal": "Malının kendisini ebedî yaşatacağını sanır.",
       "ses": "104003"
      },
      {
       "ar": "كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ",
       "tr": "Kellâ leyünbezenne filhutameh.",
       "meal": "Hayır! O, mutlaka Hutame'ye atılacaktır.",
       "ses": "104004"
      },
      {
       "ar": "وَمَا أَدْرَاكَ مَا الْحُطَمَةُ",
       "tr": "Ve mâ edrâke melhutameh.",
       "meal": "Hutame'nin ne olduğunu sen nereden bileceksin?",
       "ses": "104005"
      },
      {
       "ar": "نَارُ اللَّهِ الْمُوقَدَةُ",
       "tr": "Nârullâhilmûkadeh.",
       "meal": "O, Allah'ın tutuşturulmuş ateşidir;",
       "ses": "104006"
      },
      {
       "ar": "الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ",
       "tr": "Elletî tettali'u 'alel'ef'ideh.",
       "meal": "Yüreklere kadar işleyen ateş.",
       "ses": "104007"
      },
      {
       "ar": "إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ",
       "tr": "İnnehâ 'aleyhim mü'sadeh.",
       "meal": "O ateş onların üzerine kapatılacaktır;",
       "ses": "104008"
      },
      {
       "ar": "فِي عَمَدٍ مُمَدَّدَةٍ",
       "tr": "Fî 'amedin mümeddedeh.",
       "meal": "Uzatılmış direkler arasında.",
       "ses": "104009"
      }
     ],
     "tefsir": "İnsanları arkalarından çekiştiren, kaş göz işaretiyle küçümseyen ve malını sayıp durarak ona güvenen kimseyi kınar. Mal kimseyi ölümsüz kılmaz; bu ahlâkın sonu, kalplere kadar işleyen Hutame ateşidir. Sure, dili ve malı doğru kullanmaya çağırır.",
     "akilda": "Dilinle kırma, malınla övünme.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "fil",
     "tur": "sure",
     "no": 105,
     "ad": "Fîl Suresi",
     "kisaAd": "Fîl",
     "arAd": "الفيل",
     "anlam": "Fil",
     "konu": "Kâbe'nin korunması",
     "yer": "Mekke",
     "ayetSayisi": 5,
     "satirlar": [
      {
       "ar": "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ",
       "tr": "Elem tera keyfe fe'ale rabbüke biashâbilfîl.",
       "meal": "Rabbinin fil sahiplerine ne yaptığını görmedin mi?",
       "ses": "105001"
      },
      {
       "ar": "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ",
       "tr": "Elem yec'al keydehüm fî tadlîl.",
       "meal": "Onların tuzaklarını boşa çıkarmadı mı?",
       "ses": "105002"
      },
      {
       "ar": "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ",
       "tr": "Ve ersele 'aleyhim tayran ebâbîl.",
       "meal": "Üzerlerine sürü sürü kuşlar gönderdi.",
       "ses": "105003"
      },
      {
       "ar": "تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ",
       "tr": "Termîhim bihicâratin min siccîl.",
       "meal": "O kuşlar onlara pişmiş çamurdan taşlar atıyordu.",
       "ses": "105004"
      },
      {
       "ar": "فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ",
       "tr": "Fece'alehüm ke'asfin me'kûl.",
       "meal": "Sonunda onları yenilmiş ekin yaprağı gibi yaptı.",
       "ses": "105005"
      }
     ],
     "tefsir": "Peygamberimizin doğduğu yıl, Yemen valisi Ebrehe fillerle güçlendirilmiş ordusuyla Kâbe'yi yıkmaya geldi. Allah, sürü sürü kuşlarla bu orduyu helâk etti ve evini korudu. Sure, Allah'ın gücü karşısında en büyük orduların bile çaresiz kaldığını gösterir.",
     "akilda": "Allah evini korur; koca filler küçük kuşlara yenildi.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "kureys",
     "tur": "sure",
     "no": 106,
     "ad": "Kureyş Suresi",
     "kisaAd": "Kureyş",
     "arAd": "قريش",
     "anlam": "Kureyş Kabilesi",
     "konu": "Nimetin şükrü kulluktur",
     "yer": "Mekke",
     "ayetSayisi": 4,
     "satirlar": [
      {
       "ar": "لِإِيلَافِ قُرَيْشٍ",
       "tr": "Liîlâfi kurayş.",
       "meal": "Kureyş'e sağlanan güven ve kolaylık için,",
       "ses": "106001"
      },
      {
       "ar": "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ",
       "tr": "Îlâfihim rıhleteşşitâi vessayf.",
       "meal": "Kış ve yaz yolculuklarında onlara sağlanan güven ve kolaylık için,",
       "ses": "106002"
      },
      {
       "ar": "فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ",
       "tr": "Felya'büdû rabbe hâzelbeyt.",
       "meal": "Şu evin (Kâbe'nin) Rabbine kulluk etsinler.",
       "ses": "106003"
      },
      {
       "ar": "الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ",
       "tr": "Ellezî at'amehüm min cû'in ve âmenehüm min havf.",
       "meal": "O, kendilerini açlıktan doyuran ve korkudan emin kılandır.",
       "ses": "106004"
      }
     ],
     "tefsir": "Fîl suresinin devamı gibidir. Kâbe sayesinde Kureyş kabilesi saygı görür; kışın Yemen'e, yazın Şam'a güven içinde ticaret yolculuğu yapardı. Allah onlara iki büyük nimetini hatırlatır: açlıktan doyurmak ve korkudan emin kılmak. Bu nimetlerin şükrü, Kâbe'nin Rabbine kulluk etmektir.",
     "akilda": "Tok ve güvendeysen şükret: Kâbe'nin Rabbine kulluk et.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "maun",
     "tur": "sure",
     "no": 107,
     "ad": "Mâûn Suresi",
     "kisaAd": "Mâûn",
     "arAd": "الماعون",
     "anlam": "Küçük Yardım",
     "konu": "Namaz ve iyilik ayrılmaz",
     "yer": "Mekke",
     "ayetSayisi": 7,
     "satirlar": [
      {
       "ar": "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ",
       "tr": "Eraeytellezî yükezzibü biddîn.",
       "meal": "Dini yalanlayanı gördün mü?",
       "ses": "107001"
      },
      {
       "ar": "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ",
       "tr": "Fezâlikellezî yedu'ulyetîm.",
       "meal": "İşte o, yetimi itip kakar;",
       "ses": "107002"
      },
      {
       "ar": "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ",
       "tr": "Ve lâ yehuddu 'alâ ta'âmilmiskîn.",
       "meal": "Yoksulu doyurmaya teşvik etmez.",
       "ses": "107003"
      },
      {
       "ar": "فَوَيْلٌ لِلْمُصَلِّينَ",
       "tr": "Feveylün lilmusallîn.",
       "meal": "Vay hâline o namaz kılanların ki,",
       "ses": "107004"
      },
      {
       "ar": "الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ",
       "tr": "Ellezîne hüm 'an salâtihim sâhûn.",
       "meal": "Onlar namazlarını ciddiye almazlar;",
       "ses": "107005"
      },
      {
       "ar": "الَّذِينَ هُمْ يُرَاءُونَ",
       "tr": "Ellezîne hüm yürâûn.",
       "meal": "Onlar gösteriş yaparlar,",
       "ses": "107006"
      },
      {
       "ar": "وَيَمْنَعُونَ الْمَاعُونَ",
       "tr": "Ve yemne'ûnelmâ'ûn.",
       "meal": "Ve en küçük yardımı bile esirgerler.",
       "ses": "107007"
      }
     ],
     "tefsir": "Dini yalanlamanın davranıştaki izlerini gösterir: yetimi itip kakmak ve yoksulu doyurmaya ön ayak olmamak. Ardından namazını ciddiye almayan, gösteriş için kılan ve en küçük yardımı bile esirgeyenleri uyarır. Gerçek dindarlık, Allah'a içten kulluk ile insanlara iyiliği birleştirir.",
     "akilda": "Namaz ve iyilik birbirinden ayrılmaz.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    },
    {
     "id": "kevser",
     "tur": "sure",
     "no": 108,
     "ad": "Kevser Suresi",
     "kisaAd": "Kevser",
     "arAd": "الكوثر",
     "anlam": "Bol Hayır",
     "konu": "Nimete şükür: namaz ve kurban",
     "yer": "Mekke",
     "ayetSayisi": 3,
     "satirlar": [
      {
       "ar": "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
       "tr": "İnnâ a'taynâkelkevser.",
       "meal": "Şüphesiz biz sana Kevser'i verdik.",
       "ses": "108001"
      },
      {
       "ar": "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
       "tr": "Fesalli lirabbike venhar.",
       "meal": "Öyleyse Rabbin için namaz kıl ve kurban kes.",
       "ses": "108002"
      },
      {
       "ar": "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
       "tr": "İnne şânieke hüvel'ebter.",
       "meal": "Asıl soyu kesik olan, sana buğzedenin kendisidir.",
       "ses": "108003"
      }
     ],
     "tefsir": "Kur'an'ın en kısa suresidir. Oğulları küçük yaşta vefat edince müşrikler Peygamberimize soyu kesik dediler; Allah ise ona Kevser'i, yani bitmeyen hayrı ve cennetteki Kevser ırmağını verdiğini bildirdi. Bu nimetin şükrü namaz ve kurbandır. Asıl adı sanı unutulanlar, ona düşmanlık edenler olmuştur.",
     "akilda": "Allah verince bol verir; şükrü namaz ve kurbandır.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Müslim, Salât 53."
    },
    {
     "id": "kafirun",
     "tur": "sure",
     "no": 109,
     "ad": "Kâfirûn Suresi",
     "kisaAd": "Kâfirûn",
     "arAd": "الكافرون",
     "anlam": "İnkârcılar",
     "konu": "İnançta pazarlık olmaz",
     "yer": "Mekke",
     "ayetSayisi": 6,
     "satirlar": [
      {
       "ar": "قُلْ يَا أَيُّهَا الْكَافِرُونَ",
       "tr": "Kul yâ eyyühelkâfirûn.",
       "meal": "De ki: Ey inkârcılar!",
       "ses": "109001"
      },
      {
       "ar": "لَا أَعْبُدُ مَا تَعْبُدُونَ",
       "tr": "Lâ a'büdü mâ ta'büdûn.",
       "meal": "Ben sizin taptıklarınıza tapmam.",
       "ses": "109002"
      },
      {
       "ar": "وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ",
       "tr": "Ve lâ entüm 'âbidûne mâ a'büd.",
       "meal": "Siz de benim kulluk ettiğime kulluk edecek değilsiniz.",
       "ses": "109003"
      },
      {
       "ar": "وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ",
       "tr": "Ve lâ ene 'âbidün mâ 'abedtüm.",
       "meal": "Ben sizin taptıklarınıza tapacak değilim.",
       "ses": "109004"
      },
      {
       "ar": "وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ",
       "tr": "Ve lâ entüm 'âbidûne mâ a'büd.",
       "meal": "Siz de benim kulluk ettiğime kulluk edecek değilsiniz.",
       "ses": "109005"
      },
      {
       "ar": "لَكُمْ دِينُكُمْ وَلِيَ دِينِ",
       "tr": "Leküm dînüküm ve liye dîn.",
       "meal": "Sizin dininiz size, benim dinim banadır.",
       "ses": "109006"
      }
     ],
     "tefsir": "Mekkeli müşrikler Peygamberimize, bir yıl sen bizim putlarımıza tap, bir yıl da biz senin Rabbine tapalım, diye uzlaşma teklif ettiler; bu sure teklifi kesin olarak reddetti. İnançta pazarlık ve karışım olmaz; ama zorlama da yoktur: herkesin dini kendisinedir. Peygamberimiz bu sureyi ve İhlâs'ı sabah namazının sünnetinde okurdu.",
     "akilda": "İnançta pazarlık olmaz: sizin dininiz size, benim dinim bana.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Müslim, Müsâfirîn 98."
    },
    {
     "id": "nasr",
     "tur": "sure",
     "no": 110,
     "ad": "Nasr Suresi",
     "kisaAd": "Nasr",
     "arAd": "النصر",
     "anlam": "Yardım",
     "konu": "Zaferde tevazu",
     "yer": "Medine",
     "ayetSayisi": 3,
     "satirlar": [
      {
       "ar": "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ",
       "tr": "İzâ câe nasrullâhi velfeth.",
       "meal": "Allah'ın yardımı ve fetih geldiği,",
       "ses": "110001"
      },
      {
       "ar": "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا",
       "tr": "Ve raeytennâse yedhulûne fî dînillâhi efvâcâ.",
       "meal": "Ve insanların bölük bölük Allah'ın dinine girdiğini gördüğün zaman,",
       "ses": "110002"
      },
      {
       "ar": "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا",
       "tr": "Fesebbih bihamdi rabbike vestağfirh, innehû kâne tevvâbâ.",
       "meal": "Rabbini hamd ile tesbih et ve O'ndan bağışlanma dile. Şüphesiz O, tövbeleri çok kabul edendir.",
       "ses": "110003"
      }
     ],
     "tefsir": "Mekke'nin fethini ve insanların bölük bölük İslâm'a girişini müjdeler; bütün olarak inen son suredir. Zafer anında istenen şey gurur değil; tesbih, hamd ve istiğfardır. İbn Abbas bu sureden, Peygamberimizin vefatının yaklaştığını anlamıştır.",
     "akilda": "Başarı gelince övünme; hamdet ve bağışlanma dile.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Tefsîr (Nasr) 3-4; Müslim, Tefsîr 21."
    },
    {
     "id": "tebbet",
     "tur": "sure",
     "no": 111,
     "ad": "Tebbet Suresi",
     "kisaAd": "Tebbet",
     "arAd": "المسد",
     "anlam": "Kurusun",
     "konu": "Mal ve soy kurtarmaz",
     "yer": "Mekke",
     "ayetSayisi": 5,
     "satirlar": [
      {
       "ar": "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ",
       "tr": "Tebbet yedâ ebî lehebin ve tebb.",
       "meal": "Ebû Leheb'in elleri kurusun; kurudu da!",
       "ses": "111001"
      },
      {
       "ar": "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ",
       "tr": "Mâ ağnâ 'anhü mâlühû ve mâ keseb.",
       "meal": "Ne malı ne de kazandıkları ona fayda verdi.",
       "ses": "111002"
      },
      {
       "ar": "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ",
       "tr": "Seyaslâ nâran zâte leheb.",
       "meal": "O, alevli bir ateşe girecektir.",
       "ses": "111003"
      },
      {
       "ar": "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ",
       "tr": "Vemraetüh, hammâletelhatab.",
       "meal": "Karısı da; o odun taşıyıcı,",
       "ses": "111004"
      },
      {
       "ar": "فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ",
       "tr": "Fî cîdihâ hablün min mesed.",
       "meal": "Boynunda bükülmüş bir ip olduğu hâlde.",
       "ses": "111005"
      }
     ],
     "tefsir": "Peygamberimiz Safâ tepesinde akrabalarını İslâm'a çağırınca amcası Ebû Leheb ona hakaret etti; sure bunun üzerine indi. Ne malı ne de soyu Ebû Leheb'i kurtardı; Peygamberimize eziyet etmekte ona ortak olan karısı da aynı sona uğradı. Sure, hakka düşmanlıkta malın ve akrabalığın fayda vermediğini öğretir. Mesed suresi olarak da anılır.",
     "akilda": "Mal da soy da kurtarmaz; kurtaran imandır.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Tefsîr (Tebbet) 1."
    },
    {
     "id": "ihlas",
     "tur": "sure",
     "no": 112,
     "ad": "İhlâs Suresi",
     "kisaAd": "İhlâs",
     "arAd": "الإخلاص",
     "anlam": "Samimiyet",
     "konu": "Dört ayette tevhid",
     "yer": "Mekke",
     "ayetSayisi": 4,
     "satirlar": [
      {
       "ar": "قُلْ هُوَ اللَّهُ أَحَدٌ",
       "tr": "Kul hüvallâhü ehad.",
       "meal": "De ki: O Allah birdir.",
       "ses": "112001"
      },
      {
       "ar": "اللَّهُ الصَّمَدُ",
       "tr": "Allâhüssamed.",
       "meal": "Allah Samed'dir; her şey O'na muhtaçtır, O hiçbir şeye muhtaç değildir.",
       "ses": "112002"
      },
      {
       "ar": "لَمْ يَلِدْ وَلَمْ يُولَدْ",
       "tr": "Lem yelid ve lem yûled.",
       "meal": "O doğurmamıştır ve doğurulmamıştır.",
       "ses": "112003"
      },
      {
       "ar": "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
       "tr": "Ve lem yekün lehû küfüven ehad.",
       "meal": "Hiçbir şey O'na denk değildir.",
       "ses": "112004"
      }
     ],
     "tefsir": "Müşrikler Peygamberimizden Rabbini tanıtmasını isteyince indi. Dört kısa ayette tevhidi özetler: Allah birdir, hiçbir şeye muhtaç değildir, doğurmamış ve doğurulmamıştır, hiçbir şey O'na denk değildir. Peygamberimiz bu surenin Kur'an'ın üçte birine denk olduğunu bildirmiştir.",
     "akilda": "Allah bir, eşsiz ve benzersiz: dört ayette tevhid.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Fezâilü'l-Kur'ân 13."
    },
    {
     "id": "felak",
     "tur": "sure",
     "no": 113,
     "ad": "Felak Suresi",
     "kisaAd": "Felak",
     "arAd": "الفلق",
     "anlam": "Sabah Aydınlığı",
     "konu": "Dış kötülüklerden sığınma",
     "yer": "Mekke",
     "ayetSayisi": 5,
     "satirlar": [
      {
       "ar": "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
       "tr": "Kul e'ûzü birabbilfelak.",
       "meal": "De ki: Sabahın Rabbine sığınırım;",
       "ses": "113001"
      },
      {
       "ar": "مِنْ شَرِّ مَا خَلَقَ",
       "tr": "Min şerri mâ halak.",
       "meal": "Yarattığı şeylerin şerrinden,",
       "ses": "113002"
      },
      {
       "ar": "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
       "tr": "Ve min şerri ğâsikın izâ vekab.",
       "meal": "Karanlığı çöktüğü zaman gecenin şerrinden,",
       "ses": "113003"
      },
      {
       "ar": "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
       "tr": "Ve min şerrinneffâsâti fil'ukad.",
       "meal": "Düğümlere üfleyenlerin şerrinden,",
       "ses": "113004"
      },
      {
       "ar": "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
       "tr": "Ve min şerri hâsidin izâ hased.",
       "meal": "Ve haset ettiği zaman hasetçinin şerrinden.",
       "ses": "113005"
      }
     ],
     "tefsir": "Nâs suresiyle birlikte Muavvizeteyn, yani koruyucu iki sure diye anılır. Dışarıdan gelen kötülüklerden; yaratılmışların şerrinden, gecenin karanlığından, büyü yapanlardan ve hasetçiden sabahın Rabbine sığınmayı öğretir. Peygamberimiz her gece yatmadan önce İhlâs, Felak ve Nâs surelerini okurdu.",
     "akilda": "Karanlıktan korkma; sabahın Rabbine sığın.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm; Buhârî, Fezâilü'l-Kur'ân 14."
    },
    {
     "id": "nas",
     "tur": "sure",
     "no": 114,
     "ad": "Nâs Suresi",
     "kisaAd": "Nâs",
     "arAd": "الناس",
     "anlam": "İnsanlar",
     "konu": "Vesveseden sığınma",
     "yer": "Mekke",
     "ayetSayisi": 6,
     "satirlar": [
      {
       "ar": "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
       "tr": "Kul e'ûzü birabbinnâs.",
       "meal": "De ki: İnsanların Rabbine sığınırım;",
       "ses": "114001"
      },
      {
       "ar": "مَلِكِ النَّاسِ",
       "tr": "Melikinnâs.",
       "meal": "İnsanların hükümdarına,",
       "ses": "114002"
      },
      {
       "ar": "إِلَٰهِ النَّاسِ",
       "tr": "İlâhinnâs.",
       "meal": "İnsanların ilâhına;",
       "ses": "114003"
      },
      {
       "ar": "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
       "tr": "Min şerrilvesvâsilhannâs.",
       "meal": "O sinsi vesvesecinin şerrinden.",
       "ses": "114004"
      },
      {
       "ar": "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
       "tr": "Ellezî yüvesvisü fî sudûrinnâs.",
       "meal": "O ki insanların göğüslerine vesvese verir;",
       "ses": "114005"
      },
      {
       "ar": "مِنَ الْجِنَّةِ وَالنَّاسِ",
       "tr": "Minelcinneti vennâs.",
       "meal": "Cinlerden de olur, insanlardan da.",
       "ses": "114006"
      }
     ],
     "tefsir": "Kur'an'ın son suresidir. İnsanın içine fısıldayan ve Allah anılınca sinip geri çekilen vesveseciden; insanların Rabbine, hükümdarına ve ilâhına sığınmayı öğretir. Vesvese cinlerden de gelebilir, insanlardan da; çaresi Allah'ı anmak ve O'na sığınmaktır.",
     "akilda": "Vesvese fısıldar; Allah'ı anınca siner.",
     "kaynak": "Kur'an Yolu Tefsiri (Diyanet İşleri Başkanlığı); Elmalılı M. Hamdi Yazır, Hak Dini Kur'an Dili; İbn Kesîr, Tefsîrü'l-Kur'âni'l-Azîm."
    }
   ]
  },
  {
   "id": "asirlar",
   "ad": "Aşr-ı Şerifler",
   "aciklama": "Namazda zamm-ı sure olarak okunan ayetler",
   "ogeler": [
    {
     "id": "bakara-1-5",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "1-5",
     "ad": "Elif Lâm Mîm",
     "konu": "Kur'an'ın yol gösterişi ve müttakîlerin vasıfları",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Bakara suresinin ilk beş ayetidir.",
     "satirlar": [
      {
       "ar": "الم",
       "tr": "Elif lâm mîm.",
       "meal": "Elif, Lam, Mim.",
       "ses": "002001"
      },
      {
       "ar": "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ",
       "tr": "Zâlikel kitâbu lâ reybe fîh, huden lil muttekîn.",
       "meal": "Bu, doğruluğu şüphe götürmeyen ve Allah'a karşı gelmekten sakınanlara yol gösteren Kitap'dır.",
       "ses": "002002"
      },
      {
       "ar": "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
       "tr": "Ellezîne yu'minûne bil gaybi ve yukîmûnes salâte ve mimmâ razaknâhum yunfikûn.",
       "meal": "Onlar, gaybe inanırlar, namazı kılarlar, kendilerine verdiğimiz rızıktan yerli yerince sarfederler.",
       "ses": "002003"
      },
      {
       "ar": "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
       "tr": "Vellezîne yu'minûne bi mâ unzile ileyke ve mâ unzile min kablik ve bil âhireti hum yûkınûn.",
       "meal": "Onlar, sana indirilen Kitap'a da, senden önce indirilenlere de inanırlar; ahirete de yalnız onlar kesinlikle inanırlar.",
       "ses": "002004"
      },
      {
       "ar": "أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
       "tr": "Ulâike alâ huden min rabbihim ve ulâike humul muflihûn.",
       "meal": "İşte Rab'lerinin yolunda olanlar ve saadete erişenler bunlardır.",
       "ses": "002005"
      }
     ],
     "tefsir": "Bakara suresi harf-i mukattaa ile açılır. Ayetler Kur'an'ı, doğruluğu şüphe götürmeyen ve Allah'a karşı gelmekten sakınanlara yol gösteren kitap olarak tanıtır. Ardından bu kimselerin vasıflarını sayar: gayba inanırlar, namazı kılarlar, verilen rızıktan infak ederler, önceki kitaplara ve ahirete kesin olarak inanırlar.",
     "akilda": "Kur'an yol gösterir; ondan yararlanan, inanan ve namazını kılan kimsedir.",
     "kaynak": "Bakara Suresi 1-5. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Gençliğe Yönelik Yaz Kur'an Kursları Öğretim Programı 2024 (ezber konuları)."
    },
    {
     "id": "bakara-255-257",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "255-257",
     "ad": "Âyetü'l-Kürsî ve devamı",
     "konu": "Allah'ın sıfatları; dinde zorlama yoktur",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "Âyetü'l-Kürsî, yani 255. ayet, Zikirler bölümünde tek başına da vardır.",
     "satirlar": [
      {
       "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
       "tr": "Allâhu lâ ilâhe illâ huvel hayyul kayyûm, lâ te'huzuhu sinetun ve lâ nevm, lehu mâ fîs semâvâti ve mâ fil ard, menzellezî yeşfeu indehû illâ bi iznih ya'lemu mâ beyne eydîhim ve mâ halfehum, ve lâ yuhîtûne bi şey'in min ilmihî illâ bi mâ şâe, vesia kursiyyuhus semâvâti vel ard, ve lâ yeûduhu hıfzuhumâ ve huvel aliyyul azîm.",
       "meal": "Allah, O'ndan başka tanrı olmayan, kendisini uyuklama ve uyku tutmayan, diri, her an yaratıklarını gözetip durandır. Göklerde olan ve yerde olan ancak O'nundur. O'nun izni olmadan katında şefaat edecek kimdir? Onların işlediklerini ve işleyeceklerini bilir, dilediğinden başka ilminden hiçbir şeyi kavrayamazlar. Hükümranlığı gökleri ve yeri kaplamıştır, onların gözetilmesi O'na ağır gelmez. O yücedir, büyüktür.",
       "ses": "002255"
      },
      {
       "ar": "لَا إِكْرَاهَ فِي الدِّينِ ۖ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ۚ فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
       "tr": "Lâ ikrâhe fîd dîni kad tebeyyener ruşdu minel gayy, fe men yekfur bit tâgûti ve yu'min billâhi fe kadistemseke bil urvetil vuskâ, lenfisâme lehâ, vallâhu semîun alîm.",
       "meal": "Dinde zorlama yoktur; Artık hak ile batıl iyice ayrılmıştır. Tağutu (saptırıcıları) inkar edip Allah'a inanan kimse, kopmak bilmeyen sağlam bir kulpa sarılmıştır. Allah işitendir, bilendir.",
       "ses": "002256"
      },
      {
       "ar": "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
       "tr": "Allâhu velîyyullezîne âmenû, yuhricuhum minez zulumâti ilen nûr, vellezîne keferû evliyâuhumut tâgûtu yuhricûnehum minen nûri ilâz zulumât, ulâike ashâbun nâr, hum fîhâ hâlidûn.",
       "meal": "Allah inananların dostudur, onları karanlıklardan aydınlığa çıkarır. İnkar edenlerin ise dostları tağuttur. Onları aydınlıktan karanlıklara sürüklerler. İşte onlar cehennemliklerdir, onlar orada temelli kalacaklardır.",
       "ses": "002257"
      }
     ],
     "tefsir": "Âyetü'l-Kürsî, Allah'ın diri olduğunu, her şeyi ayakta tuttuğunu, ilminin ve hükümranlığının gökleri ve yeri kuşattığını anlatır. Peygamberimiz, Übey b. Kâ'b'ın bu ayeti Kur'an'ın en büyük ayeti olarak söylemesini onaylamıştır. Devamındaki ayetler dinde zorlama olmadığını ve Allah'ın, inananları karanlıklardan aydınlığa çıkaran dostları olduğunu bildirir.",
     "akilda": "O'nun ilmi ve hükmü her şeyi kuşatır; O'na inanan, kopmayan kulpa tutunmuştur.",
     "kaynak": "Bakara Suresi 255-257. ayetler (meal: Diyanet İşleri Başkanlığı). Müslim, Salâtü'l-müsâfirîn, 810; DİB Gençliğe Yönelik Yaz Kur'an Kursları Öğretim Programı 2024 (ezber konuları)."
    },
    {
     "id": "bakara-285-286",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "285-286",
     "ad": "Âmenerrasûlü",
     "konu": "İmanın esasları ve Bakara suresini kapatan dua",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Yatsı namazından sonra okunması yaygın bir gelenektir.",
     "satirlar": [
      {
       "ar": "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
       "tr": "Âmener resûlu bimâ unzile ileyhi min rabbihî vel mu'minûn, kullun âmene billâhi ve melâiketihî ve kutubihî ve rusulih, lâ nuferriku beyne ehadin min rusulih, ve kâlû semi'nâ ve ata'nâ gufrâneke rabbenâ ve ileykel masîr.",
       "meal": "Peygamber ve inananlar, ona Rabb'inden indirilene inandı. Hepsi Allah'a, meleklerine, kitaplarına, peygamberlerine inandı. \"Peygamberleri arasından hiçbirini ayırdetmeyiz, işittik, itaat ettik, Rabbimiz! Affını dileriz, dönüş Sanadır\" dediler.",
       "ses": "002285"
      },
      {
       "ar": "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
       "tr": "Lâ yukellifullâhu nefsen illâ vus'ahâ lehâ mâ kesebet ve aleyhâ mektesebet rabbenâ lâ tuâhıznâ in nesînâ ev ahta'nâ, rabbenâ ve lâ tahmil aleynâ ısran kemâ hameltehu alellezîne min kablinâ, rabbenâ ve lâ tuhammilnâ mâ lâ tâkate lenâ bih, va'fu annâ, vagfir lenâ, verhamnâ, ente mevlânâ fensurnâ alel kavmil kâfirîn.",
       "meal": "Allah kişiye ancak gücünün yeteceği kadar yükler; kazandığı iyilik lehine, ettiği kötülük de aleyhinedir. Rabbimiz! Eğer unutacak veya yanılacak olursak bizi sorumlu tutma. Rabbimiz bizden öncekilere yüklediğin gibi, bize de ağır yük yükleme. Rabbimiz! Bize gücümüzün yetmeyeceği şeyi taşıtma, bizi affet, bizi bağışla, bize acı. Sen Mevlamızsın, kafirlere karşı bize yardım et.",
       "ses": "002286"
      }
     ],
     "tefsir": "Bakara suresinin son iki ayetidir. Peygamberin ve müminlerin Allah'a, meleklerine, kitaplarına ve peygamberlerine iman ettiğini, işitip itaat ettiklerini bildirir. Allah'ın kimseye gücünün üstünde yük yüklemediğini haber verir ve af, bağışlanma ve yardım dileyen bir duayla biter. Peygamberimiz, bu iki ayeti geceleyin okuyana bunların yeteceğini bildirmiştir.",
     "akilda": "İman ettik, işittik, itaat ettik; gücümüzün yetmediğini Rabbimizden affetmesini dileriz.",
     "kaynak": "Bakara Suresi 285-286. ayetler (meal: Diyanet İşleri Başkanlığı). Buhârî, Fezâilü'l-Kur'ân, 5009; Müslim, Salâtü'l-müsâfirîn, 807; DİB Gençliğe Yönelik Yaz Kur'an Kursları Öğretim Programı 2024 (ezber konuları)."
    },
    {
     "id": "hasr-21-24",
     "tur": "ayet",
     "sure": "Haşr",
     "ayetler": "21-24",
     "ad": "Lev Enzelnâ / Hüvallâhüllezî",
     "konu": "Kur'an'ın azameti; Allah'ın güzel isimleri",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Sabah ve akşam namazlarından sonra okunması yaygın bir gelenektir.",
     "satirlar": [
      {
       "ar": "لَوْ أَنْزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ لَرَأَيْتَهُ خَاشِعًا مُتَصَدِّعًا مِنْ خَشْيَةِ اللَّهِ ۚ وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ",
       "tr": "Lev enzelnâ hâzel kur'âne alâ cebelin le reeytehu hâşian mutesaddian min haşyetillâh, ve tilkel emsâlu nadribuhâ lin nâsi leallehum yetefekkerûn.",
       "meal": "Eğer Biz Kuran'ı bir dağa indirmiş olsaydık, sen, onun, Allah korkusuyla başeğerek parça parça olduğunu görürdün. Bu misalleri, insanlar düşünsünler diye veriyoruz.",
       "ses": "059021"
      },
      {
       "ar": "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
       "tr": "Huvallâhullezî lâ ilâhe illâ huve, âlimul gaybi veş şehâdeh, huver rahmânur rahîm.",
       "meal": "O, görüleni de görülmeyeni de bilen, kendisinden başka tanrı olmayan Allah'tır. O, acıyıcı olandır, acıyandır.",
       "ses": "059022"
      },
      {
       "ar": "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ",
       "tr": "Huvallâhullezî lâ ilâhe illâ huve, elmelikul kuddûsus selâmul mû'minul muheyminul azîzul cebbârul mutekebbir, subhânallâhi ammâ yuşrikûn.",
       "meal": "O, kendisinden başka tanrı olmayan, hükümran, çok kutsal; esenlik veren, güvenlik veren, görüp gözeten, güçlü, buyruğunu herşeye geçiren, ulu olan, Allah'tır. Allah onların koştukları eşlerden (ortaklardan) münezzehtir.",
       "ses": "059023"
      },
      {
       "ar": "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ",
       "tr": "Huvallâhul hâlikul bâriûl musavviru lehul esmâul husnâ, yusebbihu lehu mâ fîs semâvâti vel ard ve huvel azîzul hakîm.",
       "meal": "O, vareden, güzel yaratan, yarattıklarına şekil veren, en güzel adlar kendisinin olan Allah'tır. Göklerde ve yerde olanlar O'nu tesbih ederler. O güçlüdür, Hakim'dir.",
       "ses": "059024"
      }
     ],
     "tefsir": "Haşr suresinin son dört ayetidir. Kur'an bir dağa indirilseydi, dağın Allah korkusuyla parça parça olacağını bir misalle anlatır. Ardından Allah'ı güzel isimleriyle tanıtır: görüleni ve görülmeyeni bilen, hükümran, kutsal, esenlik ve güven veren, yaratan ve şekil veren. Göklerde ve yerde olanların O'nu tesbih ettiğini bildirir.",
     "akilda": "Kur'an'ın ağırlığını dağ taşıyamazdı; en güzel isimler Allah'ındır.",
     "kaynak": "Haşr Suresi 21-24. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Gençliğe Yönelik Yaz Kur'an Kursları Öğretim Programı 2024 (ezber konuları)."
    },
    {
     "id": "fetih-27-29",
     "tur": "ayet",
     "sure": "Fetih",
     "ayetler": "27-29",
     "ad": "Lekad Sadakallâhu",
     "konu": "Rüyanın doğrulanması; \"Muhammed Allah'ın elçisidir\"",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Öğle namazından sonra okunması yaygın bir gelenektir.",
     "satirlar": [
      {
       "ar": "لَقَدْ صَدَقَ اللَّهُ رَسُولَهُ الرُّؤْيَا بِالْحَقِّ ۖ لَتَدْخُلُنَّ الْمَسْجِدَ الْحَرَامَ إِنْ شَاءَ اللَّهُ آمِنِينَ مُحَلِّقِينَ رُءُوسَكُمْ وَمُقَصِّرِينَ لَا تَخَافُونَ ۖ فَعَلِمَ مَا لَمْ تَعْلَمُوا فَجَعَلَ مِنْ دُونِ ذَٰلِكَ فَتْحًا قَرِيبًا",
       "tr": "Lekad sadakallâhu resûlehur ru'yâ bil hakk, le tedhulunnel mescidel harâme inşâallâhu âminîne muhallikîne ruûsekum ve mukassırîne lâ tehâfûn, fe alime mâ lem ta'lemû fe ceale min dûni zâlike fethan karîbâ.",
       "meal": "And olsun ki Allah, Peygamberinin rüyasının gerçek olduğunu tasdik eder. Ey inananlar! Siz, Allah dilerse, güven içinde, başlarınızı tıraş etmiş veya saçlarınızı kısaltmış olarak, korkmadan Mescidi Haram'a gireceksiniz. Allah, sizin bilmediğinizi bilir. Size, bundan başka, yakın zamanda bir zafer verecektir.",
       "ses": "048027"
      },
      {
       "ar": "هُوَ الَّذِي أَرْسَلَ رَسُولَهُ بِالْهُدَىٰ وَدِينِ الْحَقِّ لِيُظْهِرَهُ عَلَى الدِّينِ كُلِّهِ ۚ وَكَفَىٰ بِاللَّهِ شَهِيدًا",
       "tr": "Huvellezî ersele resûlehu bil hudâ ve dînil hakkı li yuzhirehu aled dîni kullih, ve kefâ billâhi şehîdâ.",
       "meal": "Bütün dinlerden üstün kılmak üzere, Peygamberini, doğruluk rehberi Kuran ve hak din ile gönderen O'dur. Şahit olarak Allah yeter.",
       "ses": "048028"
      },
      {
       "ar": "مُحَمَّدٌ رَسُولُ اللَّهِ ۚ وَالَّذِينَ مَعَهُ أَشِدَّاءُ عَلَى الْكُفَّارِ رُحَمَاءُ بَيْنَهُمْ ۖ تَرَاهُمْ رُكَّعًا سُجَّدًا يَبْتَغُونَ فَضْلًا مِنَ اللَّهِ وَرِضْوَانًا ۖ سِيمَاهُمْ فِي وُجُوهِهِمْ مِنْ أَثَرِ السُّجُودِ ۚ ذَٰلِكَ مَثَلُهُمْ فِي التَّوْرَاةِ ۚ وَمَثَلُهُمْ فِي الْإِنْجِيلِ كَزَرْعٍ أَخْرَجَ شَطْأَهُ فَآزَرَهُ فَاسْتَغْلَظَ فَاسْتَوَىٰ عَلَىٰ سُوقِهِ يُعْجِبُ الزُّرَّاعَ لِيَغِيظَ بِهِمُ الْكُفَّارَ ۗ وَعَدَ اللَّهُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ مِنْهُمْ مَغْفِرَةً وَأَجْرًا عَظِيمًا",
       "tr": "Muhammedun resûlullâh, vellezîne meahû eşiddâu alel kuffâri ruhamâu beynehum terâhum rukkean succeden yebtegûne fadlen minallâhi ve rıdvânen sîmâhum fî vucûhihim min eseris sucûd, zâlike meseluhum fît tevrâh, ve meseluhum fîl incîl, ke zer'in ahrece şat'ehu fe âzerehu festagleza festevâ alâ sûkıhî yu'cibuz zurrâa, li yagîza bihimul kuffâr, vaadallâhullezîne âmenû ve amilûs sâlihâti minhum magfireten ve ecren azîmâ.",
       "meal": "Muhammed Allah'ın elçisidir. Onun beraberinde bulunanlar, inkarcılara karşı sert, birbirlerine merhametlidirler. Onları rükua varırken, secde ederken, Allah'tan lütuf ve hoşnudluk dilerken görürsün. Onlar, yüzlerindeki secde izi ile tanınırlar. İşte bu, onların Tevrat'ta anlatılan vasıflarıdır. İncil'de de şöyle vasıflandırılmışlardı: Filizini çıkarmış, onu kuvvetlendirmiş, kalınlaşmış, gövdesi üzerine dikilmiş, ekincilerin hoşuna giden ekin gibidirler. Allah böylece bunları çoğaltıp kuvvetlendirmekle inkarcıları öfkelendirir. Allah, inanıp yararlı işler işleyenlere, bağışlama ve büyük ecir vadetmiştir.",
       "ses": "048029"
      }
     ],
     "tefsir": "Fetih suresinin son üç ayetidir. Allah'ın, Peygamberinin Mescid-i Haram'a güven içinde girileceğine dair rüyasını doğruladığını bildirir. Peygamberini doğru yol rehberi ve hak din ile gönderenin Allah olduğunu söyler. Son ayet, Peygamberimizle beraber olanların birbirine merhametini, rükû ve secdelerini ve yüzlerindeki secde izini anlatır.",
     "akilda": "Muhammed Allah'ın elçisidir; onunla beraber olanlar birbirine merhametlidir.",
     "kaynak": "Fetih Suresi 27-29. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Hz. Muhammed."
    },
    {
     "id": "tevbe-128-129",
     "tur": "ayet",
     "sure": "Tevbe",
     "ayetler": "128-129",
     "ad": "Lekad Câeküm",
     "konu": "Peygamberimizin ümmetine düşkünlüğü; \"Hasbiyallâh\"",
     "nezaman": "Namazda zamm-ı sure olarak okunur. İki uzun ayettir.",
     "satirlar": [
      {
       "ar": "لَقَدْ جَاءَكُمْ رَسُولٌ مِنْ أَنْفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُمْ بِالْمُؤْمِنِينَ رَءُوفٌ رَحِيمٌ",
       "tr": "Lekad câekum resûlun min enfusikum azîzun aleyhi mâ anittum harîsun aleykum bil mu'minîne raûfun rahîm.",
       "meal": "Ey inananlar! And olsun ki, içinizden size, sıkıntıya uğramanız kendisine ağır gelen, size düşkün, inananlara şefkatli ve merhametli bir peygamber gelmiştir.",
       "ses": "009128"
      },
      {
       "ar": "فَإِنْ تَوَلَّوْا فَقُلْ حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
       "tr": "Fe in tevellev fe kul hasbîyallâh, lâ ilâhe illâ hûv, aleyhi tevekkeltu ve huve rabbul arşil azîm.",
       "meal": "Eğer yüz çevirirlerse de ki: Allah bana yeter; O'ndan başka tanrı yoktur, yalnız O'na güveniyorum; O büyük arşın Rabbidir.",
       "ses": "009129"
      }
     ],
     "tefsir": "Tevbe suresinin son iki ayetidir. İnananlara, sıkıntıya uğramaları kendisine ağır gelen, onlara düşkün, şefkatli ve merhametli bir peygamber geldiğini bildirir. Son ayet, yüz çevirenlere karşı Allah'ın yeteceğini ve yalnız O'na güvenmeyi öğretir.",
     "akilda": "Peygamberimiz ümmetine düşkündür; mümin, Allah bana yeter der.",
     "kaynak": "Tevbe Suresi 128-129. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Hz. Peygambere İtaat."
    },
    {
     "id": "aliimran-26-27",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "26-27",
     "ad": "Kulillâhümme Mâlike'l-Mülk",
     "konu": "Mülkün ve izzetin sahibi Allah’tır",
     "nezaman": "Namazda zamm-ı sure olarak okunur. İki uzun ayettir.",
     "satirlar": [
      {
       "ar": "قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
       "tr": "Kulillâhumme mâlikel mulki tû'til mulke men teşâu ve tenziul mulke mimmen teşâ', ve tuizzu men teşâu ve tuzillu men teşâ', bi yedikel hayr, inneke alâ kulli şey'in kadîr.",
       "meal": "De ki: Mülkün sahibi olan Allah'ım! Mülkü dilediğine verirsin; dilediğinden çekip alırsın; dilediğini aziz kılar, dilediğini alçaltırsın; iyilik elindedir. Doğrusu Sen, her şeye Kadir'sin.",
       "ses": "003026"
      },
      {
       "ar": "تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ",
       "tr": "Tûlicul leyle fîn nehâri ve tûlicun nehâra fîl leyl, ve tuhricul hayya minel meyyiti ve tuhricul meyyite minel hayy, ve terzuku men teşâu bi gayri hısâb.",
       "meal": "Geceyi gündüze, gündüzü geceye geçirirsin; ölüden diri, diriden ölü çıkarırsın; dilediğini hesapsız rızıklandırırsın.",
       "ses": "003027"
      }
     ],
     "tefsir": "Mülkün sahibinin Allah olduğunu; mülkü dilediğine verip dilediğinden aldığını, dilediğini aziz kılıp dilediğini alçalttığını bildirir. Hayrın O'nun elinde olduğunu söyler. Geceyi gündüze, gündüzü geceye katan, ölüden diri, diriden ölü çıkaran ve dilediğini hesapsız rızıklandıranın da O olduğunu anlatır.",
     "akilda": "Mülk de izzet de Allah'ındır; hayır O'nun elindedir.",
     "kaynak": "Âl-i İmrân Suresi 26-27. ayetler (meal: Diyanet İşleri Başkanlığı). Diyanet aşır listesinde yer almaz; Türkiye’de yaygın olarak ezberlenir."
    },
    {
     "id": "aliimran-18-19",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "18-19",
     "ad": "Şehidallâhu",
     "konu": "Tevhide şahitlik; Allah katında din İslâm'dır",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ",
       "tr": "Şehidallâhu ennehû lâ ilâhe illâ huve, vel melâiketu ve ulûl ilmi kâimen bil kıst, lâ ilâhe illâ huvel azîzul hakîm.",
       "meal": "Allah, melekler ve adaleti yerine getiren ilim sahibleri, O'ndan başka tanrı olmadığına şahidlik etmişlerdir. O'ndan başka tanrı yoktur, O güçlüdür, Hakim'dir.",
       "ses": "003018"
      },
      {
       "ar": "إِنَّ الدِّينَ عِنْدَ اللَّهِ الْإِسْلَامُ ۗ وَمَا اخْتَلَفَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَهُمُ الْعِلْمُ بَغْيًا بَيْنَهُمْ ۗ وَمَنْ يَكْفُرْ بِآيَاتِ اللَّهِ فَإِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
       "tr": "İnned dîne indâllâhil islâm, ve mahtelefellezîne ûtûl kitâbe illâ min ba'di mâ câehumulılmu bagyen beynehum, ve men yekfur bi âyâtillâhi fe innallâhe serîul hısâb.",
       "meal": "Allah katında din, şüphesiz İslam'dır. Ancak, Kitap verilenler, kendilerine ilim geldikten sonra, aralarındaki ihtiras yüzünden ayrılığa düştüler. Allah'ın ayetlerini kim inkar ederse bilsin ki, Allah hesabı çabuk görür.",
       "ses": "003019"
      }
     ],
     "tefsir": "Allah'ın, meleklerin ve adaleti gözeten ilim sahiplerinin, O'ndan başka ilâh olmadığına şahitlik ettiğini bildirir. Allah katında dinin İslâm olduğunu söyler. Kitap verilenlerin, kendilerine ilim geldikten sonra aralarındaki ihtiras yüzünden ayrılığa düştüklerini haber verir.",
     "akilda": "Tevhide Allah, melekler ve ilim sahipleri şahittir.",
     "kaynak": "Âl-i İmrân Suresi 18-19. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Hak Din İslam (16-20. ayetler içinde)."
    },
    {
     "id": "aliimran-190-194",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "190-194",
     "ad": "İnne fî Halkıs-Semâvâti",
     "konu": "Kâinat üzerine tefekkür ve akıl sahiplerinin duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Gece namazında da okunur.",
     "satirlar": [
      {
       "ar": "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ",
       "tr": "İnne fî halkıs semâvâti vel ardı vahtilâfil leyli ven nehâri le âyâtin li ulîl elbâb.",
       "meal": "Göklerin ve yerin yaratılışında, gece ile gündüzün birbiri ardınca gelmesinde akıl sahiblerine şüphesiz deliller vardır.",
       "ses": "003190"
      },
      {
       "ar": "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ",
       "tr": "Ellezîne yezkurûnallâhe kıyâmen ve kuûden ve alâ cunûbihim ve yetefekkerûne fî halkıs semâvâti vel ard, rabbenâ mâ halakte hâzâ bâtılen subhâneke fekınâ azâben nâr.",
       "meal": "Onlar ayakta iken, otururken, yan yatarken Allah'ı anarlar; göklerin ve yerin yaratılışını düşünürler: Rabbimiz! Sen bunu boşuna yaratmadın, Sen münezzehsin. Bizi ateşin azabından koru.",
       "ses": "003191"
      },
      {
       "ar": "رَبَّنَا إِنَّكَ مَنْ تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ ۖ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ",
       "tr": "Rabbenâ inneke men tudhılin nâre fe kad ahzeyteh, ve mâ liz zâlimîne min ensâr.",
       "meal": "Rabbimiz! Sen ateşe kimi sokarsan, onu şüphesiz rezil etmiş olursun, zulmedenlerin hiç yardımcıları yoktur.",
       "ses": "003192"
      },
      {
       "ar": "رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
       "tr": "Rabbenâ innenâ semi'nâ munâdiyen yunâdî lil îmâni en âminû bi rabbikum fe âmennâ, rabbenâ fagfir lenâ zunûbenâ ve keffir annâ seyyiâtinâ ve teveffenâ meal ebrâr.",
       "meal": "Rabbimiz! Doğrusu biz Rabbinize inanın diye inanmaya çağıran bir çağırıcıyı işittik de iman ettik. Rabbimiz! Günahlarımızı bize bağışla, kötülüklerimizi ört, canımızi iyilerle beraber al.",
       "ses": "003193"
      },
      {
       "ar": "رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
       "tr": "Rabbenâ ve âtinâ mâ vaadtenâ alâ rusulike ve lâ tuhzinâ yevmel kıyâmeh, inneke lâ tuhliful mîâd.",
       "meal": "Rabbimiz! Peygamberlerinle vadettiklerini bize ver, kıyamet günü bizi rezil etme. Sen şüphesiz sözünden caymazsın.",
       "ses": "003194"
      }
     ],
     "tefsir": "Göklerin ve yerin yaratılışında, gece ile gündüzün art arda gelişinde akıl sahipleri için deliller olduğunu bildirir. Akıl sahipleri ayakta, otururken ve yan yatarken Allah'ı anar, yaratılışı düşünür ve Rablerinin bunu boşuna yaratmadığını söyleyerek dua ederler. Peygamberimiz gece uyandığında Âl-i İmrân suresinin son on ayetini okurdu; bu ayetler onların başıdır.",
     "akilda": "Kâinatı düşünen, Rabbinin onu boşuna yaratmadığını anlar.",
     "kaynak": "Âl-i İmrân Suresi 190-194. ayetler (meal: Diyanet İşleri Başkanlığı). Buhârî, Vudû, 183; DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler)."
    },
    {
     "id": "fussilet-30-32",
     "tur": "ayet",
     "sure": "Fussılet",
     "ayetler": "30-32",
     "ad": "İnnellezîne Kâlû Rabbünallâh",
     "konu": "İstikamet; meleklerin müminlere müjdesi",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنْتُمْ تُوعَدُونَ",
       "tr": "İnnellezîne kâlû rabbunâllâhu summestekâmû tetenezzelu aleyhimul melâiketu ellâ tehâfû ve lâ tahzenû ve ebşirû bil cennetilletî kuntum tûadûn.",
       "meal": "Rabbimiz Allah'tır deyip sonra da doğrulukta devam edenler, onları, melekler, ölümleri anında: Korkmayınız, üzülmeyiniz, size söz verilen cennetle sevinin, biz dünya hayatında da, ahirette de size dostuz. Burada, canlarınızın çektiği, umduğunuz şeyler, bağışlayan ve acıyan Allah katından bir ziyafet olarak size sunulur diyerek inerler.",
       "ses": "041030",
       "grup": "30-32"
      },
      {
       "ar": "نَحْنُ أَوْلِيَاؤُكُمْ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ ۖ وَلَكُمْ فِيهَا مَا تَشْتَهِي أَنْفُسُكُمْ وَلَكُمْ فِيهَا مَا تَدَّعُونَ",
       "tr": "Nahnu evliyâukum fîl hayâtid dunyâ ve fîl âhireh, ve lekum fîhâ mâ teştehî enfusukum ve lekum fîhâ mâ teddeûn.",
       "meal": "",
       "ses": "041031"
      },
      {
       "ar": "نُزُلًا مِنْ غَفُورٍ رَحِيمٍ",
       "tr": "Nuzulen min gafûrin rahîm.",
       "meal": "",
       "ses": "041032"
      }
     ],
     "tefsir": "Rabbimiz Allah'tır deyip sonra doğrulukta devam edenlere meleklerin indiğini bildirir. Melekler onlara korkmamalarını ve üzülmemelerini söyler, vaat edilen cenneti müjdeler. Dünyada da ahirette de onların dostu olduklarını haber verirler.",
     "akilda": "Rabbimiz Allah deyip dosdoğru yürüyene melekler dost olur.",
     "kaynak": "Fussılet Suresi 30-32. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Kur'an ve İstikamet (26-32. ayetler)."
    },
    {
     "id": "fussilet-33-36",
     "tur": "ayet",
     "sure": "Fussılet",
     "ayetler": "33-36",
     "ad": "Ve Men Ahsenü Kavlen",
     "konu": "Allah'a davet; kötülüğe iyilikle karşılık",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "Bu aralığın hemen ardından, 37. ve 38. ayetlerde secde ayeti gelir; aralık 36. ayette bittiği için secde gerekmez.",
     "satirlar": [
      {
       "ar": "وَمَنْ أَحْسَنُ قَوْلًا مِمَّنْ دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا وَقَالَ إِنَّنِي مِنَ الْمُسْلِمِينَ",
       "tr": "Ve men ahsenu kavlen mimmen deâ ilâllâhi ve amile sâlihan ve kâle innenî minel muslimîn.",
       "meal": "Doğrusu ben, kendini Allah'a verenlerdenim diyen, yararlı iş işleyen ve Allah'a çağıran kimseden daha güzel sözlü kim vardır.",
       "ses": "041033"
      },
      {
       "ar": "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ",
       "tr": "Ve lâ testevîl hasenetu ve les seyyieh, idfa' billetî hiye ahsenu fe izellezî beyneke ve beynehu adâvetun ke ennehu veliyyun hamîm.",
       "meal": "İyilik ve fenalık bir değildir. Ey inanan kişi: Sen, fenalığı en güzel şekilde sav; o zaman, seninle arasında düşmanlık bulunan kişinin yakın bir dost gibi olduğunu görürsün.",
       "ses": "041034"
      },
      {
       "ar": "وَمَا يُلَقَّاهَا إِلَّا الَّذِينَ صَبَرُوا وَمَا يُلَقَّاهَا إِلَّا ذُو حَظٍّ عَظِيمٍ",
       "tr": "Ve mâ yulakkâhâ illellezîne saberû, ve mâ yulakkâhâ illâ zû hazzın azîm.",
       "meal": "Bu, ancak sabredenlere vergidir; bu ancak o büyük hazzı tadanlara vergidir.",
       "ses": "041035"
      },
      {
       "ar": "وَإِمَّا يَنْزَغَنَّكَ مِنَ الشَّيْطَانِ نَزْغٌ فَاسْتَعِذْ بِاللَّهِ ۖ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ",
       "tr": "Ve immâ yenzeganneke mineş şeytâni nezgun festeız billâh, innehu huves semîul alîm.",
       "meal": "Şeytan seni dürtecek olursa Allah'a sığın; doğrusu O, işitendir, bilendir.",
       "ses": "041036"
      }
     ],
     "tefsir": "Allah'a çağıran, yararlı iş işleyen ve kendini Allah'a verdiğini söyleyenden daha güzel sözlü kimse olmadığını bildirir. İyilikle kötülüğün bir olmadığını; kötülüğü en güzel şekilde savmanın, düşmanı yakın bir dosta çevirebileceğini öğretir. Şeytan dürttüğünde Allah'a sığınmayı emreder.",
     "akilda": "Kötülüğü en güzel şekilde sav; düşman dost olur.",
     "kaynak": "Fussılet Suresi 33-36. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Allah'a Davet."
    },
    {
     "id": "furkan-63-77",
     "tur": "ayet",
     "sure": "Furkān",
     "ayetler": "63-77",
     "ad": "İbâdurrahmân",
     "konu": "Rahmân'ın kullarının vasıfları ve aile duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Uzun olduğundan iki rekâta bölünerek de okunabilir.",
     "satirlar": [
      {
       "ar": "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا",
       "tr": "Ve ibâdur rahmânillezîne yemşûne alel ardı hevnen ve izâ hâtabehumul câhilûne kâlû selâmâ.",
       "meal": "Rahman'ın kulları yeryüzünde mütevazı yürürler. Bilgisizler kendilerine takıldıkları zaman onlara güzel ve yumuşak söz söylerler.",
       "ses": "025063"
      },
      {
       "ar": "وَالَّذِينَ يَبِيتُونَ لِرَبِّهِمْ سُجَّدًا وَقِيَامًا",
       "tr": "Vellezîne yebîtûne li rabbihim succeden ve kıyâmâ.",
       "meal": "Onlar, gecelerini Rableri için kıyama durarak ve secdeye vararak geçirirler.",
       "ses": "025064"
      },
      {
       "ar": "وَالَّذِينَ يَقُولُونَ رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا",
       "tr": "Vellezîne yekûlûne rabbenasrif annâ azâbe cehenneme inne azâbehâ kâne garâmâ.",
       "meal": "Onlar, \"Rabbimiz! Bizden cehennem azabını uzaklaştır; doğrusu onun azabı sürekli ve acıdır. Orası şüphesiz kötü bir yer ve kötü bir duraktır\" derler.",
       "ses": "025065",
       "grup": "65-66"
      },
      {
       "ar": "إِنَّهَا سَاءَتْ مُسْتَقَرًّا وَمُقَامًا",
       "tr": "İnnehâ sâet mustekarren ve mukâmâ.",
       "meal": "",
       "ses": "025066"
      },
      {
       "ar": "وَالَّذِينَ إِذَا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا",
       "tr": "Vellezîne izâ enfekû lem yusrifû ve lem yakturû ve kâne beyne zâlike kavâmâ.",
       "meal": "Onlar, sarfettikleri zaman ne israf ederler ne de cimrilik, ikisi arasında orta bir yol tutarlar.",
       "ses": "025067"
      },
      {
       "ar": "وَالَّذِينَ لَا يَدْعُونَ مَعَ اللَّهِ إِلَٰهًا آخَرَ وَلَا يَقْتُلُونَ النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ وَلَا يَزْنُونَ ۚ وَمَنْ يَفْعَلْ ذَٰلِكَ يَلْقَ أَثَامًا",
       "tr": "Vellezîne lâ yed'ûne meallâhi ilâhen âhara ve lâ yaktulûnen nefselletî harremallâhu illâ bil hakkı ve lâ yeznûn, ve men yef'al zâlike yelka esâmâ.",
       "meal": "Onlar, Allah'ın yanında başka tanrı tutup ona yalvarmazlar. Allah'ın haram kıldığı cana haksız yere kıymazlar. Zina etmezler. Bunları yapan günaha girmiş olur.",
       "ses": "025068"
      },
      {
       "ar": "يُضَاعَفْ لَهُ الْعَذَابُ يَوْمَ الْقِيَامَةِ وَيَخْلُدْ فِيهِ مُهَانًا",
       "tr": "Yudâaf lehul azâbu yevmel kıyâmeti ve yahlud fîhî muhânâ.",
       "meal": "Kıyamet günü azabı kat kat olur, orada, alçaltılarak temelli kalır.",
       "ses": "025069"
      },
      {
       "ar": "إِلَّا مَنْ تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَٰئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ ۗ وَكَانَ اللَّهُ غَفُورًا رَحِيمًا",
       "tr": "İllâ men tâbe ve âmene ve amile amelen sâlihan fe ulâike yubeddilullâhu seyyiâtihim hasenât, ve kânallâhu gafûren rahîmâ.",
       "meal": "Ancak tevbe eden, inanıp yararlı iş işleyenlerin, işte Allah onların kötülüklerini iyiliklere çevirir. Allah bağışlar ve merhamet eder.",
       "ses": "025070"
      },
      {
       "ar": "وَمَنْ تَابَ وَعَمِلَ صَالِحًا فَإِنَّهُ يَتُوبُ إِلَى اللَّهِ مَتَابًا",
       "tr": "Ve men tâbe ve amile sâlihan fe innehu yetûbu ilallâhi metâbâ.",
       "meal": "Kim tevbe edip yararlı iş işlerse, şüphesiz o, Allah'a gereği gibi yönelmiş olur.",
       "ses": "025071"
      },
      {
       "ar": "وَالَّذِينَ لَا يَشْهَدُونَ الزُّورَ وَإِذَا مَرُّوا بِاللَّغْوِ مَرُّوا كِرَامًا",
       "tr": "Vellezîne lâ yeşhedûnez zûra ve izâ merrû bil lagvi merrû kirâmâ.",
       "meal": "Onlar yalan yere şehadet etmezler; faydasız birşeye rastladıkları zaman yüz çevirip vakarla geçerler.",
       "ses": "025072"
      },
      {
       "ar": "وَالَّذِينَ إِذَا ذُكِّرُوا بِآيَاتِ رَبِّهِمْ لَمْ يَخِرُّوا عَلَيْهَا صُمًّا وَعُمْيَانًا",
       "tr": "Vellezîne izâ zukkirû bi âyâti rabbihim lem yahırrû aleyhâ summen ve umyânen.",
       "meal": "Kendilerine Rablerinin ayetleri hatırlatıldığı zaman, onlara karşı kör ve sağır davranmazlar.",
       "ses": "025073"
      },
      {
       "ar": "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
       "tr": "Vellezîne yekûlûne rabbenâ heb lenâ min ezvâcinâ ve zurriyyâtinâ kurrete a'yunin vec'alnâ lil muttekîne imâmâ.",
       "meal": "Onlar: \"Rabbimiz! Bize eşlerimizden ve çocuklarımızdan gözümüzün aydınlığı olacak insanlar ihsan et ve bizi, Allah'a karşı gelmekten sakınanlara önder yap\" derler.",
       "ses": "025074"
      },
      {
       "ar": "أُولَٰئِكَ يُجْزَوْنَ الْغُرْفَةَ بِمَا صَبَرُوا وَيُلَقَّوْنَ فِيهَا تَحِيَّةً وَسَلَامًا",
       "tr": "Ulâike yuczevnel gurfete bi mâ saberû ve yulekkavne fîhâ tahiyyeten ve selâmâ.",
       "meal": "İşte onlar, sabrettiklerinden ötürü cennetin en yüksek dereceleriyle mükafatlandırılırlar. Orada esenlik ve dirlik dilekleriyle karşılanırlar.",
       "ses": "025075"
      },
      {
       "ar": "خَالِدِينَ فِيهَا ۚ حَسُنَتْ مُسْتَقَرًّا وَمُقَامًا",
       "tr": "Hâlidîne fîhâ, hasunet mustekarren ve mukâmâ.",
       "meal": "Orada temellidirler. Orası ne güzel bir yer ve ne güzel duraktır.",
       "ses": "025076"
      },
      {
       "ar": "قُلْ مَا يَعْبَأُ بِكُمْ رَبِّي لَوْلَا دُعَاؤُكُمْ ۖ فَقَدْ كَذَّبْتُمْ فَسَوْفَ يَكُونُ لِزَامًا",
       "tr": "Kul mâ ya'beu bikum rabbî lev lâ duâukum, fe kad kezzebtum fe sevfe yekûnu lizâmâ.",
       "meal": "De ki: \"İbadetiniz (duanız) olmasa Rabbim size ne diye değer versin?\" Ey inkarcılar! Yalanladığınız için, azap yakanızı bırakmayacaktır.",
       "ses": "025077"
      }
     ],
     "tefsir": "Rahmân'ın kullarının vasıflarını sayar: yeryüzünde tevazu ile yürür, bilgisizlere yumuşak söz söyler, geceyi kıyam ve secdeyle geçirir, harcamada orta yolu tutarlar. Allah'a ortak koşmaktan, haksız yere cana kıymaktan ve zinadan uzak dururlar; tevbe edenin kötülüklerini Allah iyiliklere çevirir. Eşlerinden ve çocuklarından göz aydınlığı isteyen dua da bu ayetlerdedir.",
     "akilda": "Rahmân'ın kulu tevazu ile yürür, dengeli harcar, ailesi için dua eder.",
     "kaynak": "Furkān Suresi 63-77. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Aile ve Dua (71-77. ayetler)."
    },
    {
     "id": "bakara-152-157",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "152-157",
     "ad": "Fezkürûnî / İnnâ Lillâh",
     "konu": "Zikir, sabır ve musibette teslimiyet",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
       "tr": "Fezkurûnî ezkurkum veşkurû lî ve lâ tekfurûn.",
       "meal": "Artık Beni anın, Ben de sizi anayım; Bana şükredin, nankörlük etmeyin.",
       "ses": "002152"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
       "tr": "Yâ eyyuhellezîne âmenustainû bis sabri ves salâh, innallâhe meas sâbirîn.",
       "meal": "Ey İnananlar! Sabır ve namazla yardım dileyin. Allah, muhakkak ki sabredenlerle beraberdir.",
       "ses": "002153"
      },
      {
       "ar": "وَلَا تَقُولُوا لِمَنْ يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِنْ لَا تَشْعُرُونَ",
       "tr": "Ve lâ tekûlû li men yuktelu fî sebîlillâhi emvât, bel ehyâun ve lâkin lâ teş'urûn.",
       "meal": "Allah yolunda öldürülenlere \"Ölüler\" demeyin, zira onlar diridirler, fakat siz farkında değilsiniz.",
       "ses": "002154"
      },
      {
       "ar": "وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ",
       "tr": "Ve le nebluvennekum bi şey'in minel havfi vel cûi ve naksın minel emvâli vel enfusi ves semerât, ve beşşiris sâbirîn.",
       "meal": "Muhakkak sizi biraz korku, biraz açlık ve mallardan, canlardan, ürünlerden biraz eksiltmekle deneriz, sabredenleri müjdele.",
       "ses": "002155"
      },
      {
       "ar": "الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
       "tr": "Ellezîne izâ esâbethum musîbetun, kâlû innâ lillâhi ve innâ ileyhi râciûn.",
       "meal": "Onlara bir musibet geldiğinde: \"Biz Allah'ınız ve elbette O'na döneceğiz\" derler.",
       "ses": "002156"
      },
      {
       "ar": "أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ",
       "tr": "Ulâike aleyhim salâvâtun min rabbihim ve rahmeh, ve ulâike humul muhtedûn.",
       "meal": "Rablerinin mağfiret ve rahmeti onlaradır. O'nun yolunda olanlar da onlardır.",
       "ses": "002157"
      }
     ],
     "tefsir": "Beni anın, ben de sizi anayım buyruğuyla başlar; şükretmeyi ve sabır ile namazla yardım istemeyi öğretir. Allah yolunda öldürülenlerin diri olduğunu bildirir. Korku, açlık ve kayıplarla denenen ve musibet anında Allah'a ait olduklarını ve O'na döneceklerini söyleyen sabırlıları müjdeler.",
     "akilda": "Allah'ı anan anılır; musibette İnnâ lillâh diyen sabırlıdır.",
     "kaynak": "Bakara Suresi 152-157. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Şehitlik-Ölüm."
    },
    {
     "id": "kehf-1-10",
     "tur": "ayet",
     "sure": "Kehf",
     "ayetler": "1-10",
     "ad": "Kehf'in İlk On Ayeti",
     "konu": "Kur'an'ın uyarısı; Ashâb-ı Kehf'in duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَلْ لَهُ عِوَجًا ۜ",
       "tr": "El hamdulillâhillezî enzele alâ abdihil kitâbe ve lem yec'al lehu ıvecâ.",
       "meal": "Hamd Allah'a mahsustur ki, kendi katından şiddetli bir baskını haber vermek ve yararlı iş yapan müminlere, içinde temelli kalacakları güzel bir mükafatı müjdelemek ve: \"Allah çocuk edindi\" diyenleri uyarmak için kuluna eğri bir taraf bırakmadığı dosdoğru Kitap'ı indirmiştir.",
       "ses": "018001",
       "grup": "1-4"
      },
      {
       "ar": "قَيِّمًا لِيُنْذِرَ بَأْسًا شَدِيدًا مِنْ لَدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا",
       "tr": "Kayyimen li yunzire be'sen şedîden min ledunhu ve yubeşşirel mu'minînellezîne ya'melûnes sâlihâti enne lehum ecren hasenâ.",
       "meal": "",
       "ses": "018002"
      },
      {
       "ar": "مَاكِثِينَ فِيهِ أَبَدًا",
       "tr": "Mâkisîne fîhi ebedâ.",
       "meal": "",
       "ses": "018003"
      },
      {
       "ar": "وَيُنْذِرَ الَّذِينَ قَالُوا اتَّخَذَ اللَّهُ وَلَدًا",
       "tr": "Ve yunzirellezîne kâlûttehazellâhu veledâ.",
       "meal": "",
       "ses": "018004"
      },
      {
       "ar": "مَا لَهُمْ بِهِ مِنْ عِلْمٍ وَلَا لِآبَائِهِمْ ۚ كَبُرَتْ كَلِمَةً تَخْرُجُ مِنْ أَفْوَاهِهِمْ ۚ إِنْ يَقُولُونَ إِلَّا كَذِبًا",
       "tr": "Mâ lehum bihî min ilmin ve lâ li âbâihim, keburet kelimeten tahrucu min efvâhihim, in yekûlûne illâ kezibâ.",
       "meal": "Allah'ın çocuk edindiğine dair ne kendilerinin ve ne de babalarının bir bilgisi vardır. Ağızlarından çıkan söz ne büyük iftiradır. Onlar yalnız ve yalnız yalan söylerler.",
       "ses": "018005"
      },
      {
       "ar": "فَلَعَلَّكَ بَاخِعٌ نَفْسَكَ عَلَىٰ آثَارِهِمْ إِنْ لَمْ يُؤْمِنُوا بِهَٰذَا الْحَدِيثِ أَسَفًا",
       "tr": "Fe lealleke bâhiun nefseke alâ âsârihim in lem yu'minû bi hâzel hadîsi esefâ.",
       "meal": "Bu söze inanmayanların ardından üzülerek nerdeyse kendini mahvedeceksin.",
       "ses": "018006"
      },
      {
       "ar": "إِنَّا جَعَلْنَا مَا عَلَى الْأَرْضِ زِينَةً لَهَا لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًا",
       "tr": "İnnâ cealnâ mâ alel ardı zîneten lehâ li nebluvehum eyyuhum ahsenu amelâ.",
       "meal": "İnsanların hangisinin daha iyi iş işlediğini ortaya koyalım diye, yeryüzünde olan şeyleri, yeryüzünün süsü yaptık.",
       "ses": "018007"
      },
      {
       "ar": "وَإِنَّا لَجَاعِلُونَ مَا عَلَيْهَا صَعِيدًا جُرُزًا",
       "tr": "Ve innâ le câilûne mâ aleyhâ saîden curuzâ.",
       "meal": "Şüphesiz Biz, yeryüzünde olanları kupkuru bir toprak haline getirebiliriz.",
       "ses": "018008"
      },
      {
       "ar": "أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ كَانُوا مِنْ آيَاتِنَا عَجَبًا",
       "tr": "Em hasibte enne ashâbel kehfi ver rakîmi kânû min âyâtinâ acabâ.",
       "meal": "Yoksa sen Mağara ve Kitap ehlini şaşılacak ayetlerimizden mi zannettin.",
       "ses": "018009"
      },
      {
       "ar": "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
       "tr": "İz evel fityetu ilel kehfi fe kâlû rabbenâ âtinâ min ledunke rahmeten ve heyyi' lenâ min emrinâ reşedâ.",
       "meal": "Birkaç genç mağaraya sığınmış: \"Rabbimiz! Katından bize rahmet ver ve işimizde doğruyu göster, bizi başarılı kıl\" demişlerdi.",
       "ses": "018010"
      }
     ],
     "tefsir": "Allah'ın kuluna eğrilik bulunmayan, dosdoğru kitabı indirdiğini; onunla inanıp yararlı iş yapanları müjdelediğini ve Allah çocuk edindi diyenleri uyardığını bildirir. Yeryüzündeki süsün bir imtihan olduğunu anlatır ve mağaraya sığınan gençlerin rahmet ve doğruluk isteyen duasıyla biter. Peygamberimiz, Kehf suresinin başından on ayeti ezberleyenin Deccâl'den korunacağını bildirmiştir.",
     "akilda": "Dünya süsü bir imtihandır; mağaradaki gençler gibi Rabbinden rahmet ve doğruluk iste.",
     "kaynak": "Kehf Suresi 1-10. ayetler (meal: Diyanet İşleri Başkanlığı). Müslim, Salâtü'l-müsâfirîn, 809."
    },
    {
     "id": "bakara-136",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "136",
     "ad": "Kûlû Âmennâ Billâhi",
     "konu": "Bütün peygamberlere indirilene iman",
     "nezaman": "Sabah namazının sünnetinin birinci rekâtında okunur.",
     "satirlar": [
      {
       "ar": "قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا وَمَا أُنْزِلَ إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَمَا أُوتِيَ مُوسَىٰ وَعِيسَىٰ وَمَا أُوتِيَ النَّبِيُّونَ مِنْ رَبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْهُمْ وَنَحْنُ لَهُ مُسْلِمُونَ",
       "tr": "Kûlû âmennâ billâhi ve mâ unzile ileynâ ve mâ unzile ilâ ibrâhîme ve ismâîle ve ishâka ve ya'kûbe vel esbâtı ve mâ ûtiye mûsâ ve îsâ ve mâ ûtiyen nebiyyûne min rabbihim, lâ nuferriku beyne ehadin minhum ve nahnu lehu muslimûn.",
       "meal": "Allah'a, bize gönderilene, İbrahim'e, İsmail'e, İshak'a, Yakub'a ve torunlarına gönderilene, Musa ve İsa'ya verilene, Rableri tarafından peygamberlere verilene, onları birbirinden ayırt etmeyerek inandık, biz O'na teslim olanlarız deyin.",
       "ses": "002136"
      }
     ],
     "tefsir": "Müminlere, Allah'a ve İbrahim, İsmail, İshak, Yakub, Musa ve İsa ile bütün peygamberlere indirilene, aralarında ayrım yapmadan inandıklarını söylemelerini emreder. Peygamberimiz sabah namazının sünnetinin birinci rekâtında bu ayeti okurdu.",
     "akilda": "Peygamberler arasında ayrım yapmadan hepsine inanırız; biz Allah’a teslim olanlarız.",
     "kaynak": "Bakara Suresi 136. ayet (meal: Diyanet İşleri Başkanlığı). Müslim, Salâtü'l-müsâfirîn, 727."
    },
    {
     "id": "aliimran-64",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "64",
     "ad": "Kul Yâ Ehle'l-Kitâbi Teâlev",
     "konu": "Yalnız Allah’a kulluğa, ortak söze davet",
     "nezaman": "Sabah namazının sünnetinin ikinci rekâtında okunur.",
     "not": "Müslim'deki başka bir rivayette ikinci rekâtta Âl-i İmrân suresinin 52. ayeti okunur.",
     "satirlar": [
      {
       "ar": "قُلْ يَا أَهْلَ الْكِتَابِ تَعَالَوْا إِلَىٰ كَلِمَةٍ سَوَاءٍ بَيْنَنَا وَبَيْنَكُمْ أَلَّا نَعْبُدَ إِلَّا اللَّهَ وَلَا نُشْرِكَ بِهِ شَيْئًا وَلَا يَتَّخِذَ بَعْضُنَا بَعْضًا أَرْبَابًا مِنْ دُونِ اللَّهِ ۚ فَإِنْ تَوَلَّوْا فَقُولُوا اشْهَدُوا بِأَنَّا مُسْلِمُونَ",
       "tr": "Kul yâ ehlel kitâbi teâlev ilâ kelimetin sevâin beynenâ ve beynekum ellâ na'bude illâllâhe ve lâ nuşrike bihî şey'en ve lâ yettehize ba'dunâ ba'den erbâben min dûnillâh, fe in tevellev fe kûlûşhedû bi ennâ muslimûn.",
       "meal": "De ki: \"Ey Kitap ehli! Ancak Allah'a kulluk etmek, O'na bir şeyi eş koşmamak, Allah'ı bırakıp birbirimizi rab olarak benimsememek üzere, bizimle sizin aranızda müşterek bir söze gelin\". Eğer yüz çevirirlerse: \"Bizim müslüman olduğumuza şahid olun\" deyin.",
       "ses": "003064"
      }
     ],
     "tefsir": "Kitap ehlini, yalnız Allah'a kulluk etmek, O'na ortak koşmamak ve birbirini rab edinmemek üzere ortak bir söze çağırır. Yüz çevirirlerse müminlere, Müslüman olduklarına şahit olunmasını söylemelerini öğretir. Peygamberimiz sabah namazının sünnetinin ikinci rekâtında bu ayeti okurdu.",
     "akilda": "Ortak söz şudur: yalnız Allah’a kulluk.",
     "kaynak": "Âl-i İmrân Suresi 64. ayet (meal: Diyanet İşleri Başkanlığı). Müslim, Salâtü'l-müsâfirîn, 727."
    },
    {
     "id": "bakara-183-186",
     "tur": "ayet",
     "sure": "Bakara",
     "ayetler": "183-186",
     "ad": "Kütibe Aleykümüs-Sıyâm",
     "konu": "Oruç ve Ramazan; \"Kullarım beni sorarsa\"",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Ramazan ayında okunması yaygındır.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
       "tr": "Yâ eyyuhellezîne âmenû kutibe aleykumus sıyâmu kemâ kutibe alellezîne min kablikum leallekum tettekûn.",
       "meal": "Ey İnananlar! Oruç, sizden öncekilere farz kılındığı gibi, Allah'a karşı gelmekten sakınasınız diye, size sayılı günlerde farz kılındı. İçinizden hasta olan veya yolculukta bulunan, tutamadığı günlerin sayısınca diğer günlerde tutar. Oruca dayanamıyanlar, bir düşkünü doyuracak kadar fidye verir. Kim gönülden iyilik yaparsa o iyilik kendisinedir. Oruç tutmanız eğer bilirseniz sizin için hayırlıdır.",
       "ses": "002183",
       "grup": "183-184"
      },
      {
       "ar": "أَيَّامًا مَعْدُودَاتٍ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۚ وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ ۖ فَمَنْ تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَهُ ۚ وَأَنْ تَصُومُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
       "tr": "Eyyâmen ma'dûdât, fe men kâne minkum marîdan ev alâ seferin fe iddetun min eyyâmin uhar ve alellezîne yutîkûnehu fidyetun taâmu miskîn, fe men tatavvaa hayran fe huve hayrun leh, ve en tesûmû hayrun lekum in kuntum ta'lemûn.",
       "meal": "",
       "ses": "002184"
      },
      {
       "ar": "شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الْهُدَىٰ وَالْفُرْقَانِ ۚ فَمَنْ شَهِدَ مِنْكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ",
       "tr": "Şehru ramadânellezî unzile fîhil kur'ânu huden lin nâsi ve beyyinâtin minel hudâ vel furkân, fe men şehide minkumuş şehra fel yesumh, ve men kâne marîdan ev alâ seferin fe iddetun min eyyâmin uhar yurîdullâhu bikumul yusra ve lâ yurîdu bikumul usra, ve li tukmilûl iddete ve li tukebbirûllâhe alâ mâ hedâkum ve leallekum teşkurûn.",
       "meal": "Ramazan ayı, ki onda Kuran, insanlara yol gösterici ve doğruyu yanlıştan ayırıcı belgeler olarak indirildi. Sizden bu ayı idrak eden, onda oruç tutsun; hasta veya yolculukta olan, tutamadığı günlerin sayısınca diğer günlerde tutsun. Allah size kolaylık ister, zorluk istemez. Bu kolaylıkları, sayıyı tamamlamanız ve size yol gösterdiğine karşılık O'nu ululamanız için meşru kılmıştır; ola ki şükredersiniz.",
       "ses": "002185"
      },
      {
       "ar": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
       "tr": "Ve izâ seeleke ıbâdî annî fe innî karîb ucîbu da'veted dâi izâ deâni, fel yestecîbû lî vel yu'minû bî leallehum yerşudûn.",
       "meal": "Kullarım sana Beni sorarlarsa, bilsinler ki Ben, şüphesiz onlara yakınım. Benden isteyenin, dua ettiğinde duasını kabul ederim. Artık onlar da davetimi kabul edip Bana inansınlar ki doğru yolda yürüyenlerden olsunlar.",
       "ses": "002186"
      }
     ],
     "tefsir": "Orucun, önceki ümmetlere olduğu gibi müminlere de takva için farz kılındığını bildirir; hasta ve yolcunun tutamadığı günleri sonra tutacağını söyler. Kur'an'ın Ramazan ayında indirildiğini haber verir. 186. ayette Allah, kullarına yakın olduğunu ve dua edenin duasına icabet ettiğini bildirir.",
     "akilda": "Oruç takva içindir; Allah kuluna yakındır, duasına icabet eder.",
     "kaynak": "Bakara Suresi 183-186. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Ramazan ve Oruç."
    },
    {
     "id": "aliimran-102-108",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "102-108",
     "ad": "Va'tasımû Bi Hablillâh",
     "konu": "Takva, birlik ve beraberlik",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
       "tr": "Yâ eyyuhellezîne âmenûttekullâhe hakka tukâtihî ve lâ temûtunne illâ ve entum muslimûn.",
       "meal": "Ey inananlar! Allah'tan, sakınılması gerektiği gibi sakının, sizler ancak müslüman olarak can verin.",
       "ses": "003102"
      },
      {
       "ar": "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا وَكُنْتُمْ عَلَىٰ شَفَا حُفْرَةٍ مِنَ النَّارِ فَأَنْقَذَكُمْ مِنْهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَهْتَدُونَ",
       "tr": "Va'tasımû bihablillâhi cemîân ve lâ teferrekû, vezkurû ni'metallâhi aleykum iz kuntum a'dâen fe ellefe beyne kulûbikum fe asbahtum bi ni'metihî ihvânâ, ve kuntum alâ şefâ hufretin minen nâri fe enkazekum minhâ, kezâlike yubeyyinullâhu lekum âyâtihî leallekum tehtedûn.",
       "meal": "Toptan Allah'ın ipine sarılın, ayrılmayın. Allah'ın size olan nimetini anın: Düşmandınız, kalblerinizin arasını uzlaştırdı da onun nimeti sayesinde kardeş oldunuz. Bir ateş çukurunun kenarında idiniz, sizi oradan kurtardı. Allah, doğru yola erişesiniz diye size böylece ayetlerini açıklar.",
       "ses": "003103"
      },
      {
       "ar": "وَلْتَكُنْ مِنْكُمْ أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ ۚ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
       "tr": "Veltekun minkum ummetun yed'ûne ilel hayri ve ye'murûne bil ma'rûfi ve yenhevne anil munker, ve ulâike humul muflihûn.",
       "meal": "Sizden, iyiye çağıran, doğruluğu emreden ve fenalıktan meneden bir cemaat olsun. İşte başarıya erişenler yalnız onlardır.",
       "ses": "003104"
      },
      {
       "ar": "وَلَا تَكُونُوا كَالَّذِينَ تَفَرَّقُوا وَاخْتَلَفُوا مِنْ بَعْدِ مَا جَاءَهُمُ الْبَيِّنَاتُ ۚ وَأُولَٰئِكَ لَهُمْ عَذَابٌ عَظِيمٌ",
       "tr": "Ve lâ tekûnû kellezîne teferrakû vahtelefû min ba'di mâ câehumul beyyinât, ve ulâike lehum azâbun azîm.",
       "meal": "Kendilerine belgeler geldikten sonra ayrılan ve ayrılığa düşenler gibi olmayın. Bir takım yüzlerin ağaracağı ve bir takım yüzlerin kararacağı günde büyük azab onlaradır. Yüzleri kararanlara: \"İnanmanızdan sonra inkar eder misiniz? İnkar etmenizden dolayı tadın azabı\" denecektir.",
       "ses": "003105",
       "grup": "105-106"
      },
      {
       "ar": "يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ ۚ فَأَمَّا الَّذِينَ اسْوَدَّتْ وُجُوهُهُمْ أَكَفَرْتُمْ بَعْدَ إِيمَانِكُمْ فَذُوقُوا الْعَذَابَ بِمَا كُنْتُمْ تَكْفُرُونَ",
       "tr": "Yevme tebyaddu vucûhun ve tesveddu vucûh, fe emmellezînesveddet vucûhuhum e kefertum ba'de îmânikum fe zûkûl azâbe bimâ kuntum tekfurûn.",
       "meal": "",
       "ses": "003106"
      },
      {
       "ar": "وَأَمَّا الَّذِينَ ابْيَضَّتْ وُجُوهُهُمْ فَفِي رَحْمَةِ اللَّهِ هُمْ فِيهَا خَالِدُونَ",
       "tr": "Ve emmellezînebyaddat vucûhuhum fe fî rahmetillâh, hum fîhâ hâlidûn.",
       "meal": "Yüzleri ağaranlar ise Allah'ın rahmetindedirler. Onlar orada temellidirler.",
       "ses": "003107"
      },
      {
       "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِلْعَالَمِينَ",
       "tr": "Tilke âyâtullâhi netlûhâ aleyke bil hakk, ve mâllâhu yurîdu zulmen lil âlemîn.",
       "meal": "İşte bunlar, sana doğru olarak okuduğumuz Allah'ın ayetleridir. Allah hiç kimseye zulmetmek istemez.",
       "ses": "003108"
      }
     ],
     "tefsir": "Allah'tan gereği gibi sakınmayı ve ancak Müslüman olarak can vermeyi emreder. Hep birlikte Allah'ın ipine sarılmayı, ayrılığa düşmemeyi ve düşmanken kalpleri birleştiren nimeti anmayı öğütler. Müminlerin içinden iyiliğe çağıran ve kötülükten alıkoyan bir topluluk bulunmasını ister.",
     "akilda": "Hep birlikte Allah'ın ipine sarılın, ayrılmayın.",
     "kaynak": "Âl-i İmrân Suresi 102-108. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Birlik-Beraberlik."
    },
    {
     "id": "aliimran-1-9",
     "tur": "ayet",
     "sure": "Âl-i İmrân",
     "ayetler": "1-9",
     "ad": "Âl-i İmrân'ın Başı / Rabbenâ Lâ Tüzığ",
     "konu": "Kur'an ve ilim; sapmamak için dua",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "الم",
       "tr": "Elif lâm mîm.",
       "meal": "Elif, Lam, Mim.",
       "ses": "003001"
      },
      {
       "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
       "tr": "Allâhu lâ ilâhe illâ huvel hayyul kayyûm.",
       "meal": "Allah, Ondan başka tanrı olmayan, diri, her an yaratıklarını gözetip durandır.",
       "ses": "003002"
      },
      {
       "ar": "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِنْجِيلَ",
       "tr": "Nezzele aleykel kitâbe bil hakkı musaddikan limâ beyne yedeyhi ve enzelet tevrâte vel incîl.",
       "meal": "Kendisinden önceki Kitapları tasdik eden Hak Kitap'ı sana indirdi. Önceden insanlara yol gösterici olarak Tevrat ve İncil'i de indirmişti. O, doğruyu yanlıştan ayıran Kitap'ı indirdi. Doğrusu Allah'ın ayetlerini inkar edenler için şiddetli azab vardır. Allah güçlüdür, mazlumların öcünü alır.",
       "ses": "003003",
       "grup": "3-4"
      },
      {
       "ar": "مِنْ قَبْلُ هُدًى لِلنَّاسِ وَأَنْزَلَ الْفُرْقَانَ ۗ إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِ اللَّهِ لَهُمْ عَذَابٌ شَدِيدٌ ۗ وَاللَّهُ عَزِيزٌ ذُو انْتِقَامٍ",
       "tr": "Min kablu huden lin nâsi ve enzelel furkân, innellezîne keferû bi âyâtillâhi lehum azâbun şedîd, vallâhu azîzun zuntikâm.",
       "meal": "",
       "ses": "003004"
      },
      {
       "ar": "إِنَّ اللَّهَ لَا يَخْفَىٰ عَلَيْهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ",
       "tr": "İnnallâhe lâ yahfâ aleyhi şey'un fîl ardı ve lâ fîs semâ'.",
       "meal": "Şüphesiz gökte ve yerde hiçbir şey Allah'tan gizli kalmaz.",
       "ses": "003005"
      },
      {
       "ar": "هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ",
       "tr": "Huvellezî yusavvirukum fîl erhâmi keyfe yeşâ', lâ ilâhe illâ huvel azîzul hakîm.",
       "meal": "Ana rahminde sizi dilediği gibi şekillendiren O'dur. O'ndan başka tanrı yoktur, güçlüdür, Hakim'dir.",
       "ses": "003006"
      },
      {
       "ar": "هُوَ الَّذِي أَنْزَلَ عَلَيْكَ الْكِتَابَ مِنْهُ آيَاتٌ مُحْكَمَاتٌ هُنَّ أُمُّ الْكِتَابِ وَأُخَرُ مُتَشَابِهَاتٌ ۖ فَأَمَّا الَّذِينَ فِي قُلُوبِهِمْ زَيْغٌ فَيَتَّبِعُونَ مَا تَشَابَهَ مِنْهُ ابْتِغَاءَ الْفِتْنَةِ وَابْتِغَاءَ تَأْوِيلِهِ ۗ وَمَا يَعْلَمُ تَأْوِيلَهُ إِلَّا اللَّهُ ۗ وَالرَّاسِخُونَ فِي الْعِلْمِ يَقُولُونَ آمَنَّا بِهِ كُلٌّ مِنْ عِنْدِ رَبِّنَا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو الْأَلْبَابِ",
       "tr": "Huvellezî enzele aleykel kitâbe minhu âyâtun muhkemâtun hunne ummul kitâbi ve uharu muteşâbihât, fe emmellezîne fî kulûbihim zeygun fe yettebiûne mâ teşâbehe minhubtigâel fitneti vebtigâe te'vîlih, ve mâ ya'lemu te'vîlehû illâllâh, ver râsihûne fîl ilmi yekûlûne âmennâ bihî, kullun min indi rabbinâ, ve mâ yezzekkeru illâ ulûl elbâb.",
       "meal": "Sana Kitap'ı indiren O'dur. Onda Kitap'ın temeli olan kesin anlamlı ayetler vardır, diğerleri de çeşitli anlamlıdırlar. Kalblerinde eğrilik olan kimseler, fitne çıkarmak, kendilerine göre yorumlamak için onların çeşitli anlamlı olanlarına uyarlar. Oysa onların yorumunu ancak Allah bilir. İlimde derinleşmiş olanlar: \"Ona inandık, hepsi Rabbimiz'in katındandır\" derler. Bunu ancak akıl sahipleri düşünür.",
       "ses": "003007"
      },
      {
       "ar": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ",
       "tr": "Rabbenâ lâ tuziğ kulûbenâ ba'de iz hedeytenâ veheb lenâ min ledunke rahmeh, inneke entel vehhâb.",
       "meal": "Rabbimiz! Bizi doğru yola erdirdikten sonra kalblerimizi eğriltme, katından bize rahmet bağışla; şüphesiz Sen sonsuz bağışta bulunansın.",
       "ses": "003008"
      },
      {
       "ar": "رَبَّنَا إِنَّكَ جَامِعُ النَّاسِ لِيَوْمٍ لَا رَيْبَ فِيهِ ۚ إِنَّ اللَّهَ لَا يُخْلِفُ الْمِيعَادَ",
       "tr": "Rabbenâ inneke câmiun nâsi li yevmin lâ raybe fîh, innallâhe lâ yuhliful mîâd.",
       "meal": "Rabbimiz! Doğrusu geleceği şüphe götürmeyen günde, insanları toplayacak olan Sensin. Şüphesiz ki Allah verdiği sözden caymaz.",
       "ses": "003009"
      }
     ],
     "tefsir": "Allah'ın, kendisinden önceki kitapları doğrulayan Kur'an'ı indirdiğini, Tevrat ve İncil'i de daha önce indirdiğini bildirir. Kitapta temel olan kesin anlamlı ayetlerle başka anlamlara da gelebilen ayetler bulunduğunu anlatır. Doğru yola erdirdikten sonra kalplerin kaydırılmaması için yapılan dua da bu ayetlerdedir.",
     "akilda": "Rabbimiz, bizi doğru yola erdirdikten sonra kalplerimizi kaydırma.",
     "kaynak": "Âl-i İmrân Suresi 1-9. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Kur'an ve İlim."
    },
    {
     "id": "enam-160-165",
     "tur": "ayet",
     "sure": "En‘âm",
     "ayetler": "160-165",
     "ad": "Kul İnnenî Hedânî / İnne Salâtî",
     "konu": "İhlas: namazım ve hayatım Allah içindir",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "مَنْ جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا ۖ وَمَنْ جَاءَ بِالسَّيِّئَةِ فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا وَهُمْ لَا يُظْلَمُونَ",
       "tr": "Men câe bil haseneti fe lehu aşru emsâlihâ, ve men câe bis seyyieti fe lâ yuczâ illâ mislehâ ve hum lâ yuzlemûn.",
       "meal": "Kim ortaya bir iyilik koyarsa ona on katı verilir; ortaya bir kötülük koyan ise ancak misliyle cezalandırılır; onlara haksızlık yapılmaz.",
       "ses": "006160"
      },
      {
       "ar": "قُلْ إِنَّنِي هَدَانِي رَبِّي إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ دِينًا قِيَمًا مِلَّةَ إِبْرَاهِيمَ حَنِيفًا ۚ وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
       "tr": "Kul innenî hedânî rabbî ilâ sırâtın mustekîmin dînen kıyamen millete ibrâhîme hanîfâ, ve mâ kâne minel muşrikîn.",
       "meal": "Şüphesiz Rabbim beni doğru yola, gerçek dine, doğruya yönelen ve puta tapanlardan olmayan İbrahim'in dinine iletmiştir de.",
       "ses": "006161"
      },
      {
       "ar": "قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ",
       "tr": "Kul inne salâtî ve nusukî ve mahyâye ve memâtî lillâhi rabbil âlemîn.",
       "meal": "De ki: Namazım, ibadetlerim, hayatım ve ölümüm, alemlerin Rabbi Allah içindir.",
       "ses": "006162"
      },
      {
       "ar": "لَا شَرِيكَ لَهُ ۖ وَبِذَٰلِكَ أُمِرْتُ وَأَنَا أَوَّلُ الْمُسْلِمِينَ",
       "tr": "Lâ şerîke leh, ve bi zâlike umirtu ve ene evvelul muslimîn.",
       "meal": "O'nun hiçbir ortağı yoktur; böyle emrolundum ve ben Müslümanların ilkiyim.",
       "ses": "006163"
      },
      {
       "ar": "قُلْ أَغَيْرَ اللَّهِ أَبْغِي رَبًّا وَهُوَ رَبُّ كُلِّ شَيْءٍ ۚ وَلَا تَكْسِبُ كُلُّ نَفْسٍ إِلَّا عَلَيْهَا ۚ وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ ۚ ثُمَّ إِلَىٰ رَبِّكُمْ مَرْجِعُكُمْ فَيُنَبِّئُكُمْ بِمَا كُنْتُمْ فِيهِ تَخْتَلِفُونَ",
       "tr": "Kul e gayrallâhi ebgî rabben ve huve rabbu kulli şey', ve lâ teksibu kullu nefsin illâ aleyh, ve lâ teziru vâziretun vizre uhrâ, summe ilâ rabbikum merciukum fe yunebbiukum bimâ kuntum fîhi tahtelifûn.",
       "meal": "De ki: Allah her şeyin Rabbi iken O'ndan başka bir rab mi arayayım? Herkesin kazandığı kendisinedir, kimse başkasının yükünü taşımaz; sonunda dönüşünüz Rabbinizedir, ayrılığa düştüğünüz şeyleri size bildirecektir.",
       "ses": "006164"
      },
      {
       "ar": "وَهُوَ الَّذِي جَعَلَكُمْ خَلَائِفَ الْأَرْضِ وَرَفَعَ بَعْضَكُمْ فَوْقَ بَعْضٍ دَرَجَاتٍ لِيَبْلُوَكُمْ فِي مَا آتَاكُمْ ۗ إِنَّ رَبَّكَ سَرِيعُ الْعِقَابِ وَإِنَّهُ لَغَفُورٌ رَحِيمٌ",
       "tr": "Ve huvellezî cealekum halâifelardı ve refea ba'dakum fevka ba'dın derecâtin li yebluvekum fî mâ âtâkum, inne rabbeke serîul ikâbi ve innehu le gafûrun rahîm.",
       "meal": "Verdikleriyle denemek için sizi yeryüzünün halifeleri kılan ve kiminizi kiminize derecelerle üstün yapan O'dur. Doğrusu Rabbinin cezalandırması süratlidir. Şüphesiz O bağışlar, merhamet eder.",
       "ses": "006165"
      }
     ],
     "tefsir": "İyiliğe on kat karşılık verildiğini, kötülüğün ise yalnız misliyle cezalandırıldığını bildirir. Peygamberimize, namazının, ibadetlerinin, hayatının ve ölümünün âlemlerin Rabbi Allah için olduğunu söylemesi emredilir. Kimsenin başkasının yükünü taşımayacağını ve insanın yeryüzünde halife kılınarak denendiğini haber verir.",
     "akilda": "Namazım, ibadetim, hayatım ve ölümüm Allah içindir.",
     "kaynak": "En‘âm Suresi 160-165. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), İhlas ve İstikamet."
    },
    {
     "id": "yunus-61-65",
     "tur": "ayet",
     "sure": "Yûnus",
     "ayetler": "61-65",
     "ad": "Elâ İnne Evliyâallâh",
     "konu": "Allah'ın dostlarına korku ve üzüntü yoktur",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "وَمَا تَكُونُ فِي شَأْنٍ وَمَا تَتْلُو مِنْهُ مِنْ قُرْآنٍ وَلَا تَعْمَلُونَ مِنْ عَمَلٍ إِلَّا كُنَّا عَلَيْكُمْ شُهُودًا إِذْ تُفِيضُونَ فِيهِ ۚ وَمَا يَعْزُبُ عَنْ رَبِّكَ مِنْ مِثْقَالِ ذَرَّةٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَلَا أَصْغَرَ مِنْ ذَٰلِكَ وَلَا أَكْبَرَ إِلَّا فِي كِتَابٍ مُبِينٍ",
       "tr": "Ve mâ tekûnu fî şe'nin ve mâ tetlû minhu min kur'ânin ve lâ ta'melûne min amelin illâ kunnâ aleykum şuhûden iz tufîdûne, fîh ve mâ ya'zubu an rabbike min miskâli zerretin fîl ardı ve lâ fîs semâi ve lâ asgare min zâlike ve lâ ekbere illâ fî kitâbin mubîn.",
       "meal": "Ne iş yaparsan yap ve sizler ona dair Kuran'dan ne okursanız okuyun; ne yaparsanız yapın; yaptıklarınıza daldığınız anda, mutlaka Biz sizi görürüz. Yerde ve gökte hiçbir zerre Rabbinden gizli değildir. Bundan daha küçüğü veya daha büyüğü şüphesiz apaçık bir Kitap'dadır.",
       "ses": "010061"
      },
      {
       "ar": "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
       "tr": "E lâ inne evlîyâ allâhi lâ havfun aleyhim ve lâ hum yahzenûn.",
       "meal": "İyi bilin ki, Allah'ın dostlarına korku yoktur, onlar üzülmeyeceklerdir.",
       "ses": "010062"
      },
      {
       "ar": "الَّذِينَ آمَنُوا وَكَانُوا يَتَّقُونَ",
       "tr": "Ellezîne âmenû ve kânû yettekûn.",
       "meal": "Onlar Allah'a inanmış ve O'na karşı gelmekten sakınmışlardır.",
       "ses": "010063"
      },
      {
       "ar": "لَهُمُ الْبُشْرَىٰ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ ۚ لَا تَبْدِيلَ لِكَلِمَاتِ اللَّهِ ۚ ذَٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ",
       "tr": "Lehumul buşrâ fîl hayâtid dunyâ ve fîl âhıreh, lâ tebdîle li kelimâtillâh, zâlike huvel fevzul azîm.",
       "meal": "Dünya hayatında da, ahirette de müjde onlaradır. Allah'ın sözlerinde hiçbir değişme yoktur. Bu büyük başarıdır.",
       "ses": "010064"
      },
      {
       "ar": "وَلَا يَحْزُنْكَ قَوْلُهُمْ ۘ إِنَّ الْعِزَّةَ لِلَّهِ جَمِيعًا ۚ هُوَ السَّمِيعُ الْعَلِيمُ",
       "tr": "Ve lâ yahzunke kavluhum, innel izzete lillâhi cemîâ, huves semîul alîm.",
       "meal": "İnkarcıların sözleri seni üzmesin, çünkü bütün kudret Allah'ındır. O, işitir ve bilir.",
       "ses": "010065"
      }
     ],
     "tefsir": "Yapılan her işin ve okunan her ayetin Allah tarafından görüldüğünü; yerde ve gökte zerre kadar bir şeyin O'ndan gizli kalmadığını bildirir. Allah'ın dostlarına korku olmadığını, onların iman edip Allah'a karşı gelmekten sakınanlar olduğunu söyler. Dünyada da ahirette de müjdenin onlara ait olduğunu haber verir.",
     "akilda": "Allah'ın dostları iman edip sakınanlardır; onlara korku yoktur.",
     "kaynak": "Yûnus Suresi 61-65. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Allah'ın Dostları."
    },
    {
     "id": "ibrahim-35-41",
     "tur": "ayet",
     "sure": "İbrâhîm",
     "ayetler": "35-41",
     "ad": "Rabbic'alnî Mukîmes-Salâti",
     "konu": "Hz. İbrahim’in aile ve namaz duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "Son ayet, Namaz Duaları bölümündeki Rabbenağfirlî duasıdır.",
     "satirlar": [
      {
       "ar": "وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَنْ نَعْبُدَ الْأَصْنَامَ",
       "tr": "Ve iz kâle ibrâhîmu rabbic'al hâzel belede âminen vecnubnî ve beniyye en na'budel asnâm.",
       "meal": "İbrahim şöyle demişti: Rabbim! Bu şehri güvenli kıl; beni ve oğullarımı putlara tapmaktan uzak tut.",
       "ses": "014035"
      },
      {
       "ar": "رَبِّ إِنَّهُنَّ أَضْلَلْنَ كَثِيرًا مِنَ النَّاسِ ۖ فَمَنْ تَبِعَنِي فَإِنَّهُ مِنِّي ۖ وَمَنْ عَصَانِي فَإِنَّكَ غَفُورٌ رَحِيمٌ",
       "tr": "Rabbi innehunne adlelne kesîren minen nâs, fe men tebianî fe innehu minnî, ve men asânî fe inneke gafûrun rahîm.",
       "meal": "Rabbim! O putlar çok insanları saptırdı; bana uyan bendendir, bana karşı gelen kimseyi Sana bırakırım; Sen bağışlarsın, merhamet edersin.",
       "ses": "014036"
      },
      {
       "ar": "رَبَّنَا إِنِّي أَسْكَنْتُ مِنْ ذُرِّيَّتِي بِوَادٍ غَيْرِ ذِي زَرْعٍ عِنْدَ بَيْتِكَ الْمُحَرَّمِ رَبَّنَا لِيُقِيمُوا الصَّلَاةَ فَاجْعَلْ أَفْئِدَةً مِنَ النَّاسِ تَهْوِي إِلَيْهِمْ وَارْزُقْهُمْ مِنَ الثَّمَرَاتِ لَعَلَّهُمْ يَشْكُرُونَ",
       "tr": "Rabbenâ innî eskentu min zurriyyetî bi vâdin gayri zî zer'ın inde beytikel muharremi rabbenâ li yukîmus salâte fec'al ef'ideten minen nâsi tehvî ileyhim verzukhum mines semerâti leallehum yeşkurûn.",
       "meal": "Rabbimiz! Ben çocuklarımdan kimini, namaz kılabilmeleri için Senin kutsal evinin yanında, ziraata elverişsiz bir vadiye yerleştirdim. Rabbimiz! İnsanların gönüllerini onlara meylettir, şükretmeleri için onları ürünlerle rızıklandır.",
       "ses": "014037"
      },
      {
       "ar": "رَبَّنَا إِنَّكَ تَعْلَمُ مَا نُخْفِي وَمَا نُعْلِنُ ۗ وَمَا يَخْفَىٰ عَلَى اللَّهِ مِنْ شَيْءٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ",
       "tr": "Rabbenâ inneke ta'lemu mâ nuhfî ve mâ nu'lin, ve mâ yahfâ alallâhi min şey'infil ardı ve lâ fis semâ.",
       "meal": "Rabbimiz! Doğrusu Sen gizlediğimizi de, açığa vurduğumuzu da bilirsin. Yerde ve gökte hiçbir şey Allah'tan gizli kalmaz.",
       "ses": "014038"
      },
      {
       "ar": "الْحَمْدُ لِلَّهِ الَّذِي وَهَبَ لِي عَلَى الْكِبَرِ إِسْمَاعِيلَ وَإِسْحَاقَ ۚ إِنَّ رَبِّي لَسَمِيعُ الدُّعَاءِ",
       "tr": "Elhamdulillâhillezî vehebe lî alel kiberi ismâîle ve ishâk, inne rabbî le semîud duâ.",
       "meal": "Kocamışken, bana İsmail ve İshak'ı veren Allah'a hamdolsun. Doğrusu Rabbim duaları işitendir.",
       "ses": "014039"
      },
      {
       "ar": "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
       "tr": "Rabbic'alnî mukîmas salâti ve min zurriyyetî rabbenâ ve tekabbel duâ.",
       "meal": "Rabbim! Beni ve çocuklarımı namaz kılanlardan eyle. Rabbimiz! Duamı kabul buyur.",
       "ses": "014040"
      },
      {
       "ar": "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
       "tr": "Rabbenagfirlî ve li vâlideyye ve lil mu'minîne yevme yekûmul hisâb.",
       "meal": "Rabbimiz! Hesap görülecek günde, beni, anamı babamı ve inananları bağışla.",
       "ses": "014041"
      }
     ],
     "tefsir": "Hz. İbrahim'in dualarını aktarır: Mekke'nin güvenli kılınmasını, kendisinin ve çocuklarının putlara tapmaktan uzak tutulmasını ister; ailesini namaz kılsınlar diye Allah'ın kutsal evinin yanına yerleştirdiğini söyler. Yaşlılığında kendisine İsmail ve İshak'ı veren Allah'a hamdeder. Kendisinin ve çocuklarının namaz kılanlardan olmasını ister ve anne babası ile müminlerin bağışlanmasını diler.",
     "akilda": "Rabbim, beni ve çocuklarımı namaz kılanlardan eyle.",
     "kaynak": "İbrâhîm Suresi 35-41. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Aile ve Dua."
    },
    {
     "id": "isra-78-84",
     "tur": "ayet",
     "sure": "İsrâ",
     "ayetler": "78-84",
     "ad": "Ekımis-Salâte / Kur'an Şifadır",
     "konu": "Namaz vakitleri, teheccüd; Kur'an şifa ve rahmettir",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ إِلَىٰ غَسَقِ اللَّيْلِ وَقُرْآنَ الْفَجْرِ ۖ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا",
       "tr": "Ekımis salâte li dulûkiş şemsi ilâ gasakıl leyli ve kur'ânel fecr, inne kur'ânel fecri kâne meşhûdâ.",
       "meal": "Güneşin batıya yönelmesinden gecenin kararmasına kadar namaz kıl; sabah vakti de namaz kıl, zira sabah namazına melekler şahit olur.",
       "ses": "017078"
      },
      {
       "ar": "وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَكَ عَسَىٰ أَنْ يَبْعَثَكَ رَبُّكَ مَقَامًا مَحْمُودًا",
       "tr": "Ve minel leyli fe tehecced bihî nâfileten lek, asâ en yeb'aseke rabbuke makâmen mahmûdâ.",
       "meal": "Geceleyin uyanıp, yalnız sana mahsus olarak fazladan namaz kıl. Belki de Rabbin seni övülecek makama yükseltir.",
       "ses": "017079"
      },
      {
       "ar": "وَقُلْ رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا",
       "tr": "Ve kul rabbi edhılnî mudhale sıdkın ve ahricnî muhrece sıdkın vec'al lî min ledunke sultânen nasîrâ.",
       "meal": "De ki: Rabbim! Beni dahil edeceğin yere hoşnutluk ve esenlikle dahil et; çıkaracağın yerden de hoşnutluk ve esenlikle çıkar. Katından beni destekleyecek bir kuvvet ver.",
       "ses": "017080"
      },
      {
       "ar": "وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ ۚ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا",
       "tr": "Ve kul câel hakku ve zehekal bâtıl, innel bâtıle kâne zehûkâ.",
       "meal": "De ki: Hak geldi, batıl ortadan kalkmaya mahkumdur.",
       "ses": "017081"
      },
      {
       "ar": "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ ۙ وَلَا يَزِيدُ الظَّالِمِينَ إِلَّا خَسَارًا",
       "tr": "Ve nunezzilu minel kur'âni mâ huve şifâun ve rahmetun lil mu'minîne ve lâ yezîduz zâlimîne illâ hasârâ.",
       "meal": "Kuran'dan inananlara rahmet ve şifa olan şeyler indiriyoruz. O, zalimlerin ise sadece kaybını artırır.",
       "ses": "017082"
      },
      {
       "ar": "وَإِذَا أَنْعَمْنَا عَلَى الْإِنْسَانِ أَعْرَضَ وَنَأَىٰ بِجَانِبِهِ ۖ وَإِذَا مَسَّهُ الشَّرُّ كَانَ يَئُوسًا",
       "tr": "Ve izâ en'amnâ alel insâni a'rada ve neâbi cânibih, ve izâ messehuş şerru kâne yeûsâ.",
       "meal": "İnsana nimet verdiğimiz zaman yüz çevirerek yan çizer; başına bir kötülük gelince de yese düşer.",
       "ses": "017083"
      },
      {
       "ar": "قُلْ كُلٌّ يَعْمَلُ عَلَىٰ شَاكِلَتِهِ فَرَبُّكُمْ أَعْلَمُ بِمَنْ هُوَ أَهْدَىٰ سَبِيلًا",
       "tr": "Kul kullun ya'melu alâ şâkiletih, fe rabbukum a'lemu bi men huve ehdâ sebîlâ.",
       "meal": "De ki: Herkes yaradılışına göre davranır. Rabbiniz kimin en doğru yolda olduğunu bilir.",
       "ses": "017084"
      }
     ],
     "tefsir": "Güneşin batıya yönelmesinden gecenin kararmasına kadar ve sabah vakti namaz kılmayı emreder; sabah namazına meleklerin şahit olduğunu bildirir. Peygamberimize gece fazladan namaz kılması emredilir. Hakkın gelip batılın yok olacağını ve Kur'an'ın müminlere şifa ve rahmet olduğunu haber verir.",
     "akilda": "Kur'an müminlere şifa ve rahmettir.",
     "kaynak": "İsrâ Suresi 78-84. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Kur'an: Şifa ve Rahmet."
    },
    {
     "id": "kehf-107-110",
     "tur": "ayet",
     "sure": "Kehf",
     "ayetler": "107-110",
     "ad": "Kul İnnemâ Ene Beşerun",
     "konu": "Firdevs müjdesi; Allah'ın sözlerinin tükenmezliği; ihlas",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ كَانَتْ لَهُمْ جَنَّاتُ الْفِرْدَوْسِ نُزُلًا",
       "tr": "İnnellezîne âmenû ve amilûs sâlihâti kânet lehum cennâtul firdevsi nuzulâ.",
       "meal": "Ama inanıp yararlı iş işleyenlerin konakları Firdevs cennetleridir.",
       "ses": "018107"
      },
      {
       "ar": "خَالِدِينَ فِيهَا لَا يَبْغُونَ عَنْهَا حِوَلًا",
       "tr": "Hâlidîne fîhâ lâ yebgûne anhâ hıvelâ.",
       "meal": "Orada temelli kalırlar, başka bir yere gitmek istemezler.",
       "ses": "018108"
      },
      {
       "ar": "قُلْ لَوْ كَانَ الْبَحْرُ مِدَادًا لِكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَنْ تَنْفَدَ كَلِمَاتُ رَبِّي وَلَوْ جِئْنَا بِمِثْلِهِ مَدَدًا",
       "tr": "Kul lev kânel bahru midâden li kelimâti rabbî le nefidel bahru kable en tenfede kelimâtu rabbî ve lev ci'nâ bi mislihî mededâ.",
       "meal": "De ki: Rabbimin sözlerini yazmak için denizler mürekkep olsa ve bir o kadarını da katsak, Rabbimin sözleri tükenmeden denizler tükenirdi.",
       "ses": "018109"
      },
      {
       "ar": "قُلْ إِنَّمَا أَنَا بَشَرٌ مِثْلُكُمْ يُوحَىٰ إِلَيَّ أَنَّمَا إِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ فَمَنْ كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا",
       "tr": "Kul innemâ ene beşerun mislukum yûhâ ileyye ennemâ ilâhukum ilâhun vâhid, fe men kâne yercû likâe rabbihî fel ya'mel amelen sâlihan ve lâ yuşrik bi ıbâdeti rabbihî ehadâ.",
       "meal": "De ki: Ben de ancak sizin gibi bir insanım; ancak bana tanrınızın tek bir Tanrı olduğu vahyolunuyor. Rabbine kavuşmayı uman kimse yararlı iş işleşin ve Rabbine kullukta hiç ortak koşmasın.",
       "ses": "018110"
      }
     ],
     "tefsir": "İnanıp yararlı iş işleyenlerin konaklarının Firdevs cennetleri olduğunu bildirir. Denizler mürekkep olsa Rabbin sözlerinin tükenmeyeceğini anlatır. Peygamberimize kendisinin de bir insan olduğunu ve ilâhın tek olduğunu söylemesi emredilir; Rabbine kavuşmayı uman, yararlı iş işlesin ve kulluğuna kimseyi ortak etmesin.",
     "akilda": "Rabbine kavuşmayı uman, salih amel işler ve O’na kimseyi ortak koşmaz.",
     "kaynak": "Kehf Suresi 107-110. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Allah Birdir (102-110. ayetler)."
    },
    {
     "id": "hac-77-78",
     "tur": "ayet",
     "sure": "Hac",
     "ayetler": "77-78",
     "ad": "Yâ Eyyühellezîne Âmenürkeû",
     "konu": "Rükû, secde ve Allah yolunda gayret",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "77. ayet Şâfiî mezhebine göre secde ayetidir; Hanefî mezhebinde bu ayette secde yoktur.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا وَاعْبُدُوا رَبَّكُمْ وَافْعَلُوا الْخَيْرَ لَعَلَّكُمْ تُفْلِحُونَ ۩",
       "tr": "Yâ eyyuhellezîne âmenûrkeû vescudû va'budû rabbekum vef'alûl hayre leallekum tuflihûn.",
       "meal": "Ey inananlar! Rüku edin, secdeye varın, Rabbiniz'e kulluk edin, iyilik yapın ki saadete erişesiniz.",
       "ses": "022077"
      },
      {
       "ar": "وَجَاهِدُوا فِي اللَّهِ حَقَّ جِهَادِهِ ۚ هُوَ اجْتَبَاكُمْ وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ ۚ مِلَّةَ أَبِيكُمْ إِبْرَاهِيمَ ۚ هُوَ سَمَّاكُمُ الْمُسْلِمِينَ مِنْ قَبْلُ وَفِي هَٰذَا لِيَكُونَ الرَّسُولُ شَهِيدًا عَلَيْكُمْ وَتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ ۚ فَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَاعْتَصِمُوا بِاللَّهِ هُوَ مَوْلَاكُمْ ۖ فَنِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ",
       "tr": "Ve câhidû fillâhi hakka cihâdih, huvectebâkum ve mâ ceale aleykum fid dîni min harac, millete ebîkum ibrâhîm, huve semmakumul muslimîne min kablu ve fî hâzâ li yekûner resûlu şehîden aleykum ve tekûnû şuhedâe alen nâs, fe ekîmûs salâte ve âtuz zekâte va'tesımû billâh, huve mevlâkum, fe ni'mel mevlâ ve ni'men nasîr.",
       "meal": "Allah uğrunda gereği gibi cihat edin. O, sizi seçmiş, babanız İbrahim'in yolu olan dinde sizin için bir zorluk kılmamıştır. Daha önce ve Kuran'da, peygamberin size şahit olması, sizin de insanlara şahit olmanız için size müslüman adını veren O'dur. Artık, namaz kılın, zekat verin, Allah'a sarılın. O sizin sahibinizdir. Ne güzel sahip ve ne güzel yardımcıdır.",
       "ses": "022078"
      }
     ],
     "tefsir": "Müminlere rükû etmeyi, secdeye varmayı, Rablerine kulluk etmeyi ve iyilik yapmayı emreder. Allah yolunda gereği gibi çalışmayı; Allah'ın onları seçtiğini ve dinde bir zorluk kılmadığını bildirir. Namazı kılmayı, zekâtı vermeyi ve Allah'a sarılmayı emrederek biter.",
     "akilda": "Rükû et, secde et, Rabbine kulluk et; dinde zorluk yoktur.",
     "kaynak": "Hac Suresi 77-78. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Allah İçin İbadet ve Cihat."
    },
    {
     "id": "muminun-1-11",
     "tur": "ayet",
     "sure": "Mü’minûn",
     "ayetler": "1-11",
     "ad": "Kad Eflaha",
     "konu": "Namazında huşû içinde olan müminler",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "قَدْ أَفْلَحَ الْمُؤْمِنُونَ",
       "tr": "Kad eflehal mu'minun.",
       "meal": "Müminler saadete ermişlerdir.",
       "ses": "023001"
      },
      {
       "ar": "الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ",
       "tr": "Ellezîne hum fî salâtihim hâşiûn.",
       "meal": "Onlar namazda huşu içindedirler.",
       "ses": "023002"
      },
      {
       "ar": "وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ",
       "tr": "Vellezîne hum anil lagvi mu'ridûn.",
       "meal": "Onlar boş şeylerden yüz çevirirler.",
       "ses": "023003"
      },
      {
       "ar": "وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ",
       "tr": "Vellezîne hum liz zekâti fâilûn.",
       "meal": "Onlar zekatlarını verirler.",
       "ses": "023004"
      },
      {
       "ar": "وَالَّذِينَ هُمْ لِفُرُوجِهِمْ حَافِظُونَ",
       "tr": "Vellezîne hum li furûcihim hâfizûn.",
       "meal": "Onlar, eşleri ve cariyeleri dışında, mahrem yerlerini herkesten korurlar. Doğrusu bunlar yerilemezler.",
       "ses": "023005",
       "grup": "5-6"
      },
      {
       "ar": "إِلَّا عَلَىٰ أَزْوَاجِهِمْ أَوْ مَا مَلَكَتْ أَيْمَانُهُمْ فَإِنَّهُمْ غَيْرُ مَلُومِينَ",
       "tr": "İllâ alâ ezvâcihim ev mâ meleket eymânuhum fe innehum gayru melûmîn.",
       "meal": "",
       "ses": "023006"
      },
      {
       "ar": "فَمَنِ ابْتَغَىٰ وَرَاءَ ذَٰلِكَ فَأُولَٰئِكَ هُمُ الْعَادُونَ",
       "tr": "Fe menibtegâ verâe zâlike fe ulâike humul âdûn.",
       "meal": "Bu sınırları aşmak isteyenler, işte bunlar aşırı gidenlerdir.",
       "ses": "023007"
      },
      {
       "ar": "وَالَّذِينَ هُمْ لِأَمَانَاتِهِمْ وَعَهْدِهِمْ رَاعُونَ",
       "tr": "Vellezîne hum li emânâtihim ve ahdihim râûn.",
       "meal": "Onlar emanetlerini ve sözlerini yerine getirirler.",
       "ses": "023008"
      },
      {
       "ar": "وَالَّذِينَ هُمْ عَلَىٰ صَلَوَاتِهِمْ يُحَافِظُونَ",
       "tr": "Vellezîne hum alâ salavâtihim yuhâfızûn.",
       "meal": "Namazlarına riayet ederler.",
       "ses": "023009"
      },
      {
       "ar": "أُولَٰئِكَ هُمُ الْوَارِثُونَ",
       "tr": "Ulâike humul vârisûn.",
       "meal": "İşte onlar, temelli kalacakları Firdevs cennetine varis olanlardır.",
       "ses": "023010",
       "grup": "10-11"
      },
      {
       "ar": "الَّذِينَ يَرِثُونَ الْفِرْدَوْسَ هُمْ فِيهَا خَالِدُونَ",
       "tr": "Ellezîne yerisûnel firdevs, hum fîhâ hâlidûn.",
       "meal": "",
       "ses": "023011"
      }
     ],
     "tefsir": "Kurtuluşa eren müminlerin vasıflarını sayar: namazlarında huşû içindedirler, boş şeylerden yüz çevirirler, zekâtlarını verirler, iffetlerini korurlar, emanetlerine ve sözlerine riayet ederler, namazlarını gözetirler. Bu vasıfları taşıyanların Firdevs cennetine vâris olacağını bildirir.",
     "akilda": "Kurtuluş, namazda huşû ile başlar, namazı gözetmekle tamamlanır.",
     "kaynak": "Mü’minûn Suresi 1-11. ayetler (meal: Diyanet İşleri Başkanlığı). Diyanet aşır listesinde yer almaz; namazla doğrudan ilgili olduğu için yaygın olarak ezberlenir."
    },
    {
     "id": "nur-35-38",
     "tur": "ayet",
     "sure": "Nûr",
     "ayetler": "35-38",
     "ad": "Âyetü'n-Nûr",
     "konu": "Allah göklerin ve yerin nurudur",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "۞ اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ ۖ الْمِصْبَاحُ فِي زُجَاجَةٍ ۖ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِنْ شَجَرَةٍ مُبَارَكَةٍ زَيْتُونَةٍ لَا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِيءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ ۚ نُورٌ عَلَىٰ نُورٍ ۗ يَهْدِي اللَّهُ لِنُورِهِ مَنْ يَشَاءُ ۚ وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ",
       "tr": "Allâhu nûrus semâvâti vel ard, meselu nûrihî ke mişkâtin fîhâ mısbâh, el mısbâhu fî zucâceh, ez zucâcetu ke ennehâ kevkebun durrîyyun, yûkadu min şeceratin mubâraketin zeytûnetin lâ şarkîyetin ve lâ garbiyyetin, yekâdu zeytuhâ yudîu ve lev lem temseshu nâr, nûrun alâ nûr, yehdîllâhu li nûrihî men yeşâu, ve yadribullâhul emsâle lin nâs, vallâhu bi kulli şey'in alîm.",
       "meal": "Allah göklerin ve yerin Nur'udur. O'nun nuru, içinde ışık bulunan bir kandil yuvasına benzer. O ışık bir cam içindedir, cam ise, sanki inci gibi parlayan bir yıldızdır; bu ne yalnız doğuda ve ne de yalnız batıda bulunan bereketli zeytin ağacından yakılır. Ateş değmese bile, nerdeyse yağın kendisi aydınlatacak! Nur üstüne nurdur. Allah dilediğini nuruna kavuşturur. Allah insanlara misaller verir. O, herşeyi bilir.",
       "ses": "024035"
      },
      {
       "ar": "فِي بُيُوتٍ أَذِنَ اللَّهُ أَنْ تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ يُسَبِّحُ لَهُ فِيهَا بِالْغُدُوِّ وَالْآصَالِ",
       "tr": "Fî buyûtin ezinallâhu en turfea ve yuzkere fîhesmuhu yusebbihu lehu fîhâ bil guduvvi vel âsâl.",
       "meal": "Allah'ın yüksek tutulmasına ve içlerinde adının anılmasına izin verdiği evlerde, insanlar sabah akşam O'nu tesbih ederler.",
       "ses": "024036"
      },
      {
       "ar": "رِجَالٌ لَا تُلْهِيهِمْ تِجَارَةٌ وَلَا بَيْعٌ عَنْ ذِكْرِ اللَّهِ وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ ۙ يَخَافُونَ يَوْمًا تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ",
       "tr": "Ricâlun lâ tulhîhim ticâratun ve lâ bey'un an zikrillâhi ve ikâmis salâti ve îtâiz zekâh, yehâfûne yevmen tetekallebu fîhil kulûbu vel ebsâr.",
       "meal": "Bunları ne ticaret ve ne de alışveriş Allah'ı anmaktan, namaz kılmaktan, zekat vermekten alıkoyar. Bunlar, gönüllerin ve gözlerin döneceği günden korkarlar.",
       "ses": "024037"
      },
      {
       "ar": "لِيَجْزِيَهُمُ اللَّهُ أَحْسَنَ مَا عَمِلُوا وَيَزِيدَهُمْ مِنْ فَضْلِهِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ",
       "tr": "Li yecziyehumullâhu ahsene mâ amilû ve yezîdehum min fadlih, vallâhu yerzuku men yeşâu bi gayri hisâb.",
       "meal": "Allah, onları işlediklerinin en güzeliyle mükafatlandırır ve lütfundan onlara fazlasıyla verir. Allah dilediğini hesapsız şekilde rızıklandırır.",
       "ses": "024038"
      }
     ],
     "tefsir": "Allah'ın göklerin ve yerin nuru olduğunu bir kandil yuvası, cam ve mübarek zeytin ağacı misaliyle anlatır: nur üstüne nurdur. Allah'ın adının anılmasına izin verdiği evlerde, ticaretin ve alışverişin Allah'ı anmaktan, namazdan ve zekâttan alıkoymadığı kimselerin sabah akşam O'nu tesbih ettiğini bildirir.",
     "akilda": "Nur üstüne nur: Allah dilediğini nuruna kavuşturur.",
     "kaynak": "Nûr Suresi 35-38. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler)."
    },
    {
     "id": "rum-20-27",
     "tur": "ayet",
     "sure": "Rûm",
     "ayetler": "20-27",
     "ad": "Ve Min Âyâtihî",
     "konu": "Allah'ın varlığının delilleri; eşler arasında sevgi ve rahmet",
     "nezaman": "Namazda zamm-ı sure olarak okunur. 21. ayet nikâhta da okunur.",
     "satirlar": [
      {
       "ar": "وَمِنْ آيَاتِهِ أَنْ خَلَقَكُمْ مِنْ تُرَابٍ ثُمَّ إِذَا أَنْتُمْ بَشَرٌ تَنْتَشِرُونَ",
       "tr": "Ve min âyâtihî en halakakum min turâbin summe izâ entum beşerun tenteşirûn.",
       "meal": "Sizi topraktan yaratması O'nun varlığının belgelerindendir. Sonra hemen birer insan olup yeryüzüne yayılırsınız.",
       "ses": "030020"
      },
      {
       "ar": "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ",
       "tr": "Ve min âyâtihî en halaka lekum min enfusikum ezvâcen li teskunû ileyhâ ve ceale beynekum meveddeten ve rahmeh, inne fî zâlike le âyâtin li kavmin yetefekkerûn.",
       "meal": "İçinizden, kendileriyle huzura kavuşacağınız eşler yaratıp; aranızda muhabbet ve rahmet var etmesi, O'nun varlığının belgelerindendir. Bunlarda, düşünen millet için dersler vardır.",
       "ses": "030021"
      },
      {
       "ar": "وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِلْعَالِمِينَ",
       "tr": "Ve min âyâtihî halkus semâvâti vel ardı vahtilâfu elsinetikum ve elvânikum, inne fî zâlike le âyâtin lil âlimîn.",
       "meal": "Gökleri ve yeri yaratması, dillerinizin ve renklerinizin değişik olması, O'nun varlığının belgelerindendir. Doğrusu bunlarda, bilenler için dersler vardır.",
       "ses": "030022"
      },
      {
       "ar": "وَمِنْ آيَاتِهِ مَنَامُكُمْ بِاللَّيْلِ وَالنَّهَارِ وَابْتِغَاؤُكُمْ مِنْ فَضْلِهِ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَسْمَعُونَ",
       "tr": "Ve min âyâtihî menâmukum bil leyli ven nehâri vebtigâukum min fadlih, inne fî zâlike le âyâtin li kavmin yesmeûn.",
       "meal": "Geceleyin uyumanız, gündüz de lütfundan rızık aramanız O'nun varlığının belgelerindendir. Bunlarda kulak veren millet için dersler vardır.",
       "ses": "030023"
      },
      {
       "ar": "وَمِنْ آيَاتِهِ يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا وَيُنَزِّلُ مِنَ السَّمَاءِ مَاءً فَيُحْيِي بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَعْقِلُونَ",
       "tr": "Ve min âyâtihî yurîkumul berka havfen ve tamaan, ve yunezzilu mines semâi mâen fe yuhyî bihil arda ba'de mevtihâ, inne fî zâlike le âyâtin li kavmin ya'kılûn.",
       "meal": "Size korku ve ümit veren şimşeği göstermesi, gökten su indirip ölümünden sonra yeri onunla diriltmesi O'nun varlığının belgelerindendir. Bunlarda, düşünen millet için dersler vardır.",
       "ses": "030024"
      },
      {
       "ar": "وَمِنْ آيَاتِهِ أَنْ تَقُومَ السَّمَاءُ وَالْأَرْضُ بِأَمْرِهِ ۚ ثُمَّ إِذَا دَعَاكُمْ دَعْوَةً مِنَ الْأَرْضِ إِذَا أَنْتُمْ تَخْرُجُونَ",
       "tr": "Ve min âyâtihî en tekûmes semâu vel ardu bi emrih, summe izâ deâkum da'veten minel ardı izâ entum tahrucûn.",
       "meal": "Göğün ve yerin O'nun buyruğu ile ayakta durması O'nun varlığının belgelerindendir. Sonra sizi kabirlerinizden bir çağırmaya görsün, hemen çıkıverirsiniz.",
       "ses": "030025"
      },
      {
       "ar": "وَلَهُ مَنْ فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ كُلٌّ لَهُ قَانِتُونَ",
       "tr": "Ve lehu men fîs semâvâti vel ard, kullun lehu kânitûn.",
       "meal": "Göklerde ve yerde olanlar O'nundur; hepsi O'na boyun eğmiştir.",
       "ses": "030026"
      },
      {
       "ar": "وَهُوَ الَّذِي يَبْدَأُ الْخَلْقَ ثُمَّ يُعِيدُهُ وَهُوَ أَهْوَنُ عَلَيْهِ ۚ وَلَهُ الْمَثَلُ الْأَعْلَىٰ فِي السَّمَاوَاتِ وَالْأَرْضِ ۚ وَهُوَ الْعَزِيزُ الْحَكِيمُ",
       "tr": "Ve huvellezî yebdeul halka summe yuîduhu, ve huve ehvenu aleyh, ve lehul meselul a'lâ fîs semâvâti vel ard, ve huvel azîzul hakîm.",
       "meal": "Önce yaratan, ölümünden sonra tekrar dirilten O'dur. Bu, O'nun için daha kolaydır. Göklerde ve yerde olan en üstün sıfatlar O'nundur. O, güçlüdür, Hakim'dir.",
       "ses": "030027"
      }
     ],
     "tefsir": "Allah'ın varlığının delillerini sayar: insanın topraktan yaratılması, eşler arasında sevgi ve rahmet, dillerin ve renklerin farklılığı, gece uyku ve gündüz rızık arama, şimşek ve yağmur, göğün ve yerin ayakta durması. Önce yaratanın ve ölümden sonra tekrar diriltenin O olduğunu bildirir.",
     "akilda": "Eşler arasındaki sevgi ve rahmet de O’nun ayetlerindendir.",
     "kaynak": "Rûm Suresi 20-27. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Aile."
    },
    {
     "id": "lokman-12-19",
     "tur": "ayet",
     "sure": "Lokmân",
     "ayetler": "12-19",
     "ad": "Lokmân'ın Öğütleri",
     "konu": "Şirk koşmamak, anne babaya iyilik, namaz ve tevazu",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ ۚ وَمَنْ يَشْكُرْ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ ۖ وَمَنْ كَفَرَ فَإِنَّ اللَّهَ غَنِيٌّ حَمِيدٌ",
       "tr": "Ve lekad âteynâ lukmânel hikmete enişkur lillâh, ve men yeşkur fe innemâ yeşkuru li nefsih, ve men kefere fe innellâhe ganiyyun hamîd.",
       "meal": "And olsun ki, Lokman'a, Allah'a şükretmesi için hikmet verdik. Şükreden kimse ancak kendisi için şükretmiş olur. Nankörlük eden ise, bilsin ki, Allah her şeyden müstağnidir, övülmeğe layık olandır.",
       "ses": "031012"
      },
      {
       "ar": "وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ ۖ إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ",
       "tr": "Ve iz kâle lukmânu libnihî ve huve yaızuhu yâ buneyye lâ tuşrik billâh, inneş şirke le zulmun azîm.",
       "meal": "Lokman, oğluna öğüt vererek: \"Ey oğulcuğum! Allah'a eş koşma, doğrusu eş koşmak büyük zulümdür\" demişti.",
       "ses": "031013"
      },
      {
       "ar": "وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ وَفِصَالُهُ فِي عَامَيْنِ أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ",
       "tr": "Ve vassaynel insâne bi vâlideyh, hamelethu ummuhu vehnen alâ vehnin ve fisâluhu fî âmeyni enişkurlî ve li vâlideyk, ileyyel masîr.",
       "meal": "Biz insana, ana ve babasına karşı iyi davranmasını tavsiye etmişizdir. Annesi onu, güçsüzlükten güçsüzlüğe uğrayarak karnında taşımıştı. Çocuğun sütten kesilmesi iki yıl içinde olur. Bana ve ana babana şükret diye tavsiyede bulunmuşuzdur. Dönüş Bana'dır.",
       "ses": "031014"
      },
      {
       "ar": "وَإِنْ جَاهَدَاكَ عَلَىٰ أَنْ تُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا ۖ وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا ۖ وَاتَّبِعْ سَبِيلَ مَنْ أَنَابَ إِلَيَّ ۚ ثُمَّ إِلَيَّ مَرْجِعُكُمْ فَأُنَبِّئُكُمْ بِمَا كُنْتُمْ تَعْمَلُونَ",
       "tr": "Ve in câhedâke alâ en tuşrike bî mâ leyse leke bihî ilmun fe lâ tutı'humâ ve sâhibhumâ fîd dunyâ ma'rûfâ, vettebi' sebîle men enâbe ileyy, summe ileyye merciukum fe unebbiukum bi mâ kuntum ta'melûn.",
       "meal": "Ey insanoğlu! Ana baba, seni, körü körüne Bana ortak koşman için zorlarlarsa, onlara itaat etme; dünya işlerinde onlarla güzel geçin; Bana yönelen kimsenin yoluna uy; sonunda dönüşünüz Bana'dır. O zaman, yaptıklarınızı size bildiririm.",
       "ses": "031015"
      },
      {
       "ar": "يَا بُنَيَّ إِنَّهَا إِنْ تَكُ مِثْقَالَ حَبَّةٍ مِنْ خَرْدَلٍ فَتَكُنْ فِي صَخْرَةٍ أَوْ فِي السَّمَاوَاتِ أَوْ فِي الْأَرْضِ يَأْتِ بِهَا اللَّهُ ۚ إِنَّ اللَّهَ لَطِيفٌ خَبِيرٌ",
       "tr": "Yâ buneyye innehâ in teku miskâle habbetin min hardalin fe tekun fî sahretin ev fîs semâvâti ev fîl ardı ye'ti bihâllâh, innellâhe latîfun habîr.",
       "meal": "Lokman: Ey oğulcuğum! İşlediğin şey, bir hardal tanesi ağırlığınca olsa da, bir kayanın içinde veya göklerde yahut yerin derinliklerinde bulunsa, Allah onu getirip meydana kor. Doğrusu Allah Latif'tir, haberdardır.",
       "ses": "031016"
      },
      {
       "ar": "يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنْكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ",
       "tr": "Yâ buneyye ekımıs salâte ve'mur bil ma'rûfi venhe anil munkeri vasbir alâ mâ esâbek, inne zâlike min azmil umûr.",
       "meal": "Ey oğulcuğum! Namazı kıl, uygun olanı buyurup fenalığı önle, başına gelene sabret; doğrusu bunlar, azmedilmeğe değer işlerdir.",
       "ses": "031017"
      },
      {
       "ar": "وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ",
       "tr": "Ve lâ tusa'ir haddeke lin nâsi ve lâ temşi fîl ardı merahâ innellâhe lâ yuhıbbu kulle muhtâlin fehûr.",
       "meal": "İnsanları küçümseyip yüz çevirme, yeryüzünde böbürlenerek yürüme; Allah, kendini beğenip övünen hiç kimseyi şüphesiz ki sevmez.",
       "ses": "031018"
      },
      {
       "ar": "وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِنْ صَوْتِكَ ۚ إِنَّ أَنْكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ",
       "tr": "Vaksid fî meşyike vagdud min savtik, inne enkerel asvâti le savtul hamîr.",
       "meal": "Yürüyüşünde tabii ol; sesini kıs. Seslerin en çirkini şüphesiz merkeblerin sesidir.",
       "ses": "031019"
      }
     ],
     "tefsir": "Allah'ın Lokmân'a hikmet verdiğini ve onun oğluna verdiği öğütleri aktarır: Allah'a ortak koşma; namazı kıl, iyiliği emret, kötülükten alıkoy, başına gelene sabret; böbürlenme, yürüyüşünde ölçülü ol ve sesini kıs. Araya giren ayetlerde Allah insana anne babasına iyi davranmasını emreder.",
     "akilda": "Ortak koşma, namazı kıl, sabret, tevazu ile yürü.",
     "kaynak": "Lokmân Suresi 12-19. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Çocuk ve Din Eğitimi."
    },
    {
     "id": "ahzab-41-48",
     "tur": "ayet",
     "sure": "Ahzâb",
     "ayetler": "41-48",
     "ad": "Yâ Eyyühen-Nebiyyü İnnâ Erselnâke",
     "konu": "Allah'ı çok anmak; Peygamberimizin vasıfları",
     "nezaman": "Namazda zamm-ı sure olarak okunur. Mevlit ve kandillerde de okunur.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا",
       "tr": "Yâ eyyuhellezîne âmenûzkûrullâhe zikren kesîrâ.",
       "meal": "Ey inananlar! Allah'ı çok anın.",
       "ses": "033041"
      },
      {
       "ar": "وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا",
       "tr": "Ve sebbihûhu bukreten ve asîlâ.",
       "meal": "O'nu sabah akşam tesbih edin.",
       "ses": "033042"
      },
      {
       "ar": "هُوَ الَّذِي يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ لِيُخْرِجَكُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۚ وَكَانَ بِالْمُؤْمِنِينَ رَحِيمًا",
       "tr": "Huvellezî yusallî aleykum ve melâiketuhu li yuhricekum minez zulumâti ilen nûr, ve kâne bil mu'minîne rahîmâ.",
       "meal": "Karanlıklardan aydınlığa çıkarmak için size rahmet ve istiğfar eden Allah ve melekleridir. İnananlara merhamet eden O'dur.",
       "ses": "033043"
      },
      {
       "ar": "تَحِيَّتُهُمْ يَوْمَ يَلْقَوْنَهُ سَلَامٌ ۚ وَأَعَدَّ لَهُمْ أَجْرًا كَرِيمًا",
       "tr": "Tehiyyetuhum yevme yelkavnehu selâm, ve eadde lehum ecren kerîmâ.",
       "meal": "O'na kavuştukları gün müminlere yapılacak dirlik temennileri \"Selam\" demek olacaktır. Onlara cömertçe verilecek ecir hazırlamıştır.",
       "ses": "033044"
      },
      {
       "ar": "يَا أَيُّهَا النَّبِيُّ إِنَّا أَرْسَلْنَاكَ شَاهِدًا وَمُبَشِّرًا وَنَذِيرًا",
       "tr": "Yâ eyyuhen nebiyyu innâ erselnâke şâhiden ve mubeşşiren ve nezîrâ.",
       "meal": "Biz seni şahit, müjdeci, uyarıcı; Allah'ın izniyle O'na çağıran, nurlandıran bir ışık olarak göndermişizdir.",
       "ses": "033045",
       "grup": "45-46"
      },
      {
       "ar": "وَدَاعِيًا إِلَى اللَّهِ بِإِذْنِهِ وَسِرَاجًا مُنِيرًا",
       "tr": "Ve dâîyen ilâllâhi bi iznihî ve sirâcen munîrâ.",
       "meal": "",
       "ses": "033046"
      },
      {
       "ar": "وَبَشِّرِ الْمُؤْمِنِينَ بِأَنَّ لَهُمْ مِنَ اللَّهِ فَضْلًا كَبِيرًا",
       "tr": "Ve beşşiril mu'minîne bi enne lehum minallâhi fadlen kebîrâ.",
       "meal": "İnananlara, Rablerinden büyük bir lütuf olduğunu müjdele.",
       "ses": "033047"
      },
      {
       "ar": "وَلَا تُطِعِ الْكَافِرِينَ وَالْمُنَافِقِينَ وَدَعْ أَذَاهُمْ وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا",
       "tr": "Ve lâ tutııl kâfirîne vel munâfikîne veda'ezâhum ve tevekkel alâllâh, ve kefâ billâhi vekîlâ.",
       "meal": "İnkarcılara, ikiyüzlülere itaat etme; eziyetlerine aldırma; Allah'a güven, güvenilecek olarak Allah yeter.",
       "ses": "033048"
      }
     ],
     "tefsir": "Müminlere Allah'ı çok anmayı ve sabah akşam tesbih etmeyi emreder; Allah'ın ve meleklerinin onları karanlıklardan aydınlığa çıkarmak için rahmet ettiğini bildirir. Peygamberimizi şahit, müjdeci, uyarıcı, Allah'ın izniyle O'na çağıran ve aydınlatan bir ışık olarak tanıtır.",
     "akilda": "Allah’ı çok anın; Peygamberimiz yolu aydınlatan bir ışıktır.",
     "kaynak": "Ahzâb Suresi 41-48. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Son Peygamber Hz. Muhammed."
    },
    {
     "id": "yasin-1-12",
     "tur": "ayet",
     "sure": "Yâsîn",
     "ayetler": "1-12",
     "ad": "Yâsîn'in Başı",
     "konu": "Kur'an'a yemin; peygamberliğin teyidi",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "يس",
       "tr": "Yâ sîn.",
       "meal": "Ya, Sin.",
       "ses": "036001"
      },
      {
       "ar": "وَالْقُرْآنِ الْحَكِيمِ",
       "tr": "Vel kur'ânil hakîm.",
       "meal": "Kuran'ı Hakim'e and olsun ki, sen doğru yol üzere gönderilmiş peygamberlerdensin.",
       "ses": "036002",
       "grup": "2-4"
      },
      {
       "ar": "إِنَّكَ لَمِنَ الْمُرْسَلِينَ",
       "tr": "İnneke leminel murselîn.",
       "meal": "",
       "ses": "036003"
      },
      {
       "ar": "عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
       "tr": "Alâ sırâtın mustekîm.",
       "meal": "",
       "ses": "036004"
      },
      {
       "ar": "تَنْزِيلَ الْعَزِيزِ الرَّحِيمِ",
       "tr": "Tenzîlel azîzir rahîm.",
       "meal": "Bu, babaları uyarılmadığından gafil kalmış bir milleti uyarman için güçlü ve merhametli olan Allah'ın indirdiği Kuran'dır.",
       "ses": "036005",
       "grup": "5-6"
      },
      {
       "ar": "لِتُنْذِرَ قَوْمًا مَا أُنْذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ",
       "tr": "Li tunzire kavmen mâ unzire âbâuhum fe hum gâfilûn.",
       "meal": "",
       "ses": "036006"
      },
      {
       "ar": "لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ",
       "tr": "Lekad hakkal kavlu alâ ekserihim fe hum lâ yu'minûn.",
       "meal": "And olsun ki, hüküm çoğunun aleyhine gerçekleşmiştir, bunun için artık inanmazlar.",
       "ses": "036007"
      },
      {
       "ar": "إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُمْ مُقْمَحُونَ",
       "tr": "İnnâ cealnâ fî a'nâkıhim aglâlen fe hiye ilel ezkâni fe hum mukmehûn.",
       "meal": "Boyunlarına, çenelerine kadar varan demir halkalar geçirmişizdir, bunun için başları yukarı kalkıktır.",
       "ses": "036008"
      },
      {
       "ar": "وَجَعَلْنَا مِنْ بَيْنِ أَيْدِيهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ",
       "tr": "Ve cealnâ min beyni eydîhim sedden ve min halfihim sedden fe agşeynâhum fe hum lâ yubsırûn.",
       "meal": "Önlerine ve arkalarına sed çekmişizdir. Gözlerini perdelediğimizden artık göremezler.",
       "ses": "036009"
      },
      {
       "ar": "وَسَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
       "tr": "Ve sevâun aleyhim e enzertehum em lem tunzirhum lâ yu'minûn.",
       "meal": "Onları uyarsan da uyarmasan da birdir, inanmazlar.",
       "ses": "036010"
      },
      {
       "ar": "إِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ ۖ فَبَشِّرْهُ بِمَغْفِرَةٍ وَأَجْرٍ كَرِيمٍ",
       "tr": "İnnemâ tunziru menittebeaz zikre ve haşiyer rahmâne bil gayb, fe beşşirhu bi magfiretin ve ecrin kerîm.",
       "meal": "Sen ancak, Kuran'a uyan ve görmediği halde Rahman'dan korkan kimseyi uyarabilirsin. Artık o kimseyi, bağışlanma ve cömertçe verilecek bir ecirle müjdele.",
       "ses": "036011"
      },
      {
       "ar": "إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ ۚ وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُبِينٍ",
       "tr": "İnnâ nahnu nuhyil mevtâ ve nektubu mâ kaddemû ve âsârehum ve kulle şey'in ahsaynâhu fî imâmin mubîn.",
       "meal": "Şüphesiz ölüleri dirilten, işlediklerini ve eserlerini yazan Biziz; herşeyi, apaçık bir kitabda saymışızdır.",
       "ses": "036012"
      }
     ],
     "tefsir": "Hikmetli Kur'an'a yemin ederek Peygamberimizin doğru yol üzere gönderilmiş peygamberlerden olduğunu bildirir. Uyarıdan ancak Kur'an'a uyan ve görmediği hâlde Rahmân'dan korkan kimsenin yararlanacağını söyler. Ölüleri diriltenin, yapılanları ve geride bırakılan izleri yazanın Allah olduğunu haber verir.",
     "akilda": "Kur'an'a uyan ve Rahmân'dan korkan uyarıdan yararlanır; her iz yazılır.",
     "kaynak": "Yâsîn Suresi 1-12. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Din Görevlileri Mülakat Kaynakları (Yâsîn suresi)."
    },
    {
     "id": "yasin-77-83",
     "tur": "ayet",
     "sure": "Yâsîn",
     "ayetler": "77-83",
     "ad": "Evelem Yeral-İnsân / İnnemâ Emruhû",
     "konu": "Ölümden sonra diriliş; \"Ol\" deyince olması",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "أَوَلَمْ يَرَ الْإِنْسَانُ أَنَّا خَلَقْنَاهُ مِنْ نُطْفَةٍ فَإِذَا هُوَ خَصِيمٌ مُبِينٌ",
       "tr": "E ve lem yerel insânu ennâ halaknâhu min nutfetin fe iza huve hasîmun mubîn.",
       "meal": "İnsan kendisini bir nutfeden yarattığımızı görmez mi ki hemen apaçık bir hasım kesilir ve kendi yaratılışını unutur da; \"Çürümüş kemikleri kim yaratacak\" diyerek, Bize misal vermeye kalkar.",
       "ses": "036077",
       "grup": "77-78"
      },
      {
       "ar": "وَضَرَبَ لَنَا مَثَلًا وَنَسِيَ خَلْقَهُ ۖ قَالَ مَنْ يُحْيِي الْعِظَامَ وَهِيَ رَمِيمٌ",
       "tr": "Ve darebe lenâ meselen ve nesiye halkah, kâle men yuhyil izâme ve hiye remîm.",
       "meal": "",
       "ses": "036078"
      },
      {
       "ar": "قُلْ يُحْيِيهَا الَّذِي أَنْشَأَهَا أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ",
       "tr": "Kul yuhyîhellezî enşeehâ evvele merreh, ve huve bi kulli halkın alîm.",
       "meal": "De ki: Onları ilk defa yaratan diriltecektir. O, her türlü yaratmayı bilendir.",
       "ses": "036079"
      },
      {
       "ar": "الَّذِي جَعَلَ لَكُمْ مِنَ الشَّجَرِ الْأَخْضَرِ نَارًا فَإِذَا أَنْتُمْ مِنْهُ تُوقِدُونَ",
       "tr": "Ellezî ceale lekum mineş şeceril ahdarinâren fe izâ entum minhu tûkıdûn.",
       "meal": "Yaş ağaçtan size ateş çıkarandır. Ondan ateş yakarsınız.",
       "ses": "036080"
      },
      {
       "ar": "أَوَلَيْسَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِقَادِرٍ عَلَىٰ أَنْ يَخْلُقَ مِثْلَهُمْ ۚ بَلَىٰ وَهُوَ الْخَلَّاقُ الْعَلِيمُ",
       "tr": "E ve leysellezî halakas semâvâti vel arda bi kâdirin alâ en yahluka mislehum, belâ ve huvel hallâkul alîm.",
       "meal": "Gökleri ve yeri yaratan, kendilerinin benzerini yaratmaya kadir olmaz mı? Elbette olur; çünkü O, yaratan ve bilendir.",
       "ses": "036081"
      },
      {
       "ar": "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَنْ يَقُولَ لَهُ كُنْ فَيَكُونُ",
       "tr": "İnnemâ emruhû izâ erâde şey'en en yekûle lehu kun fe yekûn.",
       "meal": "Bir şeyi dilediği zaman, O'nun buyruğu sadece, o şeye \"Ol\" demektir, hemen olur.",
       "ses": "036082"
      },
      {
       "ar": "فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ",
       "tr": "Fe subhânellezî bi yedihî melekûtu kulli şey'in ve ileyhi turceûn.",
       "meal": "Her şeyin hükümranlığı elinde olan ve sizin de kendisine döneceğiniz Allah münezzehtir.",
       "ses": "036083"
      }
     ],
     "tefsir": "Bir damla sudan yaratılan insanın çürümüş kemikleri kimin dirilteceğini sormasına cevap verir: onları ilk defa yaratan diriltecektir. Gökleri ve yeri yaratanın onların benzerini yaratmaya da kadir olduğunu bildirir. Allah bir şeyi dilediğinde ona ol der, o da hemen oluverir.",
     "akilda": "İlk defa yaratan tekrar diriltir; O ol der, olur.",
     "kaynak": "Yâsîn Suresi 77-83. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Ölüm ve Diriliş."
    },
    {
     "id": "mumin-7-9",
     "tur": "ayet",
     "sure": "Mü’min",
     "ayetler": "7-9",
     "ad": "Ellezîne Yahmilûnel-Arş",
     "konu": "Arşı taşıyan meleklerin müminlere duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "الَّذِينَ يَحْمِلُونَ الْعَرْشَ وَمَنْ حَوْلَهُ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ وَيُؤْمِنُونَ بِهِ وَيَسْتَغْفِرُونَ لِلَّذِينَ آمَنُوا رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ",
       "tr": "Ellezîne yahmilûnel arşa ve men havlehu yusebbihûne bi hamdi rabbihim ve yu'minûne bihî ve yestagfirûne lillezîne âmenû, rabbenâ vesi'te kulle şey'in rahmeten ve ilmen fagfir lillezîne tâbû vettebeû sebîleke vekıhim azâbel cahîm.",
       "meal": "Arşı yüklenen ve çevresinde bulunanlar, Rablerini överek tesbih ederler; O'na inanırlar. Müminler için: \"Rabbimiz! İlmin ve rahmetin herşeyi içine almıştır. Tevbe edip Senin yoluna uyanları bağışla; onları cehennemin azabından koru\" diye bağışlanma dilerler.",
       "ses": "040007"
      },
      {
       "ar": "رَبَّنَا وَأَدْخِلْهُمْ جَنَّاتِ عَدْنٍ الَّتِي وَعَدْتَهُمْ وَمَنْ صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ ۚ إِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ",
       "tr": "Rabbenâ ve edhilhum cennâti adninilletî vaadtehum ve men salaha min âbâihim ve ezvâcihim ve zurriyyâtihim inneke entel azîzul hakîm.",
       "meal": "Rabbimiz! Müminleri ve babalarından, eşlerinden, soylarından iyi olanları, kendilerine söz verdiğin Adn cennetlerine koy; şüphesiz güçlü olan, Hakim olan ancak Sensin.",
       "ses": "040008"
      },
      {
       "ar": "وَقِهِمُ السَّيِّئَاتِ ۚ وَمَنْ تَقِ السَّيِّئَاتِ يَوْمَئِذٍ فَقَدْ رَحِمْتَهُ ۚ وَذَٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ",
       "tr": "Vekıhimus seyyiât, ve men tekıs seyyiâti yevme izin fe kad rahimteh ve zâlike huvel fevzul azîm.",
       "meal": "Onları kötülüklerden koru! O gün kötülüklerden kimi korursan, ona şüphesiz rahmet etmiş olursun. Bu büyük kurtuluştur.",
       "ses": "040009"
      }
     ],
     "tefsir": "Arşı taşıyan ve çevresindeki meleklerin Rablerini hamd ile tesbih ettiğini ve müminler için dua ettiğini bildirir. Melekler, tevbe edip Allah'ın yoluna uyanların bağışlanmasını, onların ve iyi olan yakınlarının Adn cennetlerine konmasını ve kötülüklerden korunmasını dilerler.",
     "akilda": "Tevbe edip Allah’ın yoluna uyan müminler için melekler dua eder.",
     "kaynak": "Mü’min Suresi 7-9. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler)."
    },
    {
     "id": "ahkaf-13-16",
     "tur": "ayet",
     "sure": "Ahkāf",
     "ayetler": "13-16",
     "ad": "Rabbi Evzi'nî",
     "konu": "İstikamet; anne babaya iyilik ve şükür duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
       "tr": "İnnellezîne kâlû rabbunallâhu summestekâmû fe lâ havfun aleyhim ve lâ hum yahzenûn.",
       "meal": "Doğrusu, \"Rabbimiz Allah'tır\" deyip, sonra da dosdoğru gidenlere korku yoktur, onlar üzülmeyeceklerdir.",
       "ses": "046013"
      },
      {
       "ar": "أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ خَالِدِينَ فِيهَا جَزَاءً بِمَا كَانُوا يَعْمَلُونَ",
       "tr": "Ulâike ashâbul cenneti hâlidîne fîhâ, cezâen bimâ kânû ya'melûn.",
       "meal": "İşte onlar, cennetliklerdir; işlediklerine karşılık olarak, içinde temelli kalacaklardır.",
       "ses": "046014"
      },
      {
       "ar": "وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ إِحْسَانًا ۖ حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا ۖ وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا ۚ حَتَّىٰ إِذَا بَلَغَ أَشُدَّهُ وَبَلَغَ أَرْبَعِينَ سَنَةً قَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ",
       "tr": "Ve vassaynel insâne bi vâlideyhi ihsânâ, hamelethu ummuhu kurhen ve vadaathu kurhâ, ve hamluhu ve fisâluhu selâsûne şehrâ, hattâ izâ belega eşuddehu ve belega erbaîne seneten kâle rabbi evzı'nî en eşkure ni'metekelletî en'amte aleyye ve alâ vâlideyye ve en a'mele sâlihan terdâhu ve aslıh lî fî zurriyyetî, innî tubtu ileyke ve innî minel muslimîn.",
       "meal": "Biz insana, anne ve babasına karşı iyi davranmasını tavsiye etmişizdir; zira annesi, onu, karnında, zorluğa uğrayarak taşımış; onu güçlükle doğurmuştur. Taşınması ve sütten kesilmesi otuz ay sürer. Sonunda erginlik çağına erince ve kırk yaşına varınca: \"Rabbim! Bana ve anne babama verdiğin nimete şükretmemi ve benim hoşnut olacağın yararlı bir işi yapmamı sağla; bana verdiğin gibi soyuma da salah ver; doğrusu Sana yöneldim, ben, kendini Sana verenlerdenim\" demesi gerekir.",
       "ses": "046015"
      },
      {
       "ar": "أُولَٰئِكَ الَّذِينَ نَتَقَبَّلُ عَنْهُمْ أَحْسَنَ مَا عَمِلُوا وَنَتَجَاوَزُ عَنْ سَيِّئَاتِهِمْ فِي أَصْحَابِ الْجَنَّةِ ۖ وَعْدَ الصِّدْقِ الَّذِي كَانُوا يُوعَدُونَ",
       "tr": "Ulâikellezîne netekabbelu anhum ahsene mâ amilû ve netecâvezu an seyyiâtihim fî ashâbil cenneh, va'des sıdkıllezî kânû yûadûn.",
       "meal": "İşte, işlediklerini en güzel şekilde kabul ettiğimiz ve kötülüklerini geçtiğimiz bu kimseler, cennetlikler içindedirler. Bu, verilen doğru bir sözdür.",
       "ses": "046016"
      }
     ],
     "tefsir": "Rabbimiz Allah'tır deyip dosdoğru gidenlere korku olmadığını ve onların cennetlik olduğunu bildirir. İnsana anne babasına iyilik etmesini emreder; annenin onu zorlukla taşıdığını ve doğurduğunu hatırlatır. Olgunluk çağına eren insanın nimete şükür, salih amel ve iyi bir nesil için ettiği duayı öğretir.",
     "akilda": "Anne babana iyilik et; nimete şükretmeyi Rabbinden iste.",
     "kaynak": "Ahkāf Suresi 13-16. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Anne-Babaya İyilik."
    },
    {
     "id": "hucurat-10-13",
     "tur": "ayet",
     "sure": "Hucurât",
     "ayetler": "10-13",
     "ad": "İnnemel-Mü'minûne İhvetün",
     "konu": "Kardeşlik; alay, gıybet ve suizan yasağı; takva",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ",
       "tr": "İnnemel mû'minûne ihvetun fe aslihû beyne ehaveykum vettekûllâhe leallekum turhamûn.",
       "meal": "Şüphesiz müminler birbiri ile kardeştirler; öyle ise dargın olan kardeşlerinizin arasını düzeltin; Allah'tan sakının ki size acısın.",
       "ses": "049010"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِنْ قَوْمٍ عَسَىٰ أَنْ يَكُونُوا خَيْرًا مِنْهُمْ وَلَا نِسَاءٌ مِنْ نِسَاءٍ عَسَىٰ أَنْ يَكُنَّ خَيْرًا مِنْهُنَّ ۖ وَلَا تَلْمِزُوا أَنْفُسَكُمْ وَلَا تَنَابَزُوا بِالْأَلْقَابِ ۖ بِئْسَ الِاسْمُ الْفُسُوقُ بَعْدَ الْإِيمَانِ ۚ وَمَنْ لَمْ يَتُبْ فَأُولَٰئِكَ هُمُ الظَّالِمُونَ",
       "tr": "Yâ eyyuhellezîne âmenû lâ yeshar kavmun min kavmin asâ en yekûnû hayren minhum ve lâ nisâun min nisâin asâ en yekunne hayren minhunn, ve lâ telmizû enfusekum ve lâ tenâbezû bil elkâb, bi'sel ismul fusûku ba'del îmân, ve men lem yetub, fe ulâike humuz zâlimûn.",
       "meal": "Ey inananlar! Bir topluluk bir diğerini alaya almasın, belki de onlar kendilerinden daha iyidirler. Kadınlar da başka kadınları alaya almasınlar, belki onlar kendilerinden daha iyidirler. Kendi kendinizi ayıplamayın; birbirinizi kötü lakaplarla çağırmayın; inandıktan sonra yoldan çıkmış olmak ne kötü bir addır. Tevbe etmeyenler, işte onlar zalimlerdir.",
       "ses": "049011"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ ۖ وَلَا تَجَسَّسُوا وَلَا يَغْتَبْ بَعْضُكُمْ بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَنْ يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ ۚ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ تَوَّابٌ رَحِيمٌ",
       "tr": "Yâ eyyuhellezîne âmenûctenibû kesîran minez zanni, inne ba'daz zanni ism, ve lâ tecessesû ve lâ yagteb ba'dukum ba'dâ, e yuhıbbu ehadukum en ye'kule lahme ahîhi meyten fe kerihtumûh, vettekullâh, innallâhe tevvâbun rahîm.",
       "meal": "Ey inananlar! Zannın çoğundan sakının, zira zannın bir kısmı günahtır. Birbirinizin suçunu araştırmayın; kimse kimseyi çekiştirmesin; hangi biriniz ölü kardeşinin etini yemekten hoşlanır? Ondan tiksinirsiniz; Allah'tan sakının, şüphesiz Allah tevbeleri daima kabul edendir, acıyandır.",
       "ses": "049012"
      },
      {
       "ar": "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ ۚ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ",
       "tr": "Yâ eyyuhen nâsu innâ halaknâkum min zekerin ve unsâ ve cealnâkum şuûben ve kabâile li teârefû, inne ekremekum indallâhi etkâkum, innallâhe alîmun habîr.",
       "meal": "Ey insanlar! Doğrusu Biz sizleri bir erkekle bir dişiden yarattık. Sizi milletler ve kabileler haline koyduk ki birbirinizi kolayca tanıyasınız. Şüphesiz, Allah katında en değerliniz, O'na karşı gelmekten en çok sakınanızdır. Allah bilendir, haberdardır.",
       "ses": "049013"
      }
     ],
     "tefsir": "Müminlerin kardeş olduğunu ve aralarını düzeltmeyi emreder. Alay etmeyi, birbirini ayıplamayı ve kötü lakap takmayı, zannın çoğunu, birbirinin kusurunu araştırmayı ve gıybeti yasaklar. İnsanların tanışsınlar diye milletler ve kabileler hâlinde yaratıldığını, Allah katında en değerlinin O'na karşı gelmekten en çok sakınan olduğunu bildirir.",
     "akilda": "Müminler kardeştir; Allah katında üstünlük takva iledir.",
     "kaynak": "Hucurât Suresi 10-13. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Din Görevlileri Mülakat Kaynakları (Hucurât suresi)."
    },
    {
     "id": "rahman-1-13",
     "tur": "ayet",
     "sure": "Rahmân",
     "ayetler": "1-13",
     "ad": "Errahmân",
     "konu": "Kur'an'ı öğreten Rahmân; nimetler",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "الرَّحْمَٰنُ",
       "tr": "Er rahmân.",
       "meal": "Rahman olan Allah Kuran'ı öğretti.",
       "ses": "055001",
       "grup": "1-2"
      },
      {
       "ar": "عَلَّمَ الْقُرْآنَ",
       "tr": "Allemel kur'ân.",
       "meal": "",
       "ses": "055002"
      },
      {
       "ar": "خَلَقَ الْإِنْسَانَ",
       "tr": "Halakal insân.",
       "meal": "İnsanı yarattı, ona konuşmayı öğretti.",
       "ses": "055003",
       "grup": "3-4"
      },
      {
       "ar": "عَلَّمَهُ الْبَيَانَ",
       "tr": "Allemehul beyân.",
       "meal": "",
       "ses": "055004"
      },
      {
       "ar": "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ",
       "tr": "Eş şemsu vel kameru bi husbân.",
       "meal": "Güneş ve ayın hareketleri bir hesaba göredir.",
       "ses": "055005"
      },
      {
       "ar": "وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ",
       "tr": "Ven necmu veş şeceru yescudân.",
       "meal": "Bitkiler ve ağaçlar O'nun buyruğuna boyun eğerler.",
       "ses": "055006"
      },
      {
       "ar": "وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ",
       "tr": "Ves semâe refeahâ ve vedaal mîzân.",
       "meal": "O, göğü yükseltmiştir; tartıyı koymuştur.",
       "ses": "055007"
      },
      {
       "ar": "أَلَّا تَطْغَوْا فِي الْمِيزَانِ",
       "tr": "Ellâ tatgav fîl mîzân.",
       "meal": "Artık tartıda tecavüz etmeyin.",
       "ses": "055008"
      },
      {
       "ar": "وَأَقِيمُوا الْوَزْنَ بِالْقِسْطِ وَلَا تُخْسِرُوا الْمِيزَانَ",
       "tr": "Ve ekîmul vezne bil kıstı ve lâ tuhsırûl mîzân.",
       "meal": "Tartmayı doğru yapın, tartıyı eksik tutmayın.",
       "ses": "055009"
      },
      {
       "ar": "وَالْأَرْضَ وَضَعَهَا لِلْأَنَامِ",
       "tr": "Vel arda vedaahâ lil enâm.",
       "meal": "Allah, yeri yaratıkları için meydana getirmiştir.",
       "ses": "055010"
      },
      {
       "ar": "فِيهَا فَاكِهَةٌ وَالنَّخْلُ ذَاتُ الْأَكْمَامِ",
       "tr": "Fîhâ fâkihetun vennahlu zâtul ekmâm.",
       "meal": "Orada meyveler, salkımlı hurma ağaçları, kabuklu taneler, güzel kokulu otlar vardır.",
       "ses": "055011",
       "grup": "11-12"
      },
      {
       "ar": "وَالْحَبُّ ذُو الْعَصْفِ وَالرَّيْحَانُ",
       "tr": "Vel habbu zul asfi ver reyhân.",
       "meal": "",
       "ses": "055012"
      },
      {
       "ar": "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
       "tr": "Fe bi eyyi âlâi rabbikumâ tukezzibân.",
       "meal": "Ey insanlar ve cinler! Öyleyken, Rabbinizin nimetlerinden hangisini yalanlarsınız.",
       "ses": "055013"
      }
     ],
     "tefsir": "Kur'an'ı öğretenin, insanı yaratıp ona konuşmayı öğretenin Rahmân olduğunu bildirir. Güneşin ve ayın bir hesaba göre hareket ettiğini, göğün yükseltilip ölçünün konduğunu anlatır ve tartıda haksızlığı yasaklar. Yeryüzündeki nimetleri saydıktan sonra, Rabbin nimetlerinden hangisinin yalanlanabileceğini sorar.",
     "akilda": "Rabbinin hangi nimetini yalanlayabilirsin?",
     "kaynak": "Rahmân Suresi 1-13. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler) (1-25. ayetler)."
    },
    {
     "id": "hadid-20-21",
     "tur": "ayet",
     "sure": "Hadîd",
     "ayetler": "20-21",
     "ad": "İ'lemû Ennemel-Hayâtüd-Dünyâ",
     "konu": "Dünya hayatının misali; mağfirete koşmak",
     "nezaman": "Namazda zamm-ı sure olarak okunur. İki uzun ayettir.",
     "satirlar": [
      {
       "ar": "اعْلَمُوا أَنَّمَا الْحَيَاةُ الدُّنْيَا لَعِبٌ وَلَهْوٌ وَزِينَةٌ وَتَفَاخُرٌ بَيْنَكُمْ وَتَكَاثُرٌ فِي الْأَمْوَالِ وَالْأَوْلَادِ ۖ كَمَثَلِ غَيْثٍ أَعْجَبَ الْكُفَّارَ نَبَاتُهُ ثُمَّ يَهِيجُ فَتَرَاهُ مُصْفَرًّا ثُمَّ يَكُونُ حُطَامًا ۖ وَفِي الْآخِرَةِ عَذَابٌ شَدِيدٌ وَمَغْفِرَةٌ مِنَ اللَّهِ وَرِضْوَانٌ ۚ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ",
       "tr": "İ'lemû ennemel hayâtud dunyâ leibun ve lehvun ve zînetun ve tefâhurun beynekum ve tekâsurun fîl emvâli vel evlâd, ke meseli gaysin a'cebel kuffâre nebâtuhu summe yehîcu fe terâhu musferren summe yekûnu hutâmâ, ve fîl âhıreti azâbun şedîdun ve magfiretun minallâhi ve rıdvân, ve mel hayâtud dunyâ illâ metâul gurûr.",
       "meal": "Bilin ki, dünya hayatı oyun, oyalanma, süslenme, aranızda övünme ve daha çok mal ve çocuk sahibi olmaktan ibarettir. Bu, yağmurun bitirdiği, ekicilerin de hoşuna giden bir bitkiye benzer; sonra kurur, sapsarı olduğu görülür, sonra çerçöp olur. Ahirette çetin azap da vardır. Allah'ın hoşnudluğu ve bağışlaması da vardır; dünya hayatı ise sadece aldatıcı bir geçinmedir.",
       "ses": "057020"
      },
      {
       "ar": "سَابِقُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا كَعَرْضِ السَّمَاءِ وَالْأَرْضِ أُعِدَّتْ لِلَّذِينَ آمَنُوا بِاللَّهِ وَرُسُلِهِ ۚ ذَٰلِكَ فَضْلُ اللَّهِ يُؤْتِيهِ مَنْ يَشَاءُ ۚ وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ",
       "tr": "Sâbikû ilâ magfiretin min rabbikum ve cennetin arduhâ keardıs semâi vel ardı uıddet lillezîne âmenû billâhi ve rusulih, zâlike fadlullâhi yû'tîhi men yeşâu, vallâhu zûl fadlil azîm.",
       "meal": "Ey İnsanlar! Rabbiniz tarafından bağışlanmaya, Allah'a ve Peygamberine inananlar için hazırlanmış, genişliği yerle göğün genişliği kadar olan cennete koşusun; bu Allah'ın dilediğine verdiği lütfudur. Allah, büyük lütuf sahibidir.",
       "ses": "057021"
      }
     ],
     "tefsir": "Dünya hayatının oyun, oyalanma, süs, övünme ve mal ile çocukta çoğalma yarışından ibaret olduğunu; yağmurla yeşerip sonra kuruyan bitkiye benzediğini anlatır. Rabbin bağışlamasına ve genişliği gökle yer kadar olan cennete koşmaya çağırır.",
     "akilda": "Dünya geçer; bağışlanmaya ve cennete koş.",
     "kaynak": "Hadîd Suresi 20-21. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Dünya Hayatı."
    },
    {
     "id": "saf-10-14",
     "tur": "ayet",
     "sure": "Saf",
     "ayetler": "10-14",
     "ad": "Hel Edüllüküm Alâ Ticâratin",
     "konu": "Azaptan kurtaran ticaret: iman ve gayret",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا هَلْ أَدُلُّكُمْ عَلَىٰ تِجَارَةٍ تُنْجِيكُمْ مِنْ عَذَابٍ أَلِيمٍ",
       "tr": "Yâ eyyuhellezîne âmenû hel edullukum alâ ticâretin tuncîkum min azâbin elîm.",
       "meal": "Ey inananlar! Sizi can yakıcı bir azabdan kurtaracak, kazançlı bir yolu size göstereyim mi.",
       "ses": "061010"
      },
      {
       "ar": "تُؤْمِنُونَ بِاللَّهِ وَرَسُولِهِ وَتُجَاهِدُونَ فِي سَبِيلِ اللَّهِ بِأَمْوَالِكُمْ وَأَنْفُسِكُمْ ۚ ذَٰلِكُمْ خَيْرٌ لَكُمْ إِنْ كُنْتُمْ تَعْلَمُونَ",
       "tr": "Tû'minûne billâhi ve resûlihî ve tucâhidûne fî sebîlillâhi bi emvâlikum ve enfusikum, zâlikum hayrun lekum in kuntum ta'lemûn.",
       "meal": "Allah'a ve Peygamberine inanırsınız; Allah yolunda canlarınızla, mallarınızla cihat edersiniz; bilseniz, bu sizin için en iyi yoldur.",
       "ses": "061011"
      },
      {
       "ar": "يَغْفِرْ لَكُمْ ذُنُوبَكُمْ وَيُدْخِلْكُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ وَمَسَاكِنَ طَيِّبَةً فِي جَنَّاتِ عَدْنٍ ۚ ذَٰلِكَ الْفَوْزُ الْعَظِيمُ",
       "tr": "Yagfir lekum zunûbekum ve yudhılkum cennâtin tecrî min tahtihel enhâru ve mesâkine tayyibeten fî cennâti adn, zâlikel fevzul azîm.",
       "meal": "Böyle yaparsanız, Allah günahlarınızı size bağışlar, sizi, içlerinden ırmaklar akan cennetlere, Adn cennetlerinde hoş yerlere koyar. Büyük kurtuluş budur.",
       "ses": "061012"
      },
      {
       "ar": "وَأُخْرَىٰ تُحِبُّونَهَا ۖ نَصْرٌ مِنَ اللَّهِ وَفَتْحٌ قَرِيبٌ ۗ وَبَشِّرِ الْمُؤْمِنِينَ",
       "tr": "Ve uhrâ tuhıbbûnehâ, nasrun minallâhi ve fethun karîb, ve beşşiril mû'minîn.",
       "meal": "Bundan başka, sevdiğiniz bir şey daha: Allah katından bir yardım ve yakın bir zafer vardır. İnananlara müjde ver.",
       "ses": "061013"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا أَنْصَارَ اللَّهِ كَمَا قَالَ عِيسَى ابْنُ مَرْيَمَ لِلْحَوَارِيِّينَ مَنْ أَنْصَارِي إِلَى اللَّهِ ۖ قَالَ الْحَوَارِيُّونَ نَحْنُ أَنْصَارُ اللَّهِ ۖ فَآمَنَتْ طَائِفَةٌ مِنْ بَنِي إِسْرَائِيلَ وَكَفَرَتْ طَائِفَةٌ ۖ فَأَيَّدْنَا الَّذِينَ آمَنُوا عَلَىٰ عَدُوِّهِمْ فَأَصْبَحُوا ظَاهِرِينَ",
       "tr": "Yâ eyyuhellezîne âmenû kûnû ensârallâhi kemâ kâle îsebnu meryeme lil havâriyyîne men ensârî ilâllâh, kâlel havâriyûne nahnu ensârullâh, fe âmenet tâifetun min benî isrâîle ve keferet tâifeh, fe eyyednellezîne âmenû alâ aduvvihim fe asbehû zâhirîn.",
       "meal": "Ey inananlar! Allah'ın dininin yardımcıları olun. Nitekim, Meryem oğlu İsa, Havarilere: \"Allah'a giden yolda yardımcılarım kimlerdir?\" deyince, Havariler: \"Allah'ın dininin yardımcıları biziz\" demişlerdi. İsrailoğullarının bir takımı böylece inanmış, bir takımı da inkar etmişti; ama Biz, inananları düşmanlarına karşı destekledik de üstün geldiler.",
       "ses": "061014"
      }
     ],
     "tefsir": "Müminlere can yakıcı azaptan kurtaracak kazançlı bir ticareti haber verir: Allah'a ve Peygamberine iman etmek, Allah yolunda malla ve canla çalışmak. Bunun karşılığının günahların bağışlanması, cennet ve yakın bir yardım olduğunu bildirir. Havarilerin Hz. İsa'ya dediği gibi Allah'ın dininin yardımcıları olmaya çağırır.",
     "akilda": "En kazançlı ticaret, iman ve Allah yolunda gayrettir.",
     "kaynak": "Saf Suresi 10-14. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Allah İçin Yaşamak."
    },
    {
     "id": "tahrim-6-8",
     "tur": "ayet",
     "sure": "Tahrîm",
     "ayetler": "6-8",
     "ad": "Tevbeten Nasûhâ",
     "konu": "Aileyi ateşten korumak; samimi tevbe",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ",
       "tr": "Yâ eyyuhellezîne âmenû kû enfusekum ve ehlîkum nâren vakûduhân nâsu vel hicâretu aleyhâ melâiketun gılâzun şidâdun lâ ya'sûnallâhe mâ emerehum ve yef'alûne mâ yu'merûne.",
       "meal": "Ey inananlar! Kendinizi ve çoluk çocuğunuzu cehennem ateşinden koruyun; onun yakıtı, insanlar ve taşlardır; görevlileri, Allah'ın kendilerine verdiği emirlere baş kaldırmayan, kendilerine buyrulanları yerine getiren pek haşin meleklerdir.",
       "ses": "066006"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ كَفَرُوا لَا تَعْتَذِرُوا الْيَوْمَ ۖ إِنَّمَا تُجْزَوْنَ مَا كُنْتُمْ تَعْمَلُونَ",
       "tr": "Yâ eyyuhellezîne keferû lâ ta'tezirûl yevm, innemâ tuczevne mâ kuntum ta'melûn.",
       "meal": "Ey inkar edenler! Bugün özür beyan etmeyin, ancak işlediklerinizin karşılığını görmektesiniz denir.",
       "ses": "066007"
      },
      {
       "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَصُوحًا عَسَىٰ رَبُّكُمْ أَنْ يُكَفِّرَ عَنْكُمْ سَيِّئَاتِكُمْ وَيُدْخِلَكُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ يَوْمَ لَا يُخْزِي اللَّهُ النَّبِيَّ وَالَّذِينَ آمَنُوا مَعَهُ ۖ نُورُهُمْ يَسْعَىٰ بَيْنَ أَيْدِيهِمْ وَبِأَيْمَانِهِمْ يَقُولُونَ رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
       "tr": "Yâ eyyuhellezîne âmenû tûbû ilâllâhi tevbeten nasûhan asâ rabbukum en yukeffire ankum seyyiâtikum ve yudhilekum cennâtin tecrî min tahtihel enhâru, yevme lâ yuhzîllâhun nebiyye vellezîne âmenû meah, nûruhum yes'â beyne eydîhim ve bi eymânihim yekûlûne rabbenâ etmim lenâ nûrenâ vagfir lenâ, inneke alâ kulli şey'in kadîr.",
       "meal": "Ey inananlar! Yürekten tevbe ederek Allah'a dönün ki, Rabbiniz kötülüklerinizi örtsün, sizi, içlerinden ırmaklar akan cennetlere koysun. Allah'ın Peygamberini ve onunla beraber olan müminleri utandırmayacağı o gün, ışıkları önlerinde ve defterleri sağlarından verilmiş olarak yürürler ve: \"Rabbimiz! Işığımızı tamamla, bizi bağışla, doğrusu Sen herşeye Kadir'sin\" derler.",
       "ses": "066008"
      }
     ],
     "tefsir": "Müminlere kendilerini ve ailelerini yakıtı insanlar ve taşlar olan ateşten korumalarını emreder. Yürekten bir tevbe ile Allah'a dönmeye çağırır; Rablerinin kötülüklerini örteceğini ve onları cennete koyacağını bildirir. Müminlerin nurlarının önlerinde koştuğu ve nurlarının tamamlanması için dua ettikleri günü anlatır.",
     "akilda": "Kendini ve aileni koru; yürekten tevbe ile Allah’a dön.",
     "kaynak": "Tahrîm Suresi 6-8. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler), Tevbe."
    },
    {
     "id": "zumer-73-75",
     "tur": "ayet",
     "sure": "Zümer",
     "ayetler": "73-75",
     "ad": "Ve Sîkallezînettekav",
     "konu": "Takva sahiplerinin bölük bölük cennete götürülmesi",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا ۖ حَتَّىٰ إِذَا جَاءُوهَا وَفُتِحَتْ أَبْوَابُهَا وَقَالَ لَهُمْ خَزَنَتُهَا سَلَامٌ عَلَيْكُمْ طِبْتُمْ فَادْخُلُوهَا خَالِدِينَ",
       "tr": "Vesîkallezînettekav rabbehum ilel cenneti zumerâ, hattâ izâ câuhâ ve futihat ebvâbuhâ ve kâle lehum hazenetuhâ selâmun aleykum tıbtum fedhulûhâ hâlidîn.",
       "meal": "Rablerine karşı gelmekten sakınanlar, bölük bölük cennete götürülürler. Oraya varıp da kapıları açıldığında, bekçileri onlara: \"Selam size, hoş geldiniz! Temelli olarak buraya girin\" derler.",
       "ses": "039073"
      },
      {
       "ar": "وَقَالُوا الْحَمْدُ لِلَّهِ الَّذِي صَدَقَنَا وَعْدَهُ وَأَوْرَثَنَا الْأَرْضَ نَتَبَوَّأُ مِنَ الْجَنَّةِ حَيْثُ نَشَاءُ ۖ فَنِعْمَ أَجْرُ الْعَامِلِينَ",
       "tr": "Ve kâlûl hamdu lillâhillezî sadakanâ va'dehu ve evresenel arda netebevveu minel cenneti haysu neşâ, fe ni'me ecrul âmilîn.",
       "meal": "Onlar: \"Bize verdiği sözde duran ve bizi bu yere varis kılan Allah'a hamdolsun. Cennette istediğimiz yerde oturabiliriz. Yararlı iş işleyenlerin ecri ne güzelmiş!\" derler.",
       "ses": "039074"
      },
      {
       "ar": "وَتَرَى الْمَلَائِكَةَ حَافِّينَ مِنْ حَوْلِ الْعَرْشِ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ ۖ وَقُضِيَ بَيْنَهُمْ بِالْحَقِّ وَقِيلَ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
       "tr": "Ve terel melâikete hâffîne min havlil arşı yusebbihûne bi hamdi rabbihim, ve kudıye beynehum bil hakkı ve kîlel hamdu lillâhi rabbil âlemîn.",
       "meal": "Melekleri, arşın etrafını çevirmiş oldukları halde, Rablerini hamd ile överken görürsün. Artık insanların aralarında adaletle hüküm olunmuştur. \"Övgü, Alemlerin Rabbi olan Allah içindir\" denir.",
       "ses": "039075"
      }
     ],
     "tefsir": "Rablerine karşı gelmekten sakınanların bölük bölük cennete götürüldüğünü ve bekçilerinin onları selâm ile karşıladığını anlatır. Cennettekiler, sözünü yerine getiren Allah'a hamdeder. Meleklerin arşın çevresinde Rablerini hamd ile tesbih ettiği ve hamdin âlemlerin Rabbi Allah'a mahsus olduğunun söylendiği bildirilir.",
     "akilda": "Sakınanlar cennete selâm ile karşılanır; hamd Allah’adır.",
     "kaynak": "Zümer Suresi 73-75. ayetler (meal: Diyanet İşleri Başkanlığı). DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler) (71-75. ayetler)."
    },
    {
     "id": "zumer-53-55",
     "tur": "ayet",
     "sure": "Zümer",
     "ayetler": "53-55",
     "ad": "Kul Yâ İbâdiyellezîne Esrefû",
     "konu": "Allah'ın rahmetinden ümit kesmemek; tevbe",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "satirlar": [
      {
       "ar": "۞ قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ",
       "tr": "Kul yâ ıbâdiyellezîne esrefû alâ enfusihim lâ taknetû min rahmetillâh, innallâhe yagfiruz zunûbe cemîâ, innehu huvel gafûrur rahîm.",
       "meal": "De ki: Ey kendilerine kötülük edip aşırı giden kullarım! Allah'ın rahmetinden umudunuzu kesmeyin. Doğrusu Allah günahların hepsini bağışlar. Çünkü O, bağışlayandır, merhametlidir.",
       "ses": "039053"
      },
      {
       "ar": "وَأَنِيبُوا إِلَىٰ رَبِّكُمْ وَأَسْلِمُوا لَهُ مِنْ قَبْلِ أَنْ يَأْتِيَكُمُ الْعَذَابُ ثُمَّ لَا تُنْصَرُونَ",
       "tr": "Ve enîbû ilâ rabbikum ve eslimû lehu min kabli en ye'tiyekumul azâbu summe lâ tunsarûn.",
       "meal": "Rabbinize yönelin. Azap size gelmeden önce O'na teslim olun; sonra yardım görmezsiniz.",
       "ses": "039054"
      },
      {
       "ar": "وَاتَّبِعُوا أَحْسَنَ مَا أُنْزِلَ إِلَيْكُمْ مِنْ رَبِّكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَكُمُ الْعَذَابُ بَغْتَةً وَأَنْتُمْ لَا تَشْعُرُونَ",
       "tr": "Vettebiû ahsene mâ unzile ileykum min rabbikum min kabli en ye'tiyekumul azâbu bagteten ve entum lâ teş'urûn.",
       "meal": "Size ansızın, farkına varmadan azap gelmeden önce Rabbinizden size indirilen en güzel söze, Kuran'a uyun.",
       "ses": "039055"
      }
     ],
     "tefsir": "Kendi aleyhine aşırı giden kullara Allah'ın rahmetinden ümit kesmemelerini söyler; Allah'ın bütün günahları bağışladığını bildirir. Azap gelmeden önce Rabbe yönelmeye, O'na teslim olmaya ve indirilen en güzel söz olan Kur'an'a uymaya çağırır.",
     "akilda": "Rahmetten ümit kesme; azap gelmeden Rabbine yönel.",
     "kaynak": "Zümer Suresi 53-55. ayetler (meal: Diyanet İşleri Başkanlığı). Diyanet aşır listesinde yer almaz; Türkiye’de yaygın olarak ezberlenir."
    },
    {
     "id": "isra-110-111",
     "tur": "ayet",
     "sure": "İsrâ",
     "ayetler": "110-111",
     "ad": "Kulid'ullâhe",
     "konu": "Güzel isimler; namazda sesin ölçüsü; hamd",
     "nezaman": "Namazda zamm-ı sure olarak okunur. İsrâ suresinin son iki ayetidir.",
     "satirlar": [
      {
       "ar": "قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ وَلَا تَجْهَرْ بِصَلَاتِكَ وَلَا تُخَافِتْ بِهَا وَابْتَغِ بَيْنَ ذَٰلِكَ سَبِيلًا",
       "tr": "Kulid'ullâhe evid'ur rahmân, eyyen mâ ted'û fe lehul esmâul husnâ, ve lâ techer bi salâtike ve lâ tuhâfit bihâ vebtegı beyne zâlike sebîlâ.",
       "meal": "De ki: \"İster Allah deyin, ister Rahman deyin, hangisini derseniz deyin, en güzel isimler O'nundur.\" Namaz kılarken sesini yükseltme, gizli de okuma, ikisi ortasında bir yol tut.",
       "ses": "017110"
      },
      {
       "ar": "وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُنْ لَهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُنْ لَهُ وَلِيٌّ مِنَ الذُّلِّ ۖ وَكَبِّرْهُ تَكْبِيرًا",
       "tr": "Ve kulil hamdu lillâhillezî lem yettehız veleden ve lem yekun lehu şerîkun fîl mulki ve lem yekun lehu veliyyun minez zulli ve kebbirhu tekbîrâ.",
       "meal": "De ki: \"Hamd, çocuk edinmemiş olan, hükümranlığında ortağı bulunmayan, düşkün olmayıp yardımcıya da ihtiyaç göstermeyen Allah'a mahsustur.\" O'nu gereği gibi büyükle.",
       "ses": "017111"
      }
     ],
     "tefsir": "Allah'a ister Allah ister Rahmân denilsin, en güzel isimlerin O'nun olduğunu bildirir; namazda sesin ne çok yüksek ne çok gizli, ikisinin ortasında tutulmasını öğretir. Çocuk edinmemiş, hükümranlığında ortağı olmayan Allah'a hamdetmeyi ve O'nu gereği gibi büyüklemeyi emreder.",
     "akilda": "En güzel isimler O’nundur; O’nu gereği gibi büyükle.",
     "kaynak": "İsrâ Suresi 110-111. ayetler (meal: Diyanet İşleri Başkanlığı). Yaygın olarak ezberlenir."
    },
    {
     "id": "muminun-114-118",
     "tur": "ayet",
     "sure": "Mü’minûn",
     "ayetler": "114-118",
     "ad": "Efehasibtüm",
     "konu": "Boşuna yaratılmadık; \"Rabbiğfir verham\" duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "Bilinen kısım 115. ayetle başlar; Diyanet mealinde 114. ve 115. ayetler tek metin olduğundan aralık 114. ayetten başlar.",
     "satirlar": [
      {
       "ar": "قَالَ إِنْ لَبِثْتُمْ إِلَّا قَلِيلًا ۖ لَوْ أَنَّكُمْ كُنْتُمْ تَعْلَمُونَ",
       "tr": "Kâle in lebistum illâ kalîlâ, lev ennekum kuntum ta'lemûn.",
       "meal": "Allah' \"Pek az kaldınız, keşke bilseydiniz! Sizi boşuna yarattığımızı ve Bize döndürülmeyeceğinizi mi sandınız?\" der.",
       "ses": "023114",
       "grup": "114-115"
      },
      {
       "ar": "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ",
       "tr": "E fe hasibtum ennemâ halaknâkum abesen ve ennekum ileynâ lâ turceûn.",
       "meal": "",
       "ses": "023115"
      },
      {
       "ar": "فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۖ لَا إِلَٰهَ إِلَّا هُوَ رَبُّ الْعَرْشِ الْكَرِيمِ",
       "tr": "Fe teâlallâhul melikul hakk, lâ ilâhe illâ huve rabbul arşil kerîm.",
       "meal": "Gerçek hükümdar olan Allah yücedir. O'ndan başka tanrı yoktur. O, yüce arşın Rabbidir.",
       "ses": "023116"
      },
      {
       "ar": "وَمَنْ يَدْعُ مَعَ اللَّهِ إِلَٰهًا آخَرَ لَا بُرْهَانَ لَهُ بِهِ فَإِنَّمَا حِسَابُهُ عِنْدَ رَبِّهِ ۚ إِنَّهُ لَا يُفْلِحُ الْكَافِرُونَ",
       "tr": "Ve men yed'u maallâhi ilâhen âhare lâ burhâne lehu bihî fe innemâ hısâbuhu inde rabbih, innehu lâ yuflihul kâfirûn.",
       "meal": "Allah'la beraber, varlığına hiçbir delili olmadığı halde başka tanrıya tapanın hesabını Rabbi görecektir. İnkarcılar elbette kurtulamazlar.",
       "ses": "023117"
      },
      {
       "ar": "وَقُلْ رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
       "tr": "Ve kul rabbigfir verham ve ente hayrur râhımîn.",
       "meal": "De ki: Rabbim! Bağışla, merhamet et, Sen merhamet edenlerin en hayırlısısın.",
       "ses": "023118"
      }
     ],
     "tefsir": "İnsanların boşuna yaratılmadıklarını ve Allah'a döndürüleceklerini bildirir. Gerçek hükümdar olan Allah'ın yüce olduğunu, O'ndan başka ilâh bulunmadığını söyler. Bağışlanma ve merhamet dileyen, Allah'ın merhamet edenlerin en hayırlısı olduğunu söyleyen bir duayla biter.",
     "akilda": "Boşuna yaratılmadık; Rabbimize döneceğiz.",
     "kaynak": "Mü’minûn Suresi 114-118. ayetler (meal: Diyanet İşleri Başkanlığı). Yaygın olarak ezberlenir."
    },
    {
     "id": "talak-2-3",
     "tur": "ayet",
     "sure": "Talâk",
     "ayetler": "2-3",
     "ad": "Ve Men Yettekıllâhe",
     "konu": "Takva sahibine çıkış yolu ve rızık; tevekkül",
     "nezaman": "Namazda zamm-ı sure olarak okunur.",
     "not": "İkinci ayet boşanmaya dair hükümle başlar; bilinen kısım ikinci ayetin ortasındadır.",
     "satirlar": [
      {
       "ar": "فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ فَارِقُوهُنَّ بِمَعْرُوفٍ وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِنْكُمْ وَأَقِيمُوا الشَّهَادَةَ لِلَّهِ ۚ ذَٰلِكُمْ يُوعَظُ بِهِ مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا",
       "tr": "Fe izâ belagne ecelehunne fe emsikûhunne bi ma'rûfin evfârikûhunne bi ma'rûfin ve eşhidû zevey adlin minkum ve ekîmûş şehâdete lillâh, zâlikum yûazu bihî men kâne yû'minu billâhi vel yevmil âhir, ve men yettekıllâhe yec'al lehu mahrecâ.",
       "meal": "Kadınların iddet süreleri biteceğinde, onları ya uygun bir şekilde alıkoyun, ya da onlardan ayrılın; içinizden de iki adil şahit getirin; şahidliği Allah için yapın; işte bu, Allah'a ve ahiret gününe inanan kimseye verilen öğüttür. Allah, kendisine karşı gelmekten sakınan kimseye kurtuluş yolu sağlar, ona beklemediği yerden rızık verir. Allah'a güvenen kimseye O yeter. Allah, buyruğunu yerine getirendir. Allah her şey için bir ölçü var etmiştir.",
       "ses": "065002",
       "grup": "2-3"
      },
      {
       "ar": "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا",
       "tr": "Ve yerzukhu min haysu lâ yahtesib, ve men yetevekkel alâllâhi fe huve hasbuh, innallâhe bâligu emrih, kad cealallâhu li kulli şey'in kadrâ.",
       "meal": "",
       "ses": "065003"
      }
     ],
     "tefsir": "Boşanmayla ilgili hükümlerin ardından, Allah'a karşı gelmekten sakınana Allah'ın bir çıkış yolu açacağını ve onu beklemediği yerden rızıklandıracağını bildirir. Allah'a güvenene O'nun yeteceğini, Allah'ın buyruğunu yerine getirdiğini ve her şey için bir ölçü koyduğunu haber verir.",
     "akilda": "Allah’tan sakınana çıkış yolu açılır; O’na güvenene O yeter.",
     "kaynak": "Talâk Suresi 2-3. ayetler (meal: Diyanet İşleri Başkanlığı). Yaygın olarak ezberlenir."
    },
    {
     "id": "taha-25-35",
     "tur": "ayet",
     "sure": "Tâhâ",
     "ayetler": "25-35",
     "ad": "Rabbişrah Lî Sadrî",
     "konu": "Hz. Musa’nın göğsün açılması ve işin kolaylaşması duası",
     "nezaman": "Namazda zamm-ı sure olarak okunur. İlk dört ayeti ayrıca dua olarak da okunur.",
     "not": "Diyanet mealinde 25. ayetten 35. ayete kadar olan kısım tek metin olduğundan aralık 35. ayete kadar uzar.",
     "satirlar": [
      {
       "ar": "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي",
       "tr": "Kâle rabbişrah lî sadrî.",
       "meal": "Musa: \"Rabbim! Göğsümü genişlet, işimi kolaylaştır, dilimin düğümünü çöz ki sözümü iyi anlasınlar. Ailemden kardeşim Harun'u bana vezir yap, beni onunla destekle, onu görevimde ortak kıl ki Seni daha çok tesbih edelim ve çokça analım. Şüphesiz Sen bizi görmektesin\" dedi.",
       "ses": "020025",
       "grup": "25-35"
      },
      {
       "ar": "وَيَسِّرْ لِي أَمْرِي",
       "tr": "Ve yessir lî emrî.",
       "meal": "",
       "ses": "020026"
      },
      {
       "ar": "وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي",
       "tr": "Vahlul ukdeten min lisânî.",
       "meal": "",
       "ses": "020027"
      },
      {
       "ar": "يَفْقَهُوا قَوْلِي",
       "tr": "Yefkahû kavlî.",
       "meal": "",
       "ses": "020028"
      },
      {
       "ar": "وَاجْعَلْ لِي وَزِيرًا مِنْ أَهْلِي",
       "tr": "Vec'al lî vezîren min ehlî.",
       "meal": "",
       "ses": "020029"
      },
      {
       "ar": "هَارُونَ أَخِي",
       "tr": "Hârûne ahî.",
       "meal": "",
       "ses": "020030"
      },
      {
       "ar": "اشْدُدْ بِهِ أَزْرِي",
       "tr": "Uşdud bihî ezrî.",
       "meal": "",
       "ses": "020031"
      },
      {
       "ar": "وَأَشْرِكْهُ فِي أَمْرِي",
       "tr": "Ve eşrikhu fî emrî.",
       "meal": "",
       "ses": "020032"
      },
      {
       "ar": "كَيْ نُسَبِّحَكَ كَثِيرًا",
       "tr": "Key nusebbihake kesîrâ.",
       "meal": "",
       "ses": "020033"
      },
      {
       "ar": "وَنَذْكُرَكَ كَثِيرًا",
       "tr": "Ve nezkureke kesîrâ.",
       "meal": "",
       "ses": "020034"
      },
      {
       "ar": "إِنَّكَ كُنْتَ بِنَا بَصِيرًا",
       "tr": "İnneke kunte binâ basîrâ.",
       "meal": "",
       "ses": "020035"
      }
     ],
     "tefsir": "Hz. Musa'nın, Firavun'a gönderilirken ettiği duadır: göğsünün genişletilmesini, işinin kolaylaştırılmasını ve sözünün anlaşılması için dilindeki düğümün çözülmesini ister. Kardeşi Hârûn'un kendisine yardımcı kılınmasını ve birlikte Allah'ı çokça tesbih edip anmayı diler.",
     "akilda": "Rabbim, göğsümü genişlet, işimi kolaylaştır.",
     "kaynak": "Tâhâ Suresi 25-35. ayetler (meal: Diyanet İşleri Başkanlığı). Yaygın olarak ezberlenir."
    }
   ]
  },
  {
   "id": "dualar",
   "ad": "Namaz Duaları",
   "aciklama": "Namazdaki sırasıyla dualar",
   "ogeler": [
    {
     "id": "ezan-duasi",
     "tur": "dua",
     "ad": "Ezan Duası",
     "konu": "Ezandan sonra",
     "nezaman": "Ezan bittikten sonra okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ",
       "tr": "Allâhümme rabbe hâzihidda'vetittâmmeti vessalâtilkâimeh,",
       "meal": "Allah'ım! Ey bu eksiksiz çağrının ve kılınacak namazın Rabbi!"
      },
      {
       "ar": "آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ",
       "tr": "Âti Muhammedenilvesîlete velfadîleh,",
       "meal": "Muhammed'e vesileyi ve fazileti ver."
      },
      {
       "ar": "وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
       "tr": "Veb'ashü makâmen mahmûdenillezî ve'adteh.",
       "meal": "Onu, kendisine vaat ettiğin övülmüş makama ulaştır."
      }
     ],
     "tefsir": "Peygamberimiz, ezanı dinledikten sonra bu duayı okuyan kimseye kıyamet günü şefaatinin hak olacağını bildirmiştir. Vesile, cennette yüksek bir derecedir; Makam-ı Mahmûd ise büyük şefaat makamıdır.",
     "akilda": "Ezanı dinle, duasını et; şefaate talip ol.",
     "kaynak": "Buhârî, Ezân 8."
    },
    {
     "id": "subhaneke",
     "tur": "dua",
     "ad": "Sübhâneke",
     "konu": "Namazın açılış duası",
     "nezaman": "Namaza başlarken, iftitah tekbirinden hemen sonra okunur.",
     "not": "Cenaze namazında \"ve teâlâ ceddük\" sözünden sonra \"ve celle senâük\" (senin övgün yücedir) eklenir; diğer namazlarda eklenmez.",
     "satirlar": [
      {
       "ar": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ",
       "tr": "Sübhânekellâhümme ve bihamdik,",
       "meal": "Allah'ım! Seni her türlü eksiklikten uzak tutar, sana hamd ederim."
      },
      {
       "ar": "وَتَبَارَكَ اسْمُكَ",
       "tr": "Ve tebârekesmük,",
       "meal": "Senin adın mübarektir."
      },
      {
       "ar": "وَتَعَالَى جَدُّكَ",
       "tr": "Ve teâlâ ceddük,",
       "meal": "Senin şânın yücedir."
      },
      {
       "ar": "وَلَا إِلَهَ غَيْرُكَ",
       "tr": "Ve lâ ilâhe ğayruk.",
       "meal": "Senden başka ilâh yoktur."
      }
     ],
     "tefsir": "Namazın açılış duasıdır. Kul, daha ilk sözünde Rabbini eksikliklerden uzak tutar, O'na hamd eder ve O'ndan başka ilâh olmadığını ilan eder. Böylece namaza tevhid ile başlanır.",
     "akilda": "Namazın ilk sözü: Seni tesbih ederim, senden başka ilâh yoktur.",
     "kaynak": "Ebû Dâvûd, Salât 121-122; Tirmizî, Salât 65; İbn Mâce, İkāme 1."
    },
    {
     "id": "euzu-besmele",
     "tur": "dua",
     "ad": "Eûzü Besmele",
     "konu": "Okumaya başlarken",
     "nezaman": "Sübhâneke'den sonra, Fâtiha'ya başlamadan önce okunur. Sonraki rekâtlarda yalnız besmele çekilir.",
     "satirlar": [
      {
       "ar": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
       "tr": "Eûzü billâhi mineşşeytânirracîm.",
       "meal": "Kovulmuş şeytandan Allah'a sığınırım."
      },
      {
       "ar": "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
       "tr": "Bismillâhirrahmânirrahîm.",
       "meal": "Rahmân ve Rahîm olan Allah'ın adıyla."
      }
     ],
     "tefsir": "Kur'an okumaya başlarken şeytandan Allah'a sığınmak Kur'an'ın emridir. Besmele ile de her işe Allah'ın adıyla başlanır; kul, işini O'nun rahmetine emanet eder.",
     "akilda": "Önce Allah'a sığın, sonra O'nun adıyla başla.",
     "kaynak": "Nahl 16/98; Neml 27/30."
    },
    {
     "id": "ruku-tesbihi",
     "tur": "dua",
     "ad": "Rükû Tesbihi",
     "konu": "Rükûda",
     "nezaman": "Rükûda en az üç kez söylenir.",
     "satirlar": [
      {
       "ar": "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
       "tr": "Sübhâne rabbiyel'azîm.",
       "meal": "Yüce Rabbimi her türlü eksiklikten uzak tutarım."
      }
     ],
     "tefsir": "Vâkıa suresindeki, Rabbini azîm ismiyle tesbih et, ayeti inince Peygamberimiz bunu rükûda söylemeyi öğretmiştir. Bedeniyle eğilen kul, diliyle de Rabbinin büyüklüğünü ilan eder.",
     "akilda": "Eğilirken söyle: Büyük olan yalnız Rabbimdir.",
     "kaynak": "Vâkıa 56/74; Ebû Dâvûd, Salât 151; İbn Mâce, İkāme 18; Tirmizî, Salât 79."
    },
    {
     "id": "rukudan-kalkarken",
     "tur": "dua",
     "ad": "Rükûdan Kalkarken",
     "konu": "Tesmî ve tahmîd",
     "nezaman": "Rükûdan doğrulurken ilk söz, doğrulunca ikinci söz söylenir. Cemaatle namazda ilkini imam, ikincisini cemaat söyler.",
     "satirlar": [
      {
       "ar": "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",
       "tr": "Semi'allâhü limen hamideh.",
       "meal": "Allah, kendisine hamd edeni işitir."
      },
      {
       "ar": "رَبَّنَا لَكَ الْحَمْدُ",
       "tr": "Rabbenâ lekelhamd.",
       "meal": "Rabbimiz! Hamd yalnız sanadır."
      }
     ],
     "tefsir": "Rükûdan kalkan kul, Allah'ın hamd edeni işittiğini haber verir ve hemen ardından hamd eder. Peygamberimiz, imam bu sözü söylediğinde cemaatin hamd ile karşılık vermesini öğretmiştir.",
     "akilda": "Allah hamd edeni işitir; öyleyse hamdet.",
     "kaynak": "Buhârî, Ezân 124-125."
    },
    {
     "id": "secde-tesbihi",
     "tur": "dua",
     "ad": "Secde Tesbihi",
     "konu": "Secdede",
     "nezaman": "Her secdede en az üç kez söylenir.",
     "satirlar": [
      {
       "ar": "سُبْحَانَ رَبِّيَ الْأَعْلَى",
       "tr": "Sübhâne rabbiyel'a'lâ.",
       "meal": "En yüce Rabbimi her türlü eksiklikten uzak tutarım."
      }
     ],
     "tefsir": "A'lâ suresindeki, yüce Rabbinin adını tesbih et, ayeti inince Peygamberimiz bunu secdede söylemeyi öğretmiştir. Alnını yere koyan kul en alçak hâlindeyken Rabbinin en yüce olduğunu söyler; kulun Rabbine en yakın olduğu an da secde anıdır.",
     "akilda": "Alnım yerde, Rabbim en yücede.",
     "kaynak": "A'lâ 87/1; Ebû Dâvûd, Salât 151; İbn Mâce, İkāme 18; Müslim, Salât 215."
    },
    {
     "id": "tahiyyat",
     "tur": "dua",
     "ad": "Tahiyyat",
     "konu": "Oturuşlarda",
     "nezaman": "Namazdaki her oturuşta okunur.",
     "satirlar": [
      {
       "ar": "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ",
       "tr": "Ettehiyyâtü lillâhi vessalevâtü vettayyibât.",
       "meal": "Bütün saygılar, dualar ve güzel sözler Allah'a aittir."
      },
      {
       "ar": "السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
       "tr": "Esselâmü aleyke eyyühennebiyyü ve rahmetullâhi ve berekâtüh.",
       "meal": "Ey Peygamber! Selâm, Allah'ın rahmeti ve bereketleri senin üzerine olsun."
      },
      {
       "ar": "السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ",
       "tr": "Esselâmü aleynâ ve alâ ibâdillâhissâlihîn.",
       "meal": "Selâm bize ve Allah'ın sâlih kullarına olsun."
      },
      {
       "ar": "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ",
       "tr": "Eşhedü en lâ ilâhe illallâh,",
       "meal": "Şahitlik ederim ki Allah'tan başka ilâh yoktur."
      },
      {
       "ar": "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
       "tr": "Ve eşhedü enne Muhammeden abdühû ve rasûlüh.",
       "meal": "Yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir."
      }
     ],
     "tefsir": "Peygamberimiz bu duayı Abdullah b. Mes'ûd'a, elini avuçlarının arasına alarak, Kur'an'dan bir sure öğretir gibi öğretmiştir. Önce Allah'a saygı sunulur, sonra Peygamberimize ve bütün sâlih kullara selâm verilir, en sonunda kelime-i şehadetle iman tazelenir.",
     "akilda": "Önce Allah'a saygı, sonra Peygamber'e ve sâlihlere selâm, sonunda şehadet.",
     "kaynak": "Buhârî, Ezân 148, 150; İsti'zân 28; Müslim, Salât 55."
    },
    {
     "id": "salli",
     "tur": "dua",
     "ad": "Allâhümme Salli",
     "konu": "Son oturuşta",
     "nezaman": "Son oturuşta Tahiyyat'tan sonra okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
       "tr": "Allâhümme salli alâ Muhammedin ve alâ âli Muhammed,",
       "meal": "Allah'ım! Muhammed'e ve Muhammed'in ailesine rahmet eyle;"
      },
      {
       "ar": "كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ",
       "tr": "Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm,",
       "meal": "İbrâhim'e ve İbrâhim'in ailesine rahmet ettiğin gibi."
      },
      {
       "ar": "إِنَّكَ حَمِيدٌ مَجِيدٌ",
       "tr": "İnneke hamîdün mecîd.",
       "meal": "Şüphesiz sen övülmeye lâyıksın, şânı yüce olansın."
      }
     ],
     "tefsir": "Allah, müminlere Peygamberimize salât ve selâm getirmeyi emreder. Sahâbîler, sana nasıl salât getirelim, diye sorunca Peygamberimiz bu duayı öğretmiştir. Dua, Peygamberimizi atası Hazreti İbrâhim'le birlikte anar.",
     "akilda": "Peygamberimize dua, İbrâhim'e verilen rahmeti örnek göstererek yapılır.",
     "kaynak": "Ahzâb 33/56; Buhârî, Enbiyâ 10; Deavât 32-33; Müslim, Salât 65-66."
    },
    {
     "id": "barik",
     "tur": "dua",
     "ad": "Allâhümme Bârik",
     "konu": "Son oturuşta",
     "nezaman": "Son oturuşta Allâhümme Salli'den sonra okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
       "tr": "Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed,",
       "meal": "Allah'ım! Muhammed'e ve Muhammed'in ailesine bereket ver;"
      },
      {
       "ar": "كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ",
       "tr": "Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm,",
       "meal": "İbrâhim'e ve İbrâhim'in ailesine bereket verdiğin gibi."
      },
      {
       "ar": "إِنَّكَ حَمِيدٌ مَجِيدٌ",
       "tr": "İnneke hamîdün mecîd.",
       "meal": "Şüphesiz sen övülmeye lâyıksın, şânı yüce olansın."
      }
     ],
     "tefsir": "Salli duasının devamıdır. Bereket, hayrın artması ve kalıcı olması demektir; kul, Peygamberimizin ve ailesinin hayrının kesintisiz sürmesini diler.",
     "akilda": "Salli rahmet ister, Bârik bereket ister.",
     "kaynak": "Buhârî, Enbiyâ 10; Deavât 32-33; Müslim, Salât 65-66."
    },
    {
     "id": "rabbena-atina",
     "tur": "dua",
     "ad": "Rabbenâ Âtinâ",
     "konu": "Selâmdan önce",
     "nezaman": "Son oturuşta Salli ve Bârik dualarından sonra okunur.",
     "satirlar": [
      {
       "ar": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً",
       "tr": "Rabbenâ âtinâ fiddünyâ haseneten,",
       "meal": "Rabbimiz! Bize dünyada iyilik ver,"
      },
      {
       "ar": "وَفِي الْآخِرَةِ حَسَنَةً",
       "tr": "Ve fil'âhırati haseneten,",
       "meal": "Âhirette de iyilik ver,"
      },
      {
       "ar": "وَقِنَا عَذَابَ النَّارِ",
       "tr": "Ve kınâ azâbennâr.",
       "meal": "Ve bizi ateş azabından koru."
      }
     ],
     "tefsir": "Bakara suresinin iki yüz birinci ayetinde geçen duadır. Dünya ve âhiret iyiliğini tek cümlede isteyen kapsamlı bir duadır; Enes b. Mâlik, Peygamberimizin en çok yaptığı duanın bu olduğunu bildirir.",
     "akilda": "Tek cümlede iki dünya: burada iyilik, orada iyilik, ateşten korunma.",
     "kaynak": "Bakara 2/201; Buhârî, Deavât 55; Müslim, Zikir 26."
    },
    {
     "id": "rabbenagfirli",
     "tur": "dua",
     "ad": "Rabbenağfirlî",
     "konu": "Selâmdan önce",
     "nezaman": "Son oturuşta Rabbenâ Âtinâ'dan sonra, selâm vermeden önce okunur.",
     "satirlar": [
      {
       "ar": "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ",
       "tr": "Rabbenağfir lî ve livâlideyye,",
       "meal": "Rabbimiz! Beni, anamı ve babamı bağışla;"
      },
      {
       "ar": "وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
       "tr": "Ve lilmü'minîne yevme yekûmülhisâb.",
       "meal": "Hesabın görüleceği gün bütün müminleri de bağışla."
      }
     ],
     "tefsir": "İbrâhîm suresinin kırk birinci ayetidir ve Hazreti İbrâhim'in duasıdır. Kul önce kendisi, sonra anne babası, sonra bütün müminler için bağışlanma diler; dua böylece halka halka genişler.",
     "akilda": "Önce kendin, sonra annen baban, sonra bütün müminler.",
     "kaynak": "İbrâhîm 14/41."
    },
    {
     "id": "kunut-1",
     "tur": "dua",
     "ad": "Kunut Duası 1",
     "konu": "Vitir namazında",
     "nezaman": "Vitir namazının üçüncü rekâtında, Fâtiha ve sureden sonra tekbir alınarak okunur.",
     "not": "Din İşleri Yüksek Kurulu'na göre, ezberleyene kadar bu duanın yerine Rabbenâ Âtinâ duası okunabilir.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ",
       "tr": "Allâhümme innâ neste'înüke ve nestağfiruke ve nestehdîk,",
       "meal": "Allah'ım! Senden yardım isteriz, senden bağışlanma dileriz, senden hidayet isteriz."
      },
      {
       "ar": "وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ",
       "tr": "Ve nü'minü bike ve netûbü ileyk, ve netevekkelü aleyk,",
       "meal": "Sana iman ederiz, sana tövbe ederiz, sana güveniriz."
      },
      {
       "ar": "وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ",
       "tr": "Ve nüsnî aleykelhayra küllehû,",
       "meal": "Seni bütün hayırlarla överiz."
      },
      {
       "ar": "نَشْكُرُكَ وَلَا نَكْفُرُكَ",
       "tr": "Neşküruke ve lâ nekfüruk,",
       "meal": "Sana şükrederiz, nankörlük etmeyiz."
      },
      {
       "ar": "وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ",
       "tr": "Ve nahle'u ve netrükü men yefcüruk.",
       "meal": "Sana isyan edeni bırakır, ondan uzak dururuz."
      }
     ],
     "tefsir": "Vitir namazında okunan iki duanın ilkidir. Kul, Rabbinden yardım, bağışlanma ve hidayet ister; imanını, tövbesini ve tevekkülünü yeniler, şükredeceğine söz verir.",
     "akilda": "Üç istek: yardım, bağışlanma, hidayet. Üç söz: iman, tövbe, tevekkül.",
     "kaynak": "İbn Ebî Şeybe, el-Musannef, III, 245; Tahâvî, Şerhu Me'âni'l-âsâr, I, 249."
    },
    {
     "id": "kunut-2",
     "tur": "dua",
     "ad": "Kunut Duası 2",
     "konu": "Vitir namazında",
     "nezaman": "Vitir namazında birinci kunut duasının hemen ardından okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ إِيَّاكَ نَعْبُدُ",
       "tr": "Allâhümme iyyâke na'büdü,",
       "meal": "Allah'ım! Yalnız sana kulluk ederiz."
      },
      {
       "ar": "وَلَكَ نُصَلِّي وَنَسْجُدُ",
       "tr": "Ve leke nüsallî ve nescüdü,",
       "meal": "Yalnız senin için namaz kılar, yalnız sana secde ederiz."
      },
      {
       "ar": "وَإِلَيْكَ نَسْعَى وَنَحْفِدُ",
       "tr": "Ve ileyke nes'â ve nahfidü,",
       "meal": "Sana koşar, sana yöneliriz."
      },
      {
       "ar": "نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ",
       "tr": "Nercû rahmeteke ve nahşâ azâbek,",
       "meal": "Rahmetini umar, azabından korkarız."
      },
      {
       "ar": "إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
       "tr": "İnne azâbeke bilküffâri mülhık.",
       "meal": "Şüphesiz senin azabın inkârcılara ulaşacaktır."
      }
     ],
     "tefsir": "Birinci kunut duasının devamıdır. Kulluğun yalnız Allah'a yapıldığını ilan eder; müminin kalbindeki iki duyguyu, yani rahmeti ummayı ve azaptan korkmayı bir arada dile getirir.",
     "akilda": "Kulluk yalnız sana; kalpte hem umut hem korku.",
     "kaynak": "İbn Ebî Şeybe, el-Musannef, III, 245; Tahâvî, Şerhu Me'âni'l-âsâr, I, 249."
    }
   ]
  },
  {
   "id": "zikirler",
   "ad": "Zikirler",
   "aciklama": "Namaz sonrası ve günlük zikirler",
   "ogeler": [
    {
     "id": "namaz-sonrasi",
     "tur": "zikir",
     "ad": "Namaz Sonrası İstiğfar ve Selâm Duası",
     "konu": "Selâmdan hemen sonra",
     "nezaman": "Farz namazın selâmından hemen sonra okunur; istiğfar üç kez söylenir.",
     "satirlar": [
      {
       "ar": "أَسْتَغْفِرُ اللَّهَ",
       "tr": "Estağfirullâh.",
       "meal": "Allah'tan bağışlanma dilerim."
      },
      {
       "ar": "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ",
       "tr": "Allâhümme entesselâmü ve minkesselâm,",
       "meal": "Allah'ım! Selâm sensin, esenlik de ancak sendendir."
      },
      {
       "ar": "تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
       "tr": "Tebârekte yâ zelcelâli vel'ikrâm.",
       "meal": "Ey celâl ve ikram sahibi! Sen ne yücesin."
      }
     ],
     "sayac": [
      {
       "ad": "Estağfirullâh",
       "hedef": 3
      }
     ],
     "tefsir": "Sevbân'ın bildirdiğine göre Peygamberimiz namazı bitirince üç kez istiğfar eder, sonra bu duayı okurdu. Namazın hemen ardından istiğfar, ibadetteki eksiklerin affını dilemektir. Selâm ise Allah'ın güzel isimlerindendir; esenlik yalnız O'ndan gelir.",
     "akilda": "Namaz biter bitmez: üç istiğfar, bir selâm duası.",
     "kaynak": "Müslim, Mesâcid 135-136."
    },
    {
     "id": "ayetel-kursi",
     "tur": "zikir",
     "ad": "Âyetü'l-Kürsî",
     "konu": "Bakara suresi, 255. ayet",
     "nezaman": "Her farz namazın ardından ve gece yatmadan önce okunur.",
     "ses": "002255",
     "satirlar": [
      {
       "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ",
       "tr": "Allâhü lâ ilâhe illâ hüvelhayyülkayyûm.",
       "meal": "Allah, kendisinden başka ilâh olmayandır; diridir, her şeyi ayakta tutandır."
      },
      {
       "ar": "لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ",
       "tr": "Lâ te'huzühû sinetün ve lâ nevm.",
       "meal": "O'nu ne uyuklama tutar ne de uyku."
      },
      {
       "ar": "لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ",
       "tr": "Lehû mâ fissemâvâti ve mâ fil'ard.",
       "meal": "Göklerde ve yerde ne varsa hepsi O'nundur."
      },
      {
       "ar": "مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ",
       "tr": "Men zellezî yeşfe'u 'indehû illâ biiznih.",
       "meal": "O'nun izni olmadan katında kim şefaat edebilir?"
      },
      {
       "ar": "يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ",
       "tr": "Ya'lemü mâ beyne eydîhim ve mâ halfehüm.",
       "meal": "O, kullarının önlerindekini de arkalarındakini de bilir."
      },
      {
       "ar": "وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ",
       "tr": "Ve lâ yuhîtûne bişey'in min 'ilmihî illâ bimâ şâe.",
       "meal": "Onlar O'nun ilminden, O'nun dilediği kadarından başka hiçbir şeyi kavrayamazlar."
      },
      {
       "ar": "وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ",
       "tr": "Vesi'a kürsiyyühüssemâvâti vel'ard.",
       "meal": "O'nun kürsüsü gökleri ve yeri kaplamıştır."
      },
      {
       "ar": "وَلَا يَئُودُهُ حِفْظُهُمَا ۚ",
       "tr": "Ve lâ yeûdühû hıfzuhümâ.",
       "meal": "Onları koruyup gözetmek O'na ağır gelmez."
      },
      {
       "ar": "وَهُوَ الْعَلِيُّ الْعَظِيمُ",
       "tr": "Ve hüvel'aliyyül'azîm.",
       "meal": "O, pek yücedir, pek büyüktür."
      }
     ],
     "tefsir": "Bakara suresinin iki yüz elli beşinci ayetidir; Peygamberimiz onu Kur'an'ın en büyük ayeti olarak nitelemiştir. Allah'ın diri, her şeyi ayakta tutan, uyumayan, ilmi ve hükümranlığı her şeyi kuşatan Rab olduğunu anlatır. Her farz namazın ardından okunması tavsiye edilmiştir.",
     "akilda": "Kur'an'ın en büyük ayeti: Allah diridir, uyumaz, her şeyi bilir ve korur.",
     "kaynak": "Bakara 2/255; Müslim, Müsâfirîn 258; Buhârî, Vekâle 10; Nesâî, es-Sünenü'l-kübrâ, no: 9848."
    },
    {
     "id": "tesbihat",
     "tur": "zikir",
     "ad": "Namaz Tesbihatı",
     "konu": "Otuz üçer kez",
     "nezaman": "Her namazın ardından, Âyetü'l-Kürsî'den sonra otuz üçer kez söylenir.",
     "satirlar": [
      {
       "ar": "سُبْحَانَ اللَّهِ",
       "tr": "Sübhânallâh.",
       "meal": "Allah'ı her türlü eksiklikten uzak tutarım."
      },
      {
       "ar": "الْحَمْدُ لِلَّهِ",
       "tr": "Elhamdülillâh.",
       "meal": "Hamd Allah'a mahsustur."
      },
      {
       "ar": "اللَّهُ أَكْبَرُ",
       "tr": "Allâhü ekber.",
       "meal": "Allah en büyüktür."
      }
     ],
     "sayac": [
      {
       "ad": "Sübhânallâh",
       "hedef": 33
      },
      {
       "ad": "Elhamdülillâh",
       "hedef": 33
      },
      {
       "ad": "Allâhü ekber",
       "hedef": 33
      }
     ],
     "tefsir": "Peygamberimiz, her namazın ardından otuz üçer kez tesbih, hamd ve tekbir getirip yüzüncüde kelime-i tevhidi söyleyen kimsenin günahlarının, deniz köpüğü kadar çok olsa bile bağışlanacağını müjdelemiştir.",
     "akilda": "Otuz üç tesbih, otuz üç hamd, otuz üç tekbir; yüzüncüsü tevhid.",
     "kaynak": "Müslim, Mesâcid 144-146."
    },
    {
     "id": "tehlil",
     "tur": "zikir",
     "ad": "Kelime-i Tevhid",
     "konu": "Tesbihatı yüze tamamlar",
     "nezaman": "Tesbihatın sonunda bir kez söylenir; gün içinde de çokça tekrarlanır.",
     "satirlar": [
      {
       "ar": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
       "tr": "Lâ ilâhe illallâhü vahdehû lâ şerîke leh,",
       "meal": "Allah'tan başka ilâh yoktur; O tektir, ortağı yoktur."
      },
      {
       "ar": "لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ",
       "tr": "Lehülmülkü ve lehülhamdü,",
       "meal": "Mülk O'nundur, hamd O'nadır."
      },
      {
       "ar": "وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
       "tr": "Ve hüve alâ külli şey'in kadîr.",
       "meal": "O'nun her şeye gücü yeter."
      }
     ],
     "sayac": [
      {
       "ad": "Kelime-i Tevhid",
       "hedef": 100
      }
     ],
     "tefsir": "Tesbihatı yüze tamamlayan sözdür. Peygamberimiz, bu zikri günde yüz kez söyleyen kimsenin büyük sevap kazanacağını ve o gün akşama kadar şeytandan korunacağını bildirmiştir.",
     "akilda": "Mülk de hamd de O'nun; ortağı yok, gücü her şeye yeter.",
     "kaynak": "Müslim, Mesâcid 146; Buhârî, Bed'ü'l-halk 11; Deavât 64; Müslim, Zikir 28."
    },
    {
     "id": "einni",
     "tur": "zikir",
     "ad": "Allâhümme Eınnî",
     "konu": "Namazın sonunda",
     "nezaman": "Her namazın sonunda okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
       "tr": "Allâhümme e'ınnî alâ zikrike ve şükrike ve hüsni ibâdetik.",
       "meal": "Allah'ım! Seni anmak, sana şükretmek ve sana güzelce kulluk etmek için bana yardım et."
      }
     ],
     "tefsir": "Peygamberimiz Muâz b. Cebel'in elini tutmuş, onu sevdiğini söylemiş ve her namazın sonunda bu duayı bırakmamasını tavsiye etmiştir. Kul, ibadeti bile ancak Allah'ın yardımıyla yapabileceğini bilir.",
     "akilda": "Zikir, şükür ve güzel kulluk; üçü de Allah'ın yardımıyla olur.",
     "kaynak": "Ebû Dâvûd, Vitr 26; Nesâî, Sehv 60."
    },
    {
     "id": "seyyidul-istigfar",
     "tur": "zikir",
     "ad": "Seyyidü'l-İstiğfâr",
     "konu": "İstiğfarın efendisi",
     "nezaman": "Sabah ve akşam okunur.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ",
       "tr": "Allâhümme ente rabbî lâ ilâhe illâ ent,",
       "meal": "Allah'ım! Sen benim Rabbimsin, senden başka ilâh yoktur."
      },
      {
       "ar": "خَلَقْتَنِي وَأَنَا عَبْدُكَ",
       "tr": "Halaktenî ve ene abdük,",
       "meal": "Beni sen yarattın, ben senin kulunum."
      },
      {
       "ar": "وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
       "tr": "Ve ene alâ ahdike ve va'dike mesteta't,",
       "meal": "Gücüm yettiğince sana verdiğim söz üzereyim."
      },
      {
       "ar": "أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ",
       "tr": "Eûzü bike min şerri mâ sana't,",
       "meal": "Yaptıklarımın kötülüğünden sana sığınırım."
      },
      {
       "ar": "أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي",
       "tr": "Ebûü leke bini'metike aleyye ve ebûü leke bizenbî,",
       "meal": "Bana verdiğin nimeti itiraf ederim, günahımı da itiraf ederim."
      },
      {
       "ar": "فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
       "tr": "Fağfir lî, feinnehû lâ yağfiruzzünûbe illâ ent.",
       "meal": "Beni bağışla; çünkü günahları senden başkası bağışlayamaz."
      }
     ],
     "tefsir": "İstiğfarın efendisi demektir. Peygamberimiz, bu duayı inanarak gündüz okuyup akşamdan önce, gece okuyup sabahtan önce ölen kimsenin cennetlik olduğunu bildirmiştir. Dua; tevhidi, kulluğu, nimeti itirafı ve bağışlanma dileğini bir arada toplar.",
     "akilda": "Rabbim sensin, kulun benim; nimet senden, kusur benden: bağışla.",
     "kaynak": "Buhârî, Deavât 2, 16."
    },
    {
     "id": "iki-kelime",
     "tur": "zikir",
     "ad": "Dile Hafif İki Söz",
     "konu": "Terazide ağır",
     "nezaman": "Gün içinde her zaman söylenir.",
     "satirlar": [
      {
       "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
       "tr": "Sübhânallâhi ve bihamdih,",
       "meal": "Allah'ı hamd ederek tesbih ederim."
      },
      {
       "ar": "سُبْحَانَ اللَّهِ الْعَظِيمِ",
       "tr": "Sübhânallâhil'azîm.",
       "meal": "Yüce Allah'ı tesbih ederim."
      }
     ],
     "sayac": [
      {
       "ad": "Sübhânallâhi ve bihamdih",
       "hedef": 100
      }
     ],
     "tefsir": "Peygamberimiz bu iki sözü şöyle tanıtır: dile hafif, terazide ağır ve Rahmân'a sevimli. İmam Buhârî, Sahîh adlı eserini bu hadisle bitirmiştir. Günde yüz kez sübhânallâhi ve bihamdihî diyen kimsenin günahlarının bağışlanacağı da müjdelenmiştir.",
     "akilda": "Dile hafif, terazide ağır, Rahmân'a sevimli iki söz.",
     "kaynak": "Buhârî, Deavât 65; Tevhîd 58; Müslim, Zikir 28, 31."
    },
    {
     "id": "havkale",
     "tur": "zikir",
     "ad": "Lâ Havle",
     "konu": "Cennet hazinesi",
     "nezaman": "Zorlandığında ve gün içinde her zaman söylenir.",
     "satirlar": [
      {
       "ar": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
       "tr": "Lâ havle ve lâ kuvvete illâ billâh.",
       "meal": "Güç ve kuvvet ancak Allah'ın yardımıyladır."
      }
     ],
     "sayac": [
      {
       "ad": "Lâ havle",
       "hedef": 33
      }
     ],
     "tefsir": "Peygamberimiz bu sözü, cennet hazinelerinden bir hazine olarak nitelemiştir. İnsan, bir işi başarmanın da kötülükten uzak durmanın da ancak Allah'ın yardımıyla mümkün olduğunu itiraf eder.",
     "akilda": "Gücüm yetmez; güç veren Allah'tır.",
     "kaynak": "Buhârî, Deavât 50; Müslim, Zikir 44-45."
    },
    {
     "id": "salavat",
     "tur": "zikir",
     "ad": "Salavat",
     "konu": "Peygamberimize dua",
     "nezaman": "Peygamberimizin adı anıldığında ve gün içinde her zaman söylenir.",
     "satirlar": [
      {
       "ar": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
       "tr": "Allâhümme salli alâ Muhammedin ve alâ âli Muhammed.",
       "meal": "Allah'ım! Muhammed'e ve ailesine rahmet eyle."
      }
     ],
     "sayac": [
      {
       "ad": "Salavat",
       "hedef": 33
      }
     ],
     "tefsir": "Allah ve melekleri Peygamber'e salât eder; müminlere de ona salât ve selâm getirmeleri emredilmiştir. Peygamberimiz, kendisine bir kez salât getiren kimseye Allah'ın on kez rahmet edeceğini bildirmiştir.",
     "akilda": "Bir salavat, on rahmet.",
     "kaynak": "Ahzâb 33/56; Müslim, Salât 70."
    }
   ]
  }
 ]
};
