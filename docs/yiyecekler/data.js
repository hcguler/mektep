// ============================================
// Kur'an'da Yiyecekler — içerik
// --------------------------------------------
// Kur'an'da adı geçen on beş yiyecek ve sofra adabı üzerine ayetler ile sahih hadisler.
// Kaynak sırası: 1) Kur'an (ayet metni ve meali ayetler.js'te: Tanzil Simple + Diyanet İşleri meali,
// tools/lib/tanzil-ayetler.mjs), 2) Buhârî ve Müslim (anlam olarak, kısaltılarak; Müslim numarası
// M. Fuâd Abdülbâkî numarasıdır), 3) açıklama ve görüş farkı için Taberî, Kurtubî, İbn Kesîr ve
// et-Tefsîru'l-müyesser (Kral Fehd Mushaf Basım Kurumu).
// Ayetin söylemediği ayrıntı (sofrada ne olduğu gibi), sağlık iddiası ve "bilimsel mucize" yazılmaz.
// tools/yiyecekler-uret.mjs: ayetleri üretir, Arapça adı "adAyet" ayetinin Tanzil metninden alır (adlar.js),
// hadis künyelerini, tırnak içindeki meal alıntılarını ve bağlantı kimliklerini denetler.
//
// Alanlar (yiyecek): id · ad · grup · renk (kart rengi) · b (harekesiz Arapça ad; adlar.js için) · adAyet
//   okunus · anlam (Arapça adın anlamı) · ayetler [ref] · kissa {ad, p (peygamber kimliği), pAd (bağlantı adı, ad farklıysa)}
//   hayvan {id, ad} (Kur'an'da Hayvanlar bağlantısı) · kisa · aciklama [paragraf] · hadis (hadisler sözlüğünde kimlik)
//   cocuk (çocuk temasında öne çıkan davranış) · akilda · gorusFarki · not · kaynak [madde]
// Alanlar (hadis): baslik · metin · ravi · kaynak · k [[kitap, no, ravi (hadith-api İngilizce metninde aranır)]] · ders · cocuk
// ============================================
window.YIYECEK_DATA = {
    surum: 1,
    meal: 'Diyanet İşleri Başkanlığı meali (Tanzil, tr.diyanet)',
    gruplar: [
        { id: 'toprak', ad: 'Topraktan ve ağaçtan', alt: 'Bahçelerde ve tarlalarda yetişenler', emo: '🌱' },
        { id: 'hayvan', ad: 'Hayvanlardan ve denizden', alt: 'Süt, bal ve taze balık', emo: '🍯' },
        { id: 'kissa', ad: 'Peygamber kıssalarında', alt: 'Bir peygamberin hikâyesinde geçenler', emo: '📜' },
        { id: 'ornek', ad: 'Örnek ve cennet nimetleri', alt: 'Allah’ın örnek verdiği ve cennette vadettiği', emo: '🌿' }
    ],
    yiyecekler: [
        // ---------------- Topraktan ve ağaçtan ----------------
        {
            id: 'hurma', ad: 'Hurma', grup: 'toprak', renk: '#a8652a',
            b: 'رطبا', adAyet: '19:25', okunus: 'rutab', anlam: 'taze hurma',
            ayetler: ['19:23-26'], kissa: { ad: 'Hz. Meryem', p: 'isa', pAd: 'Hz. Îsâ' },
            kisa: 'Hz. Meryem’e en zor anında ikram edilen taze meyve.',
            aciklama: [
                'Hz. Meryem, doğum sancısı gelince bir hurma ağacının dibine gitti ve çok üzüldü. Ona “Sakın üzülme” diye seslenildi; hurma ağacını kendine doğru silkelemesi ve dökülen taze hurmadan yemesi söylendi.',
                '“Ye iç, gözün aydın olsun” sözünde hem bir ikram hem de bir teselli vardır.',
                'Kur’an hurmayı başka surelerde de anar; onu üzüm, zeytin ve nar gibi ürünlerle birlikte Allah’ın nimetleri arasında sayar.'
            ],
            hadis: 'agac',
            cocuk: 'Üzgün birini görürsen yanına git, onunla bir şeyler paylaş.',
            akilda: 'Allah, Hz. Meryem’e en zor anında hem teselli hem rızık verdi.',
            kaynak: []
        },
        {
            id: 'uzum', ad: 'Üzüm', grup: 'toprak', renk: '#6d4a8f',
            b: 'اعناب', adAyet: '13:4', okunus: 'a‘nâb', anlam: 'üzümler',
            ayetler: ['13:4'],
            kisa: 'Komşu topraklarda, aynı suyla yetişen ama tadı farklı ürünlerden biri.',
            aciklama: [
                'Ra‘d suresi, birbirine komşu toprak parçalarını, üzüm bağlarını, ekinleri ve hurma ağaçlarını anlatır. Hepsi aynı suyla sulanır; ama şekilleri ve lezzetleri birbirinden farklıdır.',
                'Ayet, düşünen kimseler için bunda ibretler olduğunu söyler.'
            ],
            cocuk: 'Meyve yerken tadına dikkat et: aynı su, ne kadar farklı tatlar!',
            akilda: 'Su aynı, tatlar ayrı; düşünen bunda Allah’ın kudretini görür.',
            kaynak: []
        },
        {
            id: 'zeytin', ad: 'Zeytin', grup: 'toprak', renk: '#7a8b3a',
            b: 'زيتونة', adAyet: '24:35', okunus: 'zeytûne', anlam: 'zeytin ağacı',
            ayetler: ['23:19-20', '24:35'],
            kisa: 'Yağıyla hem sofraya katık hem kandile ışık olan ağaç.',
            aciklama: [
                'Mü’minûn suresinde Allah, gökten indirdiği suyla bahçeleri ve Sînâ dağında yetişen, yiyenlere yağ ve katık veren zeytin ağacını var ettiğini bildirir.',
                'Nûr suresinde ise zeytin bir örneğin içinde geçer: Cam içindeki kandil, bereketli bir zeytin ağacından yakılır. Yağı öyle parlaktır ki, ateş değmese bile neredeyse aydınlatacaktır.',
                'et-Tefsîru’l-müyesser bu örneği, müminin kalbinde parlayan hidayet diye açıklar.'
            ],
            cocuk: 'Kahvaltıda zeytin yerken bu ayetleri hatırla ve “Elhamdülillah” de.',
            akilda: 'Zeytin hem sofraya katık, hem kandile ışıktır.',
            kaynak: ['et-Tefsîru’l-müyesser, Mü’minûn 20 ve Nûr 35']
        },
        {
            id: 'incir', ad: 'İncir', grup: 'toprak', renk: '#7b4b73',
            b: 'التين', adAyet: '95:1', okunus: 'et-tîn', anlam: 'incir',
            ayetler: ['95:1-4'],
            kisa: 'Bir sureye adını veren meyve.',
            aciklama: [
                'Tîn suresi “İncir ve zeytine and olsun” diye başlar. Ardından Sînâ dağına ve güvenli Mekke şehrine de and edilir.',
                'Bu yeminlerden sonra insanın en güzel şekilde yaratıldığı bildirilir.',
                'Sure adını ilk ayetteki “tîn” (incir) kelimesinden alır. İncir, Kur’an’da yalnızca bu ayette geçer.'
            ],
            gorusFarki: 'İbn Abbâs, Hasan-ı Basrî ve Mücâhid gibi müfessirler, burada bildiğimiz incirin ve yağı çıkarılan zeytinin kastedildiğini söyler; Taberî de bu görüşü doğru bulur. Katâde’ye göre ise incir ile Şam’ın, zeytin ile Kudüs’ün bulunduğu dağ kastedilir.',
            cocuk: 'Allah seni en güzel şekilde yarattı; sen de güzel davran.',
            akilda: 'İncire and eden sure, insanın en güzel şekilde yaratıldığını hatırlatır.',
            kaynak: ['Görüş farkı: Taberî, Câmiu’l-beyân, Tîn 1; Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, Tîn 1']
        },
        {
            id: 'nar', ad: 'Nar', grup: 'toprak', renk: '#c2384a',
            b: 'الرمان', adAyet: '6:99', okunus: 'er-rummân', anlam: 'nar',
            ayetler: ['6:99', '6:141'],
            kisa: 'İsraf etmemeyi öğreten ayette geçen meyvelerden biri.',
            aciklama: [
                'En‘âm suresinde Allah’ın gökten indirdiği suyla bitirdiği ürünler sayılır: taneler, hurma salkımları, üzüm bağları, zeytin ve nar. Ayet, “Ürün verdiklerinde ürünlerine, olgunlaşmalarına bir bakın” der.',
                'Aynı surenin 141. ayeti üç şey ister: Ürününden yemek, toplandığı gün hakkını vermek ve israf etmemek. et-Tefsîru’l-müyesser bu hakkı zekât diye açıklar.',
                'Rahmân suresinin 68. ayetinde nar, cennet nimetleri arasında da geçer.'
            ],
            cocuk: 'Tabağına yiyebileceğin kadar al; fazlasını israf etme, paylaş.',
            akilda: 'Nimetten ye, hakkını ver, israf etme.',
            kaynak: ['et-Tefsîru’l-müyesser, En‘âm 141', 'Kur’an-ı Kerîm, Rahmân 68']
        },
        {
            id: 'tahil', ad: 'Tahıl', grup: 'toprak', renk: '#c79a2e',
            b: 'حبة', adAyet: '2:261', okunus: 'habbe', anlam: 'tane',
            ayetler: ['2:261', '36:33-35'],
            kisa: 'Bir taneden yedi başak, her başakta yüz tane.',
            aciklama: [
                'Bakara suresinde, malını Allah yolunda harcayanların durumu bir taneye benzetilir: O tane yedi başak verir, her başakta yüz tane vardır. Allah dilediğine kat kat verir.',
                'Yâsîn suresinde ise ölü toprağın diriltilmesi ve ondan insanların yediği tanelerin çıkarılması bir delil olarak gösterilir.',
                'et-Tefsîru’l-müyesser’e göre bu delil, toprağı dirilten Allah’ın ölüleri de dirilteceğini gösterir.'
            ],
            hadis: 'ekin',
            cocuk: 'Bir tohum ek, onu sula ve büyümesini izle.',
            akilda: 'Bir taneden yedi yüz tane çıkar; Allah yolunda verilen de böyle çoğalır.',
            kaynak: ['et-Tefsîru’l-müyesser, Yâsîn 33']
        },
        // ---------------- Hayvanlardan ve denizden ----------------
        {
            id: 'sut', ad: 'Süt', grup: 'hayvan', renk: '#5f8fb8',
            b: 'لبنا', adAyet: '16:66', okunus: 'leben', anlam: 'süt',
            ayetler: ['16:66'],
            kisa: 'Hayvanlardan gelen, içimi kolay ve halis içecek.',
            aciklama: [
                'Nahl suresi hayvanlarda insanlar için ibretler olduğunu söyler: Allah, onların bağırsaklarındakiler ile kan arasından halis ve içimi kolay süt içirir.',
                'et-Tefsîru’l-müyesser ayetteki hayvanları deve, sığır, koyun ve keçi diye açıklar.',
                'Muhammed suresinin 15. ayeti, cennette tadı bozulmayan süt ırmakları olduğunu bildirir.'
            ],
            hadis: 'sut',
            cocuk: 'Süt içince Peygamberimiz gibi ağzını çalkala.',
            akilda: 'Bir bardak süt bile, düşünen için bir ibrettir.',
            kaynak: ['et-Tefsîru’l-müyesser, Nahl 66', 'Kur’an-ı Kerîm, Muhammed 15']
        },
        {
            id: 'bal', ad: 'Bal', grup: 'hayvan', renk: '#e0a100',
            b: 'عسل', adAyet: '47:15', okunus: 'asel', anlam: 'bal',
            ayetler: ['16:68-69', '47:15'], hayvan: { id: 'ari', ad: 'Arı' },
            kisa: 'Arıların, Rablerinin gösterdiği yolda yaptığı şifalı yiyecek.',
            aciklama: [
                'Nahl suresinde Allah’ın bal arısına dağlarda, ağaçlarda ve kovanlarda yuva edinmesini, sonra her çeşit üründen yemesini öğrettiği bildirilir. Arıların karınlarından, insanlara şifa olan çeşitli renklerde bal çıkar.',
                'Ayet, “Düşünen bir millet için bunda ibret vardır” diye biter.',
                'Muhammed suresinde cennet anlatılırken süzme bal ırmakları da sayılır.'
            ],
            not: 'Bal bir besindir; hastalıkta tedavi için doktora danışılır. Muhammed suresinde sayılan cennet içeceği dünyadaki içki gibi değildir: Sâffât suresinin 45-47. ayetleri cennetteki içeceğin baş ağrısı vermediğini ve sarhoş etmediğini bildirir.',
            hadis: 'tatli',
            cocuk: 'Bal yerken arıların emeğini düşün ve şükret.',
            akilda: 'Bal, Allah’ın arı eliyle verdiği bir nimettir; düşünen bunda ibret bulur.',
            kaynak: ['Kur’an-ı Kerîm, Sâffât 45-47']
        },
        {
            id: 'balik', ad: 'Balık', grup: 'hayvan', renk: '#2a8c9e',
            b: 'لحما طريا', adAyet: '16:14', okunus: 'lahm tarî', anlam: 'taze et',
            ayetler: ['16:14', '35:12'],
            kisa: 'Denizden çıkan taze et.',
            aciklama: [
                'Nahl suresinde, taze et yemeleri için denizi insanların hizmetine verenin Allah olduğu bildirilir. et-Tefsîru’l-müyesser bu taze eti balık diye açıklar.',
                'Fâtır suresinde iki denizin bir olmadığı söylenir: Birinin suyu tatlı ve kolay içimlidir, diğeri tuzlu ve acıdır. İkisinden de taze balık eti yenir.',
                'Her iki ayet de insanları şükretmeye çağırarak biter.'
            ],
            hadis: 'anber',
            cocuk: 'Denizi ve gölleri temiz tut; orası da Allah’ın nimetidir.',
            akilda: 'Tatlı sudan da tuzlu sudan da taze rızık çıkar; ikisi de şükür ister.',
            kaynak: ['et-Tefsîru’l-müyesser, Nahl 14']
        },
        // ---------------- Peygamber kıssalarında ----------------
        {
            id: 'kudret', ad: 'Kudret helvası ve bıldırcın', grup: 'kissa', renk: '#c58a5a',
            b: 'المن والسلوى', adAyet: '2:57', okunus: 'el-menn ve’s-selvâ', anlam: 'kudret helvası ve bıldırcın',
            ayetler: ['2:57', '20:80-81'], kissa: { ad: 'Hz. Mûsâ', p: 'musa' },
            kisa: 'Hz. Mûsâ’nın kavmine indirilen yiyecekler.',
            aciklama: [
                'Allah, Hz. Mûsâ’nın kavmini bulutla gölgelendirdi, onlara kudret helvası ve bıldırcın indirdi. Onlara, “Verdiğimiz rızıkların iyi ve güzel olanlarından yiyin” denildi.',
                'Fakat onlar bu nimetin değerini bilmedi. Ayet, onların Allah’a değil, kendilerine yazık ettiklerini bildirir.',
                'Tâhâ suresi aynı nimeti hatırlatır; rızıkların temizinden yemeyi ve aşırı gitmemeyi emreder.'
            ],
            gorusFarki: 'Meal, ayetteki “men” kelimesini kudret helvası, “selvâ” kelimesini bıldırcın diye çevirir. Kurtubî, “men”in ne olduğu konusunda farklı görüşler aktarır: bitkiden toplanan tatlı bir madde, tatlı bir zamk, bal ya da tatlı bir içecek. İbn Kesîr’e göre ise “men”, Allah’ın onlara emek harcatmadan verdiği yiyecek ve içeceklerin hepsidir.',
            cocuk: 'Önüne gelen yemeğe burun kıvırma, önce şükret.',
            akilda: 'Nimetin değerini bilmeyen, en çok kendine yazık eder.',
            kaynak: ['et-Tefsîru’l-müyesser, Bakara 57', 'Görüş farkı: Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, Bakara 57; İbn Kesîr, Tefsîru’l-Kur’âni’l-azîm, Bakara 57']
        },
        {
            id: 'sebze', ad: 'Soğan, sarımsak, mercimek ve hıyar', grup: 'kissa', renk: '#5d9a4b',
            b: 'بقلها وقثائها وفومها وعدسها وبصلها', adAyet: '2:61', okunus: 'baklihâ ve kıssâihâ ve fûmihâ ve adesihâ ve basalihâ', anlam: 'yerin sebzesi, hıyarı, sarımsağı, mercimeği, soğanı',
            ayetler: ['2:61'], kissa: { ad: 'Hz. Mûsâ', p: 'musa' },
            kisa: 'Hz. Mûsâ’nın kavminin, tek çeşit yemekten bıkıp istediği ürünler.',
            aciklama: [
                'Hz. Mûsâ’nın kavmi, “Bir çeşit yemeğe dayanamayacağız” dedi ve yerin bitirdiği sebze, hıyar, sarımsak, mercimek ve soğan istedi.',
                'Hz. Mûsâ onlara, “Hayırlı olanı daha düşük şeyle mi değiştirmek istiyorsunuz?” diye sordu ve istediklerini bir şehirde bulacaklarını söyledi.',
                'Ayetin sonunda anılan cezanın sebebi bu yiyecekler değildir. Ayet bunu Allah’ın ayetlerini inkâr etmelerine, haksız yere peygamberleri öldürmelerine ve taşkınlıklarına bağlar.'
            ],
            gorusFarki: 'Meal, ayetteki “fûm” kelimesini sarımsak diye çevirir. İbn Abbâs’tan hem sarımsak hem buğday açıklaması aktarılmıştır. Kurtubî, müfessirlerin çoğunun buğday dediğini yazar.',
            hadis: 'sarimsak',
            cocuk: 'Sofrada olanı küçümseme; önce elindeki nimetin değerini bil.',
            akilda: 'Hayırlı olanı daha düşük şeyle değiştirmemek gerekir.',
            kaynak: ['Görüş farkı: Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, Bakara 61; İbn Kesîr, Tefsîru’l-Kur’âni’l-azîm, Bakara 61']
        },
        {
            id: 'sofra', ad: 'Gökten inen sofra', grup: 'kissa', renk: '#b5703c',
            b: 'مائدة', adAyet: '5:112', okunus: 'mâide', anlam: 'sofra',
            ayetler: ['5:112-115'], kissa: { ad: 'Hz. Îsâ', p: 'isa' },
            kisa: 'Havarilerin Hz. Îsâ’dan istediği sofra.',
            aciklama: [
                'Havariler Hz. Îsâ’ya, “Rabbin bize gökten bir sofra indirebilir mi?” dediler. O da, “İnanıyorsanız Allah’tan sakının” dedi. Havariler o sofradan yemek, kalplerinin kanmasını ve Hz. Îsâ’nın doğru söylediğini bilmek istediklerini anlattılar.',
                'Hz. Îsâ, kendilerine ve sonra geleceklere bir bayram ve bir delil olsun diye Allah’tan bir sofra istedi. Allah sofrayı indireceğini, bundan sonra inkâr edenin ise ağır bir azap göreceğini bildirdi.',
                'Mâide suresi adını bu ayetlerde geçen “mâide” (sofra) kelimesinden alır. Sofrada hangi yiyeceklerin olduğunu ayet bildirmez.'
            ],
            gorusFarki: 'Müfessirlerin çoğuna göre sofra indirilmiştir; Taberî, Kurtubî ve İbn Kesîr de bu görüştedir. Mücâhid ve Hasan-ı Basrî’den ise sofranın indirilmediği görüşü aktarılır.',
            cocuk: 'Sofraya otururken “Bismillah”, kalkarken “Elhamdülillah” de.',
            akilda: 'Rızkı veren Allah’tır; Hz. Îsâ da sofrayı O’ndan istedi.',
            kaynak: ['Görüş farkı: Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, Mâide 115; İbn Kesîr, Tefsîru’l-Kur’âni’l-azîm, Mâide 115']
        },
        // ---------------- Örnek ve cennet nimetleri ----------------
        {
            id: 'hardal', ad: 'Hardal tanesi', grup: 'ornek', renk: '#b8921f',
            b: 'خردل', adAyet: '31:16', okunus: 'hardel', anlam: 'hardal',
            ayetler: ['31:16', '21:47'],
            kisa: 'Küçücük bir iş bile kaybolmaz diye örnek verilen tohum.',
            aciklama: [
                'Lokmân suresinde Lokman oğluna öğüt verir: İşlediği şey bir hardal tanesi ağırlığınca olsa, bir kayanın içinde, göklerde ya da yerin derinliklerinde bulunsa bile Allah onu ortaya koyar.',
                'Enbiyâ suresinde kıyamet günü doğru terazilerin kurulacağı ve hiç kimseye haksızlık edilmeyeceği bildirilir. Yapılan iş hardal tanesi kadar olsa bile ortaya konur.'
            ],
            hadis: 'iman',
            cocuk: 'Küçük bir iyilik de sayılır; hiçbirini küçümseme.',
            akilda: 'Hardal tanesi kadar küçük bir iş bile Allah katında kaybolmaz.',
            kaynak: []
        },
        {
            id: 'muz', ad: 'Muz', grup: 'ornek', renk: '#d9b02a',
            b: 'طلح', adAyet: '56:29', okunus: 'talh', anlam: 'muz ağacı',
            ayetler: ['56:27-34'],
            kisa: 'Cennette salkımları sarkmış ağaçların meyvesi.',
            aciklama: [
                'Vâkıa suresi, cennetteki bir topluluğun nimetlerini anlatır: dikensiz sedir ağaçları, salkımları sarkmış muz ağaçları, uzamış gölgeler ve akan sular.',
                'Oradaki bol meyveler bitip tükenmez, kimseye yasak da edilmez.'
            ],
            gorusFarki: 'Ayetteki “talh” kelimesini İbn Abbâs ve müfessirlerin çoğu muz diye açıklar; meal de böyledir. Hasan-ı Basrî bunun muz değil, serin gölgeli bir ağaç olduğunu; Ferrâ ve Ebû Ubeyde ise büyük, dikenli bir ağaç olduğunu söyler.',
            hadis: 'goz',
            cocuk: 'Cenneti düşün ve bugün bir iyilik yap.',
            akilda: 'Dünyadaki meyve biter; cennetin meyvesi bitip tükenmez.',
            kaynak: ['Görüş farkı: Taberî, Câmiu’l-beyân, Vâkıa 29; Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, Vâkıa 29']
        },
        {
            id: 'zencefil', ad: 'Zencefil', grup: 'ornek', renk: '#c2803a',
            b: 'زنجبيلا', adAyet: '76:17', okunus: 'zencebîl', anlam: 'zencefil',
            ayetler: ['76:8-10', '76:17-18'],
            kisa: 'Cennette iyilere sunulan içeceğe katılan tat.',
            aciklama: [
                'İnsân suresi, yiyeceği kendi canları çektiği hâlde yoksula, öksüze ve esire yediren iyileri anlatır. Onlar bunu yalnızca Allah rızası için yapar, karşılık ve teşekkür beklemezler.',
                'Aynı surede onlara cennette zencefil karışık bir tasla içirileceği ve oradaki pınarın adının “Selsebil” olduğu bildirilir.',
                'Kurtubî’ye göre Araplar, içine zencefil katılan içeceği güzel kokusu için severdi. Zencefil, Kur’an’da yalnızca bu surede geçer.'
            ],
            gorusFarki: 'Mücâhid ve Katâde’ye göre buradaki “zencebîl”, cennetteki bir pınarın adıdır.',
            hadis: 'ac',
            cocuk: 'Yemeğini, ihtiyacı olanla paylaş; teşekkür bekleme.',
            akilda: 'Karşılık beklemeden yemek yedirmek, cennetle müjdelenen iyilerin bir özelliğidir.',
            kaynak: ['Kurtubî, el-Câmi‘ li-ahkâmi’l-Kur’ân, İnsân 17']
        }
    ],
    // Hadisler: yiyecek sayfalarında (hadis alanı) ve Sofra adabı sayfasında (adab.sira) gösterilir.
    hadisler: {
        agac: {
            baslik: 'Müslümana benzeyen ağaç',
            metin: 'Peygamberimiz bir gün, “Ağaçlar arasında yaprağı düşmeyen bir ağaç vardır; o, Müslümana benzer. Bana onun hangi ağaç olduğunu söyleyin” buyurdu. Abdullah bin Ömer’in aklına hurma ağacı geldi, ama söylemeye utandı. Sahabiler sorunca Peygamberimiz, “O, hurma ağacıdır” buyurdu.',
            ravi: 'Abdullah bin Ömer', kaynak: 'Buhârî, İlim, 61; Müslim, Sıfâtü’l-münâfikīn, 2811',
            k: [['b', 61, 'Umar'], ['m', 2811, 'Umar']],
            ders: 'Yaprağını dökmeyen hurma ağacı gibi, Müslüman da iyiliğini her zaman sürdürür.',
            cocuk: 'Bildiğin bir cevabı söylemekten çekinme.'
        },
        ekin: {
            baslik: 'Kuşun yediği ekin',
            metin: 'Peygamberimiz şöyle buyurdu: “Bir Müslüman bir ağaç diker ya da ekin eker de ondan bir kuş, bir insan ya da bir hayvan yerse, bu onun için mutlaka bir sadaka olur.”',
            ravi: 'Enes bin Mâlik', kaynak: 'Buhârî, Hars ve müzâraa, 2320; Müslim, Müsâkât, 1553',
            k: [['b', 2320, 'Anas'], ['m', 1553, 'Anas']],
            ders: 'Ekip dikmek, başkalarının rızkına vesile olduğu için sevaptır.',
            cocuk: 'Bir ağaç dik; meyvesinden kuşlar yesin, sen de sevap kazan.'
        },
        sut: {
            baslik: 'Sütten sonra ağzı çalkalamak',
            metin: 'Peygamberimiz süt içti, sonra ağzını çalkaladı ve “Onun yağı vardır” buyurdu.',
            ravi: 'Abdullah bin Abbas', kaynak: 'Buhârî, Vudû’, 211; Müslim, Hayz, 358',
            k: [['b', 211, 'Abbas'], ['m', 358, 'Abbas']],
            ders: 'Yiyip içtikten sonra ağzı temizlemek güzel bir alışkanlıktır.'
        },
        tatli: {
            baslik: 'Peygamberimizin sevdiği tatlar',
            metin: 'Hz. Âişe, Peygamberimizin tatlıyı ve balı sevdiğini anlatmıştır.',
            ravi: 'Hz. Âişe', kaynak: 'Buhârî, Et‘ime, 5431; Müslim, Talâk, 1474',
            k: [['b', 5431, 'isha'], ['m', 1474, 'isha']],
            ders: 'Helal ve güzel yiyecekleri sevmekte bir sakınca yoktur.',
            cocuk: 'Tatlını arkadaşınla paylaş.'
        },
        anber: {
            baslik: 'Denizin attığı balık',
            metin: 'Câbir bin Abdullah anlattı: “Ebû Ubeyde’nin komutasında sefere çıkmıştık, çok acıktık. Deniz kıyıya, benzerini görmediğimiz, anber denen bir balık attı. On beş gün ondan yedik. Medine’ye dönünce bunu Peygamberimize anlattık. O da, ‘Yiyin; o, Allah’ın sizin için çıkardığı bir rızıktır. Yanınızda varsa bize de verin’ buyurdu.”',
            ravi: 'Câbir bin Abdullah', kaynak: 'Buhârî, Meğâzî, 4362; Müslim, Sayd ve zebâih, 1935',
            k: [['b', 4362, 'Jabir'], ['m', 1935, 'Jabir']],
            ders: 'Denizden çıkan yiyecek de Allah’ın verdiği bir rızıktır.'
        },
        sarimsak: {
            baslik: 'Kokusuyla rahatsız etmemek',
            metin: 'Peygamberimiz, “Sarımsak ya da soğan yiyen, mescidimizden uzak dursun, evinde otursun” buyurdu. Bir gün kendisine, içinde kokulu sebzeler olan bir kap getirildi. Onu yanındaki bir sahabiye verdirdi ve “Sen ye; ben, senin konuşmadığın biriyle konuşuyorum” buyurdu.',
            ravi: 'Câbir bin Abdullah', kaynak: 'Buhârî, Ezân, 855; Müslim, Mesâcid, 564',
            k: [['b', 855, 'Jabir'], ['m', 564, 'Jabir']],
            ders: 'Bu yiyecekleri yemek yasak değildir; ama kokusuyla camide ve toplulukta kimseyi rahatsız etmemek gerekir.',
            cocuk: 'Soğan ya da sarımsak yediysen, kalabalığa girmeden önce ağzını temizle.'
        },
        iman: {
            baslik: 'Hardal tanesi kadar iman',
            metin: 'Peygamberimiz, cennetlikler cennete, cehennemlikler cehenneme girdikten sonra Allah’ın, “Kalbinde hardal tanesi ağırlığınca iman olanı çıkarın” buyuracağını haber verdi.',
            ravi: 'Ebû Saîd el-Hudrî', kaynak: 'Buhârî, Îmân, 22; Müslim, Îmân, 184',
            k: [['b', 22, 'Khudri'], ['m', 184, 'Khudri']],
            ders: 'Kalpteki iman küçücük de olsa Allah katında değerlidir.'
        },
        goz: {
            baslik: 'Hiçbir gözün görmediği nimetler',
            metin: 'Peygamberimiz, Allah’ın şöyle buyurduğunu bildirdi: “İyi kullarım için hiçbir gözün görmediği, hiçbir kulağın işitmediği ve hiçbir insanın aklına gelmeyen nimetler hazırladım.”',
            ravi: 'Ebû Hüreyre', kaynak: 'Buhârî, Bed’ü’l-halk, 3244; Müslim, Cennet, 2824',
            k: [['b', 3244, 'Abu Hurair'], ['m', 2824, 'Abu Hurair']],
            ders: 'Cennetin nimetleri, dünyada bildiklerimizle ölçülemeyecek kadar güzeldir.'
        },
        ac: {
            baslik: 'Aç olanı doyurmak',
            metin: 'Peygamberimiz şöyle buyurdu: “Aç olana yemek yedirin, hastayı ziyaret edin, esiri kurtarın.”',
            ravi: 'Ebû Mûsâ el-Eş‘arî', kaynak: 'Buhârî, Et‘ime, 5373',
            k: [['b', 5373, 'Abu Musa']],
            ders: 'Yemek yedirmek, Müslümanın en güzel işlerinden biridir.',
            cocuk: 'Beslenme çantandakini, yiyeceği olmayan arkadaşınla paylaş.'
        },
        besmele: {
            baslik: 'Besmele, sağ el, önünden yemek',
            metin: 'Ömer bin Ebû Seleme anlattı: “Çocukken Peygamberimizin himayesindeydim. Yemekte elim kabın her yanında dolaşırdı. Peygamberimiz bana, ‘Ey çocuk! Allah’ın adını an, sağ elinle ye ve önünden ye’ buyurdu. Ondan sonra hep böyle yedim.”',
            ravi: 'Ömer bin Ebû Seleme', kaynak: 'Buhârî, Et‘ime, 5376; Müslim, Eşribe, 2022',
            k: [['b', 5376, 'Salama'], ['m', 2022, 'Salama']],
            ders: 'Yemeğe besmeleyle başlanır, sağ elle ve önünden yenir.',
            cocuk: 'Yemeğe “Bismillah” diyerek başla.'
        },
        kusur: {
            baslik: 'Yemeği kötülememek',
            metin: 'Ebû Hüreyre şöyle dedi: “Peygamberimiz hiçbir yemeği kötülemedi. Canı isterse yer, istemezse bırakırdı.”',
            ravi: 'Ebû Hüreyre', kaynak: 'Buhârî, Et‘ime, 5409; Müslim, Eşribe, 2064',
            k: [['b', 5409, 'Abu Hurair'], ['m', 2064, 'Abu Hurair']],
            ders: 'Sevmediğimiz bir yemeği kötülemeyiz; yemesek de nimete saygı gösteririz.',
            cocuk: 'Sevmediğin yemek için “iğrenç” deme; “Teşekkür ederim” de.'
        },
        paylas: {
            baslik: 'İki kişinin yemeği üç kişiye yeter',
            metin: 'Peygamberimiz şöyle buyurdu: “İki kişinin yemeği üç kişiye, üç kişinin yemeği dört kişiye yeter.”',
            ravi: 'Ebû Hüreyre', kaynak: 'Buhârî, Et‘ime, 5392; Müslim, Eşribe, 2058',
            k: [['b', 5392, 'Abu Hurair'], ['m', 2058, 'Abu Hurair']],
            ders: 'Paylaşılan yemek bereketlenir; sofrada bir kişiye daha yer vardır.',
            cocuk: 'Sofrana bir arkadaşını davet et.'
        },
        lokma: {
            baslik: 'Düşen lokma',
            metin: 'Peygamberimiz şöyle buyurdu: “Birinizin lokması düşerse onu alsın, üzerindekini temizleyip yesin, şeytana bırakmasın. Çünkü bereketin, yemeğin neresinde olduğunu bilmez.”',
            ravi: 'Câbir bin Abdullah', kaynak: 'Müslim, Eşribe, 2033',
            k: [['m', 2033, 'Jabir']],
            ders: 'Bir lokma bile değerlidir; yiyecek ziyan edilmez.',
            cocuk: 'Tabağında yemek bırakma, ekmeği çöpe atma.'
        },
        yarim: {
            baslik: 'Yarım hurma da olsa',
            metin: 'Peygamberimiz şöyle buyurdu: “Yarım hurma vererek de olsa kendinizi ateşten koruyun.”',
            ravi: 'Adî bin Hâtim', kaynak: 'Buhârî, Zekât, 1417; Müslim, Zekât, 1016',
            k: [['b', 1417, 'Adi'], ['m', 1016, 'Adi']],
            ders: 'Paylaşılan şey az da olsa Allah katında değerlidir.',
            cocuk: 'Elindeki az da olsa paylaşabilirsin.'
        },
        hamd: {
            baslik: 'Yiyince ve içince hamd etmek',
            metin: 'Peygamberimiz şöyle buyurdu: “Allah, bir şey yiyince ondan dolayı kendisine hamd eden, bir şey içince ondan dolayı kendisine hamd eden kulundan razı olur.”',
            ravi: 'Enes bin Mâlik', kaynak: 'Müslim, Zikir, 2734',
            k: [['m', 2734, 'Anas']],
            ders: 'Yemekten sonra “Elhamdülillah” demek, Allah’ın hoşnut olduğu bir şükürdür.',
            cocuk: 'Sofradan kalkarken “Elhamdülillah” de.'
        }
    },
    adab: {
        giris: 'Kur’an, helal ve temiz olandan yemeyi, israf etmemeyi ve şükretmeyi öğretir. Peygamberimiz de sofrada nasıl davranacağımızı göstermiştir.',
        ayetler: ['2:168', '7:31', '16:114'],
        aciklama: [
            'Bakara suresi bütün insanlara seslenir ve yeryüzündeki temiz ve helal şeylerden yemelerini ister.',
            'A‘râf suresi “Yiyin için fakat israf etmeyin” der; Allah israf edenleri sevmez.',
            'Nahl suresi, helal ve temiz rızıktan yiyip Allah’ın nimetine şükretmeyi emreder.'
        ],
        sira: ['besmele', 'kusur', 'paylas', 'lokma', 'ac', 'yarim', 'hamd'],
        akilda: 'Helal ve temiz olandan ye, israf etme, paylaş ve şükret.'
    }
};
