// Ezberler — "Aşr-ı Şerifler" bölümü üretici
// --------------------------------------------
// Namazda zamm-ı sure olarak okunan ayet gruplarını (aşırları) docs/ezberler/data.js içine
// "asirlar" bölümü olarak yazar (bölüm varsa yerine koyar; Sureler bölümünden hemen sonra).
// Liste: "Mektep – Namaz Sureleri Öneri Listesi - Ayet Aralıkları.xlsx" ("data.js aralığı" sütunu).
//
// 1. Arapça: Tanzil Quran Text (Simple), değiştirilmeden; sure başında besmele kesilir.
// 2. Meal: Diyanet İşleri Başkanlığı (Tanzil, tr.diyanet). Bu mealde birleşik yazılmış ayet grupları
//    grubun ilk satırına bir kez yazılır (satırda "grup": "30-32"). Grup aralığın dışına taşarsa üretici durur.
// 3. Okunuş: Türkçe Latin harfli okunuş (qurandatabase.org; fawazahmed0/quran-api "tur-latinalphabet1").
//    Ayet sonundaki parantezli vasıl (geçiş) biçimleri atılır; ayet sonunda durulmuş biçim kalır.
//    Her satır Arapça metnin ünsüz iskeletiyle denetlenir (tools/lib/okunus-iskelet.mjs); tutmazsa durur.
// 4. Kıraat: her satıra EveryAyah dosya kodu (SSSAAA) yazılır; uygulama Suûd eş-Şüreym kaydını çalar.
// Kısa açıklama, "Akılda kalsın" ve kaynak aşağıdaki listede elle yazılmıştır.
//
// Kullanım:  node tools/ezberler-asirlar.mjs [indirilmiş dosyaların klasörü]
//            ardından: node tools/ezberler-anlatim.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { edition, parseRef, SURE } from './lib/tanzil-ayetler.mjs';
import { arIskelet, trIskelet } from './lib/okunus-iskelet.mjs';

const ZAMM = 'Namazda zamm-ı sure olarak okunur.';
const DIB_AS = "DİB Hafızlık Tekrar Programı 2024 (Aşr-ı Şerifler)";
const DIB_YAZ = "DİB Gençliğe Yönelik Yaz Kur'an Kursları Öğretim Programı 2024 (ezber konuları)";

// ref: "sure:ilk-son" · ad: bilinen adı · konu: listede kısa konu · nezaman: namazda nerede okunur
const LISTE = [
    { ref: '2:1-5', ad: 'Elif Lâm Mîm', konu: "Kur'an'ın yol gösterişi ve müttakîlerin vasıfları", nezaman: `${ZAMM} Bakara suresinin ilk beş ayetidir.`,
      tefsir: "Bakara suresi harf-i mukattaa ile açılır. Ayetler Kur'an'ı, doğruluğu şüphe götürmeyen ve Allah'a karşı gelmekten sakınanlara yol gösteren kitap olarak tanıtır. Ardından bu kimselerin vasıflarını sayar: gayba inanırlar, namazı kılarlar, verilen rızıktan infak ederler, önceki kitaplara ve ahirete kesin olarak inanırlar.",
      akilda: "Kur'an yol gösterir; ondan yararlanan, inanan ve namazını kılan kimsedir.", kaynak: DIB_YAZ },
    { ref: '2:255-257', ad: "Âyetü'l-Kürsî ve devamı", konu: "Allah'ın sıfatları; dinde zorlama yoktur", nezaman: ZAMM, not: "Âyetü'l-Kürsî, yani 255. ayet, Zikirler bölümünde tek başına da vardır.",
      tefsir: "Âyetü'l-Kürsî, Allah'ın diri olduğunu, her şeyi ayakta tuttuğunu, ilminin ve hükümranlığının gökleri ve yeri kuşattığını anlatır. Peygamberimiz, Übey b. Kâ'b'ın bu ayeti Kur'an'ın en büyük ayeti olarak söylemesini onaylamıştır. Devamındaki ayetler dinde zorlama olmadığını ve Allah'ın, inananları karanlıklardan aydınlığa çıkaran dostları olduğunu bildirir.",
      akilda: "O'nun ilmi ve hükmü her şeyi kuşatır; O'na inanan, kopmayan kulpa tutunmuştur.", kaynak: `Müslim, Salâtü'l-müsâfirîn, 810; ${DIB_YAZ}` },
    { ref: '2:285-286', ad: 'Âmenerrasûlü', konu: 'İmanın esasları ve Bakara suresini kapatan dua', nezaman: `${ZAMM} Yatsı namazından sonra okunması yaygın bir gelenektir.`,
      tefsir: "Bakara suresinin son iki ayetidir. Peygamberin ve müminlerin Allah'a, meleklerine, kitaplarına ve peygamberlerine iman ettiğini, işitip itaat ettiklerini bildirir. Allah'ın kimseye gücünün üstünde yük yüklemediğini haber verir ve af, bağışlanma ve yardım dileyen bir duayla biter. Peygamberimiz, bu iki ayeti geceleyin okuyana bunların yeteceğini bildirmiştir.",
      akilda: "İman ettik, işittik, itaat ettik; gücümüzün yetmediğini Rabbimizden affetmesini dileriz.", kaynak: `Buhârî, Fezâilü'l-Kur'ân, 5009; Müslim, Salâtü'l-müsâfirîn, 807; ${DIB_YAZ}` },
    { ref: '59:21-24', ad: 'Lev Enzelnâ / Hüvallâhüllezî', konu: "Kur'an'ın azameti; Allah'ın güzel isimleri", nezaman: `${ZAMM} Sabah ve akşam namazlarından sonra okunması yaygın bir gelenektir.`,
      tefsir: "Haşr suresinin son dört ayetidir. Kur'an bir dağa indirilseydi, dağın Allah korkusuyla parça parça olacağını bir misalle anlatır. Ardından Allah'ı güzel isimleriyle tanıtır: görüleni ve görülmeyeni bilen, hükümran, kutsal, esenlik ve güven veren, yaratan ve şekil veren. Göklerde ve yerde olanların O'nu tesbih ettiğini bildirir.",
      akilda: "Kur'an'ın ağırlığını dağ taşıyamazdı; en güzel isimler Allah'ındır.", kaynak: DIB_YAZ },
    { ref: '48:27-29', ad: 'Lekad Sadakallâhu', konu: "Rüyanın doğrulanması; \"Muhammed Allah'ın elçisidir\"", nezaman: `${ZAMM} Öğle namazından sonra okunması yaygın bir gelenektir.`,
      tefsir: "Fetih suresinin son üç ayetidir. Allah'ın, Peygamberinin Mescid-i Haram'a güven içinde girileceğine dair rüyasını doğruladığını bildirir. Peygamberini doğru yol rehberi ve hak din ile gönderenin Allah olduğunu söyler. Son ayet, Peygamberimizle beraber olanların birbirine merhametini, rükû ve secdelerini ve yüzlerindeki secde izini anlatır.",
      akilda: "Muhammed Allah'ın elçisidir; onunla beraber olanlar birbirine merhametlidir.", kaynak: `${DIB_AS}, Hz. Muhammed` },
    { ref: '9:128-129', ad: 'Lekad Câeküm', konu: "Peygamberimizin ümmetine düşkünlüğü; \"Hasbiyallâh\"", nezaman: `${ZAMM} İki uzun ayettir.`,
      tefsir: "Tevbe suresinin son iki ayetidir. İnananlara, sıkıntıya uğramaları kendisine ağır gelen, onlara düşkün, şefkatli ve merhametli bir peygamber geldiğini bildirir. Son ayet, yüz çevirenlere karşı Allah'ın yeteceğini ve yalnız O'na güvenmeyi öğretir.",
      akilda: "Peygamberimiz ümmetine düşkündür; mümin, Allah bana yeter der.", kaynak: `${DIB_AS}, Hz. Peygambere İtaat` },
    { ref: '3:26-27', ad: "Kulillâhümme Mâlike'l-Mülk", konu: 'Mülkün ve izzetin sahibi Allah’tır', nezaman: `${ZAMM} İki uzun ayettir.`,
      tefsir: "Mülkün sahibinin Allah olduğunu; mülkü dilediğine verip dilediğinden aldığını, dilediğini aziz kılıp dilediğini alçalttığını bildirir. Hayrın O'nun elinde olduğunu söyler. Geceyi gündüze, gündüzü geceye katan, ölüden diri, diriden ölü çıkaran ve dilediğini hesapsız rızıklandıranın da O olduğunu anlatır.",
      akilda: "Mülk de izzet de Allah'ındır; hayır O'nun elindedir.", kaynak: 'Diyanet aşır listesinde yer almaz; Türkiye’de yaygın olarak ezberlenir.' },
    { ref: '3:18-19', ad: 'Şehidallâhu', konu: "Tevhide şahitlik; Allah katında din İslâm'dır", nezaman: ZAMM,
      tefsir: "Allah'ın, meleklerin ve adaleti gözeten ilim sahiplerinin, O'ndan başka ilâh olmadığına şahitlik ettiğini bildirir. Allah katında dinin İslâm olduğunu söyler. Kitap verilenlerin, kendilerine ilim geldikten sonra aralarındaki ihtiras yüzünden ayrılığa düştüklerini haber verir.",
      akilda: 'Tevhide Allah, melekler ve ilim sahipleri şahittir.', kaynak: `${DIB_AS}, Hak Din İslam (16-20. ayetler içinde)` },
    { ref: '3:190-194', ad: "İnne fî Halkıs-Semâvâti", konu: 'Kâinat üzerine tefekkür ve akıl sahiplerinin duası', nezaman: `${ZAMM} Gece namazında da okunur.`,
      tefsir: "Göklerin ve yerin yaratılışında, gece ile gündüzün art arda gelişinde akıl sahipleri için deliller olduğunu bildirir. Akıl sahipleri ayakta, otururken ve yan yatarken Allah'ı anar, yaratılışı düşünür ve Rablerinin bunu boşuna yaratmadığını söyleyerek dua ederler. Peygamberimiz gece uyandığında Âl-i İmrân suresinin son on ayetini okurdu; bu ayetler onların başıdır.",
      akilda: 'Kâinatı düşünen, Rabbinin onu boşuna yaratmadığını anlar.', kaynak: `Buhârî, Vudû, 183; ${DIB_AS}` },
    { ref: '41:30-32', ad: 'İnnellezîne Kâlû Rabbünallâh', konu: 'İstikamet; meleklerin müminlere müjdesi', nezaman: ZAMM,
      tefsir: "Rabbimiz Allah'tır deyip sonra doğrulukta devam edenlere meleklerin indiğini bildirir. Melekler onlara korkmamalarını ve üzülmemelerini söyler, vaat edilen cenneti müjdeler. Dünyada da ahirette de onların dostu olduklarını haber verirler.",
      akilda: 'Rabbimiz Allah deyip dosdoğru yürüyene melekler dost olur.', kaynak: `${DIB_AS}, Kur'an ve İstikamet (26-32. ayetler)` },
    { ref: '41:33-36', ad: 'Ve Men Ahsenü Kavlen', konu: "Allah'a davet; kötülüğe iyilikle karşılık", nezaman: ZAMM, not: 'Bu aralığın hemen ardından, 37. ve 38. ayetlerde secde ayeti gelir; aralık 36. ayette bittiği için secde gerekmez.',
      tefsir: "Allah'a çağıran, yararlı iş işleyen ve kendini Allah'a verdiğini söyleyenden daha güzel sözlü kimse olmadığını bildirir. İyilikle kötülüğün bir olmadığını; kötülüğü en güzel şekilde savmanın, düşmanı yakın bir dosta çevirebileceğini öğretir. Şeytan dürttüğünde Allah'a sığınmayı emreder.",
      akilda: 'Kötülüğü en güzel şekilde sav; düşman dost olur.', kaynak: `${DIB_AS}, Allah'a Davet` },
    { ref: '25:63-77', ad: 'İbâdurrahmân', konu: "Rahmân'ın kullarının vasıfları ve aile duası", nezaman: `${ZAMM} Uzun olduğundan iki rekâta bölünerek de okunabilir.`,
      tefsir: "Rahmân'ın kullarının vasıflarını sayar: yeryüzünde tevazu ile yürür, bilgisizlere yumuşak söz söyler, geceyi kıyam ve secdeyle geçirir, harcamada orta yolu tutarlar. Allah'a ortak koşmaktan, haksız yere cana kıymaktan ve zinadan uzak dururlar; tevbe edenin kötülüklerini Allah iyiliklere çevirir. Eşlerinden ve çocuklarından göz aydınlığı isteyen dua da bu ayetlerdedir.",
      akilda: "Rahmân'ın kulu tevazu ile yürür, dengeli harcar, ailesi için dua eder.", kaynak: `${DIB_AS}, Aile ve Dua (71-77. ayetler)` },
    { ref: '2:152-157', ad: 'Fezkürûnî / İnnâ Lillâh', konu: 'Zikir, sabır ve musibette teslimiyet', nezaman: ZAMM,
      tefsir: "Beni anın, ben de sizi anayım buyruğuyla başlar; şükretmeyi ve sabır ile namazla yardım istemeyi öğretir. Allah yolunda öldürülenlerin diri olduğunu bildirir. Korku, açlık ve kayıplarla denenen ve musibet anında Allah'a ait olduklarını ve O'na döneceklerini söyleyen sabırlıları müjdeler.",
      akilda: "Allah'ı anan anılır; musibette İnnâ lillâh diyen sabırlıdır.", kaynak: `${DIB_AS}, Şehitlik-Ölüm` },
    { ref: '18:1-10', ad: "Kehf'in İlk On Ayeti", konu: "Kur'an'ın uyarısı; Ashâb-ı Kehf'in duası", nezaman: ZAMM,
      tefsir: "Allah'ın kuluna eğrilik bulunmayan, dosdoğru kitabı indirdiğini; onunla inanıp yararlı iş yapanları müjdelediğini ve Allah çocuk edindi diyenleri uyardığını bildirir. Yeryüzündeki süsün bir imtihan olduğunu anlatır ve mağaraya sığınan gençlerin rahmet ve doğruluk isteyen duasıyla biter. Peygamberimiz, Kehf suresinin başından on ayeti ezberleyenin Deccâl'den korunacağını bildirmiştir.",
      akilda: 'Dünya süsü bir imtihandır; mağaradaki gençler gibi Rabbinden rahmet ve doğruluk iste.', kaynak: "Müslim, Salâtü'l-müsâfirîn, 809" },
    { ref: '2:136', ad: 'Kûlû Âmennâ Billâhi', konu: 'Bütün peygamberlere indirilene iman', nezaman: 'Sabah namazının sünnetinin birinci rekâtında okunur.',
      tefsir: "Müminlere, Allah'a ve İbrahim, İsmail, İshak, Yakub, Musa ve İsa ile bütün peygamberlere indirilene, aralarında ayrım yapmadan inandıklarını söylemelerini emreder. Peygamberimiz sabah namazının sünnetinin birinci rekâtında bu ayeti okurdu.",
      akilda: 'Peygamberler arasında ayrım yapmadan hepsine inanırız; biz Allah’a teslim olanlarız.', kaynak: "Müslim, Salâtü'l-müsâfirîn, 727" },
    { ref: '3:64', ad: "Kul Yâ Ehle'l-Kitâbi Teâlev", konu: 'Yalnız Allah’a kulluğa, ortak söze davet', nezaman: 'Sabah namazının sünnetinin ikinci rekâtında okunur.', not: "Müslim'deki başka bir rivayette ikinci rekâtta Âl-i İmrân suresinin 52. ayeti okunur.",
      tefsir: "Kitap ehlini, yalnız Allah'a kulluk etmek, O'na ortak koşmamak ve birbirini rab edinmemek üzere ortak bir söze çağırır. Yüz çevirirlerse müminlere, Müslüman olduklarına şahit olunmasını söylemelerini öğretir. Peygamberimiz sabah namazının sünnetinin ikinci rekâtında bu ayeti okurdu.",
      akilda: 'Ortak söz şudur: yalnız Allah’a kulluk.', kaynak: "Müslim, Salâtü'l-müsâfirîn, 727" },
    { ref: '2:183-186', ad: 'Kütibe Aleykümüs-Sıyâm', konu: 'Oruç ve Ramazan; "Kullarım beni sorarsa"', nezaman: `${ZAMM} Ramazan ayında okunması yaygındır.`,
      tefsir: "Orucun, önceki ümmetlere olduğu gibi müminlere de takva için farz kılındığını bildirir; hasta ve yolcunun tutamadığı günleri sonra tutacağını söyler. Kur'an'ın Ramazan ayında indirildiğini haber verir. 186. ayette Allah, kullarına yakın olduğunu ve dua edenin duasına icabet ettiğini bildirir.",
      akilda: 'Oruç takva içindir; Allah kuluna yakındır, duasına icabet eder.', kaynak: `${DIB_AS}, Ramazan ve Oruç` },
    { ref: '3:102-108', ad: "Va'tasımû Bi Hablillâh", konu: 'Takva, birlik ve beraberlik', nezaman: ZAMM,
      tefsir: "Allah'tan gereği gibi sakınmayı ve ancak Müslüman olarak can vermeyi emreder. Hep birlikte Allah'ın ipine sarılmayı, ayrılığa düşmemeyi ve düşmanken kalpleri birleştiren nimeti anmayı öğütler. Müminlerin içinden iyiliğe çağıran ve kötülükten alıkoyan bir topluluk bulunmasını ister.",
      akilda: "Hep birlikte Allah'ın ipine sarılın, ayrılmayın.", kaynak: `${DIB_AS}, Birlik-Beraberlik` },
    { ref: '3:1-9', ad: "Âl-i İmrân'ın Başı / Rabbenâ Lâ Tüzığ", konu: "Kur'an ve ilim; sapmamak için dua", nezaman: ZAMM,
      tefsir: "Allah'ın, kendisinden önceki kitapları doğrulayan Kur'an'ı indirdiğini, Tevrat ve İncil'i de daha önce indirdiğini bildirir. Kitapta temel olan kesin anlamlı ayetlerle başka anlamlara da gelebilen ayetler bulunduğunu anlatır. Doğru yola erdirdikten sonra kalplerin kaydırılmaması için yapılan dua da bu ayetlerdedir.",
      akilda: 'Rabbimiz, bizi doğru yola erdirdikten sonra kalplerimizi kaydırma.', kaynak: `${DIB_AS}, Kur'an ve İlim` },
    { ref: '6:160-165', ad: 'Kul İnnenî Hedânî / İnne Salâtî', konu: 'İhlas: namazım ve hayatım Allah içindir', nezaman: ZAMM,
      tefsir: "İyiliğe on kat karşılık verildiğini, kötülüğün ise yalnız misliyle cezalandırıldığını bildirir. Peygamberimize, namazının, ibadetlerinin, hayatının ve ölümünün âlemlerin Rabbi Allah için olduğunu söylemesi emredilir. Kimsenin başkasının yükünü taşımayacağını ve insanın yeryüzünde halife kılınarak denendiğini haber verir.",
      akilda: 'Namazım, ibadetim, hayatım ve ölümüm Allah içindir.', kaynak: `${DIB_AS}, İhlas ve İstikamet` },
    { ref: '10:61-65', ad: 'Elâ İnne Evliyâallâh', konu: "Allah'ın dostlarına korku ve üzüntü yoktur", nezaman: ZAMM,
      tefsir: "Yapılan her işin ve okunan her ayetin Allah tarafından görüldüğünü; yerde ve gökte zerre kadar bir şeyin O'ndan gizli kalmadığını bildirir. Allah'ın dostlarına korku olmadığını, onların iman edip Allah'a karşı gelmekten sakınanlar olduğunu söyler. Dünyada da ahirette de müjdenin onlara ait olduğunu haber verir.",
      akilda: "Allah'ın dostları iman edip sakınanlardır; onlara korku yoktur.", kaynak: `${DIB_AS}, Allah'ın Dostları` },
    { ref: '14:35-41', ad: "Rabbic'alnî Mukîmes-Salâti", konu: 'Hz. İbrahim’in aile ve namaz duası', nezaman: ZAMM, not: 'Son ayet, Namaz Duaları bölümündeki Rabbenağfirlî duasıdır.',
      tefsir: "Hz. İbrahim'in dualarını aktarır: Mekke'nin güvenli kılınmasını, kendisinin ve çocuklarının putlara tapmaktan uzak tutulmasını ister; ailesini namaz kılsınlar diye Allah'ın kutsal evinin yanına yerleştirdiğini söyler. Yaşlılığında kendisine İsmail ve İshak'ı veren Allah'a hamdeder. Kendisinin ve çocuklarının namaz kılanlardan olmasını ister ve anne babası ile müminlerin bağışlanmasını diler.",
      akilda: 'Rabbim, beni ve çocuklarımı namaz kılanlardan eyle.', kaynak: `${DIB_AS}, Aile ve Dua` },
    { ref: '17:78-84', ad: "Ekımis-Salâte / Kur'an Şifadır", konu: "Namaz vakitleri, teheccüd; Kur'an şifa ve rahmettir", nezaman: ZAMM,
      tefsir: "Güneşin batıya yönelmesinden gecenin kararmasına kadar ve sabah vakti namaz kılmayı emreder; sabah namazına meleklerin şahit olduğunu bildirir. Peygamberimize gece fazladan namaz kılması emredilir. Hakkın gelip batılın yok olacağını ve Kur'an'ın müminlere şifa ve rahmet olduğunu haber verir.",
      akilda: "Kur'an müminlere şifa ve rahmettir.", kaynak: `${DIB_AS}, Kur'an: Şifa ve Rahmet` },
    { ref: '18:107-110', ad: 'Kul İnnemâ Ene Beşerun', konu: "Firdevs müjdesi; Allah'ın sözlerinin tükenmezliği; ihlas", nezaman: ZAMM,
      tefsir: "İnanıp yararlı iş işleyenlerin konaklarının Firdevs cennetleri olduğunu bildirir. Denizler mürekkep olsa Rabbin sözlerinin tükenmeyeceğini anlatır. Peygamberimize kendisinin de bir insan olduğunu ve ilâhın tek olduğunu söylemesi emredilir; Rabbine kavuşmayı uman, yararlı iş işlesin ve kulluğuna kimseyi ortak etmesin.",
      akilda: 'Rabbine kavuşmayı uman, salih amel işler ve O’na kimseyi ortak koşmaz.', kaynak: `${DIB_AS}, Allah Birdir (102-110. ayetler)` },
    { ref: '22:77-78', ad: 'Yâ Eyyühellezîne Âmenürkeû', konu: 'Rükû, secde ve Allah yolunda gayret', nezaman: ZAMM, not: '77. ayet Şâfiî mezhebine göre secde ayetidir; Hanefî mezhebinde bu ayette secde yoktur.',
      tefsir: "Müminlere rükû etmeyi, secdeye varmayı, Rablerine kulluk etmeyi ve iyilik yapmayı emreder. Allah yolunda gereği gibi çalışmayı; Allah'ın onları seçtiğini ve dinde bir zorluk kılmadığını bildirir. Namazı kılmayı, zekâtı vermeyi ve Allah'a sarılmayı emrederek biter.",
      akilda: 'Rükû et, secde et, Rabbine kulluk et; dinde zorluk yoktur.', kaynak: `${DIB_AS}, Allah İçin İbadet ve Cihat` },
    { ref: '23:1-11', ad: 'Kad Eflaha', konu: 'Namazında huşû içinde olan müminler', nezaman: ZAMM,
      tefsir: "Kurtuluşa eren müminlerin vasıflarını sayar: namazlarında huşû içindedirler, boş şeylerden yüz çevirirler, zekâtlarını verirler, iffetlerini korurlar, emanetlerine ve sözlerine riayet ederler, namazlarını gözetirler. Bu vasıfları taşıyanların Firdevs cennetine vâris olacağını bildirir.",
      akilda: 'Kurtuluş, namazda huşû ile başlar, namazı gözetmekle tamamlanır.', kaynak: 'Diyanet aşır listesinde yer almaz; namazla doğrudan ilgili olduğu için yaygın olarak ezberlenir.' },
    { ref: '24:35-38', ad: "Âyetü'n-Nûr", konu: 'Allah göklerin ve yerin nurudur', nezaman: ZAMM,
      tefsir: "Allah'ın göklerin ve yerin nuru olduğunu bir kandil yuvası, cam ve mübarek zeytin ağacı misaliyle anlatır: nur üstüne nurdur. Allah'ın adının anılmasına izin verdiği evlerde, ticaretin ve alışverişin Allah'ı anmaktan, namazdan ve zekâttan alıkoymadığı kimselerin sabah akşam O'nu tesbih ettiğini bildirir.",
      akilda: 'Nur üstüne nur: Allah dilediğini nuruna kavuşturur.', kaynak: DIB_AS },
    { ref: '30:20-27', ad: 'Ve Min Âyâtihî', konu: "Allah'ın varlığının delilleri; eşler arasında sevgi ve rahmet", nezaman: `${ZAMM} 21. ayet nikâhta da okunur.`,
      tefsir: "Allah'ın varlığının delillerini sayar: insanın topraktan yaratılması, eşler arasında sevgi ve rahmet, dillerin ve renklerin farklılığı, gece uyku ve gündüz rızık arama, şimşek ve yağmur, göğün ve yerin ayakta durması. Önce yaratanın ve ölümden sonra tekrar diriltenin O olduğunu bildirir.",
      akilda: 'Eşler arasındaki sevgi ve rahmet de O’nun ayetlerindendir.', kaynak: `${DIB_AS}, Aile` },
    { ref: '31:12-19', ad: "Lokmân'ın Öğütleri", konu: 'Şirk koşmamak, anne babaya iyilik, namaz ve tevazu', nezaman: ZAMM,
      tefsir: "Allah'ın Lokmân'a hikmet verdiğini ve onun oğluna verdiği öğütleri aktarır: Allah'a ortak koşma; namazı kıl, iyiliği emret, kötülükten alıkoy, başına gelene sabret; böbürlenme, yürüyüşünde ölçülü ol ve sesini kıs. Araya giren ayetlerde Allah insana anne babasına iyi davranmasını emreder.",
      akilda: 'Ortak koşma, namazı kıl, sabret, tevazu ile yürü.', kaynak: `${DIB_AS}, Çocuk ve Din Eğitimi` },
    { ref: '33:41-48', ad: 'Yâ Eyyühen-Nebiyyü İnnâ Erselnâke', konu: "Allah'ı çok anmak; Peygamberimizin vasıfları", nezaman: `${ZAMM} Mevlit ve kandillerde de okunur.`,
      tefsir: "Müminlere Allah'ı çok anmayı ve sabah akşam tesbih etmeyi emreder; Allah'ın ve meleklerinin onları karanlıklardan aydınlığa çıkarmak için rahmet ettiğini bildirir. Peygamberimizi şahit, müjdeci, uyarıcı, Allah'ın izniyle O'na çağıran ve aydınlatan bir ışık olarak tanıtır.",
      akilda: 'Allah’ı çok anın; Peygamberimiz yolu aydınlatan bir ışıktır.', kaynak: `${DIB_AS}, Son Peygamber Hz. Muhammed` },
    { ref: '36:1-12', ad: "Yâsîn'in Başı", konu: "Kur'an'a yemin; peygamberliğin teyidi", nezaman: ZAMM,
      tefsir: "Hikmetli Kur'an'a yemin ederek Peygamberimizin doğru yol üzere gönderilmiş peygamberlerden olduğunu bildirir. Uyarıdan ancak Kur'an'a uyan ve görmediği hâlde Rahmân'dan korkan kimsenin yararlanacağını söyler. Ölüleri diriltenin, yapılanları ve geride bırakılan izleri yazanın Allah olduğunu haber verir.",
      akilda: "Kur'an'a uyan ve Rahmân'dan korkan uyarıdan yararlanır; her iz yazılır.", kaynak: 'DİB Din Görevlileri Mülakat Kaynakları (Yâsîn suresi)' },
    { ref: '36:77-83', ad: 'Evelem Yeral-İnsân / İnnemâ Emruhû', konu: "Ölümden sonra diriliş; \"Ol\" deyince olması", nezaman: ZAMM,
      tefsir: "Bir damla sudan yaratılan insanın çürümüş kemikleri kimin dirilteceğini sormasına cevap verir: onları ilk defa yaratan diriltecektir. Gökleri ve yeri yaratanın onların benzerini yaratmaya da kadir olduğunu bildirir. Allah bir şeyi dilediğinde ona ol der, o da hemen oluverir.",
      akilda: 'İlk defa yaratan tekrar diriltir; O ol der, olur.', kaynak: `${DIB_AS}, Ölüm ve Diriliş` },
    { ref: '40:7-9', ad: "Ellezîne Yahmilûnel-Arş", konu: 'Arşı taşıyan meleklerin müminlere duası', nezaman: ZAMM,
      tefsir: "Arşı taşıyan ve çevresindeki meleklerin Rablerini hamd ile tesbih ettiğini ve müminler için dua ettiğini bildirir. Melekler, tevbe edip Allah'ın yoluna uyanların bağışlanmasını, onların ve iyi olan yakınlarının Adn cennetlerine konmasını ve kötülüklerden korunmasını dilerler.",
      akilda: 'Tevbe edip Allah’ın yoluna uyan müminler için melekler dua eder.', kaynak: DIB_AS },
    { ref: '46:13-16', ad: "Rabbi Evzi'nî", konu: 'İstikamet; anne babaya iyilik ve şükür duası', nezaman: ZAMM,
      tefsir: "Rabbimiz Allah'tır deyip dosdoğru gidenlere korku olmadığını ve onların cennetlik olduğunu bildirir. İnsana anne babasına iyilik etmesini emreder; annenin onu zorlukla taşıdığını ve doğurduğunu hatırlatır. Olgunluk çağına eren insanın nimete şükür, salih amel ve iyi bir nesil için ettiği duayı öğretir.",
      akilda: 'Anne babana iyilik et; nimete şükretmeyi Rabbinden iste.', kaynak: `${DIB_AS}, Anne-Babaya İyilik` },
    { ref: '49:10-13', ad: "İnnemel-Mü'minûne İhvetün", konu: 'Kardeşlik; alay, gıybet ve suizan yasağı; takva', nezaman: ZAMM,
      tefsir: "Müminlerin kardeş olduğunu ve aralarını düzeltmeyi emreder. Alay etmeyi, birbirini ayıplamayı ve kötü lakap takmayı, zannın çoğunu, birbirinin kusurunu araştırmayı ve gıybeti yasaklar. İnsanların tanışsınlar diye milletler ve kabileler hâlinde yaratıldığını, Allah katında en değerlinin O'na karşı gelmekten en çok sakınan olduğunu bildirir.",
      akilda: 'Müminler kardeştir; Allah katında üstünlük takva iledir.', kaynak: 'DİB Din Görevlileri Mülakat Kaynakları (Hucurât suresi)' },
    { ref: '55:1-13', ad: 'Errahmân', konu: "Kur'an'ı öğreten Rahmân; nimetler", nezaman: ZAMM,
      tefsir: "Kur'an'ı öğretenin, insanı yaratıp ona konuşmayı öğretenin Rahmân olduğunu bildirir. Güneşin ve ayın bir hesaba göre hareket ettiğini, göğün yükseltilip ölçünün konduğunu anlatır ve tartıda haksızlığı yasaklar. Yeryüzündeki nimetleri saydıktan sonra, Rabbin nimetlerinden hangisinin yalanlanabileceğini sorar.",
      akilda: 'Rabbinin hangi nimetini yalanlayabilirsin?', kaynak: `${DIB_AS} (1-25. ayetler)` },
    { ref: '57:20-21', ad: "İ'lemû Ennemel-Hayâtüd-Dünyâ", konu: 'Dünya hayatının misali; mağfirete koşmak', nezaman: `${ZAMM} İki uzun ayettir.`,
      tefsir: "Dünya hayatının oyun, oyalanma, süs, övünme ve mal ile çocukta çoğalma yarışından ibaret olduğunu; yağmurla yeşerip sonra kuruyan bitkiye benzediğini anlatır. Rabbin bağışlamasına ve genişliği gökle yer kadar olan cennete koşmaya çağırır.",
      akilda: 'Dünya geçer; bağışlanmaya ve cennete koş.', kaynak: `${DIB_AS}, Dünya Hayatı` },
    { ref: '61:10-14', ad: 'Hel Edüllüküm Alâ Ticâratin', konu: 'Azaptan kurtaran ticaret: iman ve gayret', nezaman: ZAMM,
      tefsir: "Müminlere can yakıcı azaptan kurtaracak kazançlı bir ticareti haber verir: Allah'a ve Peygamberine iman etmek, Allah yolunda malla ve canla çalışmak. Bunun karşılığının günahların bağışlanması, cennet ve yakın bir yardım olduğunu bildirir. Havarilerin Hz. İsa'ya dediği gibi Allah'ın dininin yardımcıları olmaya çağırır.",
      akilda: 'En kazançlı ticaret, iman ve Allah yolunda gayrettir.', kaynak: `${DIB_AS}, Allah İçin Yaşamak` },
    { ref: '66:6-8', ad: 'Tevbeten Nasûhâ', konu: 'Aileyi ateşten korumak; samimi tevbe', nezaman: ZAMM,
      tefsir: "Müminlere kendilerini ve ailelerini yakıtı insanlar ve taşlar olan ateşten korumalarını emreder. Yürekten bir tevbe ile Allah'a dönmeye çağırır; Rablerinin kötülüklerini örteceğini ve onları cennete koyacağını bildirir. Müminlerin nurlarının önlerinde koştuğu ve nurlarının tamamlanması için dua ettikleri günü anlatır.",
      akilda: 'Kendini ve aileni koru; yürekten tevbe ile Allah’a dön.', kaynak: `${DIB_AS}, Tevbe` },
    { ref: '39:73-75', ad: 'Ve Sîkallezînettekav', konu: 'Takva sahiplerinin bölük bölük cennete götürülmesi', nezaman: ZAMM,
      tefsir: "Rablerine karşı gelmekten sakınanların bölük bölük cennete götürüldüğünü ve bekçilerinin onları selâm ile karşıladığını anlatır. Cennettekiler, sözünü yerine getiren Allah'a hamdeder. Meleklerin arşın çevresinde Rablerini hamd ile tesbih ettiği ve hamdin âlemlerin Rabbi Allah'a mahsus olduğunun söylendiği bildirilir.",
      akilda: 'Sakınanlar cennete selâm ile karşılanır; hamd Allah’adır.', kaynak: `${DIB_AS} (71-75. ayetler)` },
    { ref: '39:53-55', ad: 'Kul Yâ İbâdiyellezîne Esrefû', konu: "Allah'ın rahmetinden ümit kesmemek; tevbe", nezaman: ZAMM,
      tefsir: "Kendi aleyhine aşırı giden kullara Allah'ın rahmetinden ümit kesmemelerini söyler; Allah'ın bütün günahları bağışladığını bildirir. Azap gelmeden önce Rabbe yönelmeye, O'na teslim olmaya ve indirilen en güzel söz olan Kur'an'a uymaya çağırır.",
      akilda: 'Rahmetten ümit kesme; azap gelmeden Rabbine yönel.', kaynak: 'Diyanet aşır listesinde yer almaz; Türkiye’de yaygın olarak ezberlenir.' },
    { ref: '17:110-111', ad: "Kulid'ullâhe", konu: 'Güzel isimler; namazda sesin ölçüsü; hamd', nezaman: `${ZAMM} İsrâ suresinin son iki ayetidir.`,
      tefsir: "Allah'a ister Allah ister Rahmân denilsin, en güzel isimlerin O'nun olduğunu bildirir; namazda sesin ne çok yüksek ne çok gizli, ikisinin ortasında tutulmasını öğretir. Çocuk edinmemiş, hükümranlığında ortağı olmayan Allah'a hamdetmeyi ve O'nu gereği gibi büyüklemeyi emreder.",
      akilda: 'En güzel isimler O’nundur; O’nu gereği gibi büyükle.', kaynak: 'Yaygın olarak ezberlenir.' },
    { ref: '23:114-118', ad: 'Efehasibtüm', konu: "Boşuna yaratılmadık; \"Rabbiğfir verham\" duası", nezaman: ZAMM, not: 'Bilinen kısım 115. ayetle başlar; Diyanet mealinde 114. ve 115. ayetler tek metin olduğundan aralık 114. ayetten başlar.',
      tefsir: "İnsanların boşuna yaratılmadıklarını ve Allah'a döndürüleceklerini bildirir. Gerçek hükümdar olan Allah'ın yüce olduğunu, O'ndan başka ilâh bulunmadığını söyler. Bağışlanma ve merhamet dileyen, Allah'ın merhamet edenlerin en hayırlısı olduğunu söyleyen bir duayla biter.",
      akilda: 'Boşuna yaratılmadık; Rabbimize döneceğiz.', kaynak: 'Yaygın olarak ezberlenir.' },
    { ref: '65:2-3', ad: 'Ve Men Yettekıllâhe', konu: 'Takva sahibine çıkış yolu ve rızık; tevekkül', nezaman: ZAMM, not: 'İkinci ayet boşanmaya dair hükümle başlar; bilinen kısım ikinci ayetin ortasındadır.',
      tefsir: "Boşanmayla ilgili hükümlerin ardından, Allah'a karşı gelmekten sakınana Allah'ın bir çıkış yolu açacağını ve onu beklemediği yerden rızıklandıracağını bildirir. Allah'a güvenene O'nun yeteceğini, Allah'ın buyruğunu yerine getirdiğini ve her şey için bir ölçü koyduğunu haber verir.",
      akilda: 'Allah’tan sakınana çıkış yolu açılır; O’na güvenene O yeter.', kaynak: 'Yaygın olarak ezberlenir.' },
    { ref: '20:25-35', ad: 'Rabbişrah Lî Sadrî', konu: 'Hz. Musa’nın göğsün açılması ve işin kolaylaşması duası', nezaman: `${ZAMM} İlk dört ayeti ayrıca dua olarak da okunur.`, not: 'Diyanet mealinde 25. ayetten 35. ayete kadar olan kısım tek metin olduğundan aralık 35. ayete kadar uzar.',
      tefsir: "Hz. Musa'nın, Firavun'a gönderilirken ettiği duadır: göğsünün genişletilmesini, işinin kolaylaştırılmasını ve sözünün anlaşılması için dilindeki düğümün çözülmesini ister. Kardeşi Hârûn'un kendisine yardımcı kılınmasını ve birlikte Allah'ı çokça tesbih edip anmayı diler.",
      akilda: 'Rabbim, göğsümü genişlet, işimi kolaylaştır.', kaynak: 'Yaygın olarak ezberlenir.' }
];

// Kaynak okunuştaki hatalar: ünsüz iskeleti denetiminin yakaladığı eksik kelime, yazım hatası, vakıf
// işareti olmayan yerde durma (tenvin okunur) ve vakıf işaretinde tâ-i merbûtanın "h" okunması.
// [aranan, yerine] çiftleri; aranan bulunamazsa üretici durur.
const DUZELT = {
    '2:153': [['ves salât,', 'ves salâh,']],
    '2:157': [['ve rahmetun ve', 've rahmeh, ve']],
    '3:26': [["men teşâ', inneke", "men teşâ', bi yedikel hayr, inneke"]],
    '3:191': [['bâtılâ, subhâneke', 'bâtılen subhâneke']],
    '6:161': [['mustekîm dînen', 'mustekîmin dînen']],
    '9:128': [['azîz, aleyhi', 'azîzun aleyhi']],
    '14:37': [['beytilkel', 'beytikel']],
    '23:114': [['kalîlen lev', 'kalîlâ, lev']],
    '23:116': [['illâ hû, rabbul', 'illâ huve rabbul']],
    '24:37': [['zekâti yehâfûne', 'zekâh, yehâfûne']],
    '31:15': [["magrûfen vettebi'", "ma'rûfâ, vettebi'"]],
    '39:75': [['kıylel', 'kîlel']],
    '48:29': [['fît tevrât', 'fît tevrâh']],
    '49:12': [['eyyyuhe', 'eyyuhe'], ['ismun, ve', 'ism, ve']],
    '66:8': [['nasûhâ, asâ', 'nasûhan asâ']]
};
// Mukattaa harfleri harf adlarıyla okunur; ünsüz iskeleti bunları denetleyemez.
const MUKATTAA = { '2:1': 'Elif lâm mîm', '3:1': 'Elif lâm mîm', '36:1': 'Yâ sîn' };
// Tanzil'deki Diyanet mealinin yazım kusurları (kullanıcı onayıyla düzeltildi). Anahtar: mealin ilk ayeti.
const MEAL_DUZELT = { '23:114': [['Allah\' "Pek az', 'Allah: "Pek az']] };

const here = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(here, '..', 'docs', 'ezberler', 'data.js');
const dir = process.argv[2];
const [arEd, trEd, okEd] = await Promise.all(['ara-quransimple', 'tur-diyanetisleri', 'tur-latinalphabet1'].map((e) => edition(e, dir)));
const idx = (list) => Object.fromEntries(list.map((x) => [x.chapter + ':' + x.verse, x.text.trim()]));
const A = idx(arEd), T = idx(trEd), O = idx(okEd);
const BESMELE = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ';
const besmelesiz = (t) => (t.normalize('NFC').startsWith(BESMELE.normalize('NFC')) ? t.slice(BESMELE.length) : t);
const nokta = (t) => (/[.!?…]$/.test(t) ? t : t + '.');
// Tırnak dengesi: ayet sınırında açılan / kapanan tırnak tek kalırsa tırnaklar atılır (dualar-uret ile aynı).
const tirnak = (m) => ((m.match(/"/g) || []).length % 2 ? m.replace(/"/g, '') : m);
const okunus = (t) => {
    const s = t.replace(/\([^)]*\)/g, '').replace(/[’`´]/g, "'").replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').trim();
    return nokta(s.charAt(0).toLocaleUpperCase('tr') + s.slice(1));
};
const slug = (t) => t.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '');
const pad = (n) => String(n).padStart(3, '0');

const hata = [];
const ogeler = LISTE.map((x) => {
    const { s, a, b } = parseRef(x.ref);
    if (T[`${s}:${a - 1}`] === T[`${s}:${a}`] || T[`${s}:${b + 1}`] === T[`${s}:${b}`]) hata.push(`${x.ref}: meal grubu aralığın dışına taşıyor`);
    const satirlar = [];
    for (let v = a; v <= b; v++) {
        const k = `${s}:${v}`;
        if (!A[k] || !T[k] || !O[k]) { hata.push('Ayet bulunamadı: ' + k); continue; }
        const ar = v === 1 && s !== 1 && s !== 9 ? besmelesiz(A[k]) : A[k];
        let tr = okunus(MUKATTAA[k] || O[k]);
        for (const [x1, x2] of DUZELT[k] || []) {                  // parantezler atıldıktan sonraki metinde aranır
            if (!tr.includes(x1)) hata.push(`${k}: düzeltilecek "${x1}" bulunamadı`);
            tr = tr.replace(x1, x2);
        }
        if (!MUKATTAA[k] && arIskelet(ar) !== trIskelet(tr)) hata.push(`${k}: okunuş iskeleti tutmuyor\n    Arapça : ${arIskelet(ar)}\n    okunuş : ${trIskelet(tr)}\n    ${tr}`);
        const satir = { ar, tr, meal: '', ses: pad(s) + pad(v) };
        if (T[`${s}:${v - 1}`] !== T[k] || v === a) {               // grubun ilk ayeti: meal burada
            let e = v; while (T[`${s}:${e + 1}`] === T[k]) e++;
            let meal = T[k];
            for (const [x1, x2] of MEAL_DUZELT[k] || []) {
                if (!meal.includes(x1)) hata.push(`${k}: meal düzeltmesi "${x1}" bulunamadı`);
                meal = meal.replace(x1, x2);
            }
            satir.meal = nokta(tirnak(meal));
            if (e > v) satir.grup = `${v}-${e}`;
        }
        satirlar.push(satir);
    }
    const sure = SURE[s];
    return {
        id: `${slug(sure)}-${a}${b > a ? '-' + b : ''}`, tur: 'ayet', sure, ayetler: b > a ? `${a}-${b}` : String(a),
        ad: x.ad, konu: x.konu, nezaman: x.nezaman, ...(x.not ? { not: x.not } : {}),
        satirlar, tefsir: x.tefsir, akilda: x.akilda,
        kaynak: `${sure} Suresi ${b > a ? `${a}-${b}` : a}. ayet${b > a ? 'ler' : ''} (meal: Diyanet İşleri Başkanlığı). ${nokta(x.kaynak)}`
    };
});
if (new Set(ogeler.map((o) => o.id)).size !== ogeler.length) hata.push('Aynı kimlik iki kez üretildi');
if (hata.length) { console.error('Hata:\n  ' + hata.join('\n  ')); process.exit(1); }

const text = fs.readFileSync(dataFile, 'utf8');
const bas = text.indexOf('window.EZBER_DATA = ');
const sb = { window: {} };
vm.runInNewContext(text, sb);
const D = sb.window.EZBER_DATA;
const bolum = { id: 'asirlar', ad: 'Aşr-ı Şerifler', aciklama: 'Namazda zamm-ı sure olarak okunan ayetler', ogeler };
const yer = D.bolumler.findIndex((x) => x.id === 'asirlar');
if (yer >= 0) D.bolumler[yer] = bolum;
else D.bolumler.splice(D.bolumler.findIndex((x) => x.id === 'sureler') + 1, 0, bolum);
fs.writeFileSync(dataFile, text.slice(0, bas) + 'window.EZBER_DATA = ' + JSON.stringify(D, null, 1) + ';\n');
console.log(`docs/ezberler/data.js: Aşr-ı Şerifler ${ogeler.length} öge, ${ogeler.reduce((n, o) => n + o.satirlar.length, 0)} ayet · okunuşların hepsi Arapça iskeletle uyumlu`);
