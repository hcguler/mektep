// Kur'an'da Yiyecekler — ayetler, Arapça adlar, hadis ve bağlantı denetimi (tools/hayvanlar-uret.mjs ile aynı yöntem)
// -----------------------------------------------------------------------
// 1. data.js'te geçen bütün ayetleri ortak üreticiyle docs/yiyecekler/ayetler.js dosyasına yazar.
// 2. Arapça adı "adAyet" ayetinin Tanzil (Simple) metninden harekeleriyle alır (adlar.js); ad birden çok kelime olabilir.
// 3. Yiyeceğin geçtiği bütün sureleri metinden bulur (YIYECEK_SURELER); "Hangi surede?" oyununda bu sureler
//    yanlış seçenek olmaz. Liste bilerek geniştir (Arapça kelime ya da meal eşleşmesi), ekranda gösterilmez.
// 4. Hadis künyelerini fawazahmed0/hadith-api ile denetler (numara, kitap adı, ravi).
// 5. Açıklamalarda tırnak içinde verilen meal alıntıları (üç ve daha çok kelime) sayfadaki mealde aynen geçmeli.
// 6. Peygamber (docs/peygamberler/data.js) ve hayvan (docs/hayvanlar/data.js) bağlantı kimlikleri var mı.
// Kullanım:  node tools/yiyecekler-uret.mjs [indirilmiş dosyaların klasörü]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { buildAyetler, edition, parseRef, SURE } from './lib/tanzil-ayetler.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', 'docs', 'yiyecekler');
const dir = process.argv[2];
const yukle = (f, ad) => { const sb = { window: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), sb); return sb.window[ad]; };
const D = yukle(path.join(root, 'data.js'), 'YIYECEK_DATA');
const P = yukle(path.join(here, '..', 'docs', 'peygamberler', 'data.js'), 'PEYGAMBER_DATA');
const H = yukle(path.join(here, '..', 'docs', 'hayvanlar', 'data.js'), 'HAYVAN_DATA');
const hata = [];

// ---- yapı ve dil
const GRUP = new Set(D.gruplar.map((g) => g.id));
const PID = new Set(P.peygamberler.map((p) => p.id));
const ids = new Set();
const HID = new Set(H.hayvanlar.map((h) => h.id));
// Ayetin söylemediği ayrıntı, sağlık ve "bilimsel mucize" iddiası metne girmez.
const YASAK = [/bilimsel/i, /mucize/i, /vitamin/i, /kanser/i, /antioksidan/i, /bağışıklık/i, /kabak/i, /Asiye/i];
for (const h of D.yiyecekler) {
    if (ids.has(h.id)) hata.push(`${h.id}: kimlik iki kez kullanılmış`);
    ids.add(h.id);
    if (!GRUP.has(h.grup)) hata.push(`${h.id}: grup yok (${h.grup})`);
    for (const k of ['ad', 'renk', 'b', 'adAyet', 'okunus', 'anlam', 'kisa', 'cocuk', 'akilda']) if (!h[k]) hata.push(`${h.id}: ${k} boş`);
    if (!h.ayetler || !h.ayetler.length) hata.push(`${h.id}: ayet yok`);
    if (!h.aciklama || h.aciklama.length < 2 || h.aciklama.length > 4) hata.push(`${h.id}: açıklama 2-4 paragraf olmalı`);
    if (!Array.isArray(h.kaynak)) hata.push(`${h.id}: kaynak dizisi yok`);
    if (h.hadis && !D.hadisler[h.hadis]) hata.push(`${h.id}: hadis "${h.hadis}" yok`);
    if (h.kissa && !PID.has(h.kissa.p)) hata.push(`${h.id}: peygamber kimliği "${h.kissa.p}" docs/peygamberler/data.js içinde yok`);
    if (h.grup === 'kissa' && !h.kissa) hata.push(`${h.id}: kıssa bilgisi yok`);
    if (h.hayvan && !HID.has(h.hayvan.id)) hata.push(`${h.id}: hayvan kimliği "${h.hayvan.id}" docs/hayvanlar/data.js içinde yok`);
    const metin = JSON.stringify(h);
    for (const r of YASAK) if (r.test(metin)) hata.push(`${h.id}: yazılmaması gereken ifade ${r}`);
}
for (const id of D.adab.sira) if (!D.hadisler[id]) hata.push(`adab: "${id}" hadisi yok`);

// ---- ayetler
const refs = [...D.yiyecekler.flatMap((h) => h.ayetler), ...D.adab.ayetler];
const n = await buildAyetler({ refs, outFile: path.join(root, 'ayetler.js'), globalName: 'YIYECEK_AYETLER', srcDir: dir });
for (const h of D.yiyecekler) {
    const { s, a } = parseRef(h.adAyet);
    if (!h.ayetler.some((r) => { const p = parseRef(r); return p.s === s && p.a <= a && a <= p.b; })) hata.push(`${h.id}: adAyet ${h.adAyet} sayfadaki ayetlerin içinde değil`);
}

// ---- meal alıntıları: “…” içindeki üç ve daha çok kelime sayfadaki mealde aynen geçmeli
const AYET = yukle(path.join(root, 'ayetler.js'), 'YIYECEK_AYETLER');
const duz = (t) => t.replace(/[’']/g, "'").toLocaleLowerCase('tr').replace(/[“”".,;:!?]/g, ' ').replace(/\s+/g, ' ').trim();
for (const h of [...D.yiyecekler, { ...D.adab, id: 'adab' }]) {
    const meal = duz(h.ayetler.map((r) => AYET[r].meal).join(' '));
    for (const [, q] of [h.kisa || h.giris, ...h.aciklama].join(' ').matchAll(/“([^”]+)”/g)) if (q.split(/\s+/).length > 2 && !meal.includes(duz(q))) hata.push(`${h.id}: "${q}" sayfadaki mealde yok`);
}

// ---- Arapça adlar (Tanzil metninden)
const DIAC = /[\u064B-\u0670\u065F\u06D6-\u06ED\u0640]/g;
const bare = (w) => w.replace(DIAC, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
const ar = await edition('ara-quransimple', dir);
const AR = Object.fromEntries(ar.map((x) => [x.chapter + ':' + x.verse, x.text]));
function extract(ref, name) {
    const { s, a, b: son } = parseRef(ref);
    let words = [];
    for (let v = a; v <= son; v++) words = words.concat(AR[`${s}:${v}`].split(/\s+/));
    const hedef = name.split(' ').map(bare);
    for (let i = 0; i + hedef.length <= words.length; i++) {
        if (!hedef.slice(1).every((t, j) => bare(words[i + 1 + j]) === t)) continue;
        for (const pre of ['', 'و', 'ف', 'ب', 'ل']) {
            if (bare(words[i]) !== pre + hedef[0]) continue;
            const ilk = pre ? words[i].replace(/^.[\u064B-\u0670]*/, '') : words[i];
            return [ilk, ...words.slice(i + 1, i + hedef.length)].join(' ');
        }
    }
    hata.push(`${ref} ayetinde "${name}" bulunamadı`);
    return '';
}
const adlar = {};
for (const h of D.yiyecekler) adlar[h.id] = extract(h.adAyet, h.b);

// ---- yiyeceğin geçtiği sureler (oyun için; bilerek geniş)
const KELIME = {
    hurma: [/نخل|نخيل|رطبا|لينة/, /hurma/i], uzum: [/عنب|اعناب/, /üzüm/i], zeytin: [/زيتون|بالدهن/, /zeytin/i], incir: [/(^| )والتين/, /incir ve/i],
    nar: [/رمان/, /\bnar (ağa|çıkar)|narı /i], tahil: [/سنبل|سنابل|(^| )(و|ف)?(ال)?حب(ا|ة)?( |$)/, /ekin|başak|tane/i], sut: [/(^| )لبن(ا)?( |$)/, /(^| )süt/i],
    bal: [/عسل|النحل/, /(^| )bal /i], balik: [/حوت|حيتان|لحما طريا|صيد البحر/, /balık/i], kudret: [/السلوي/, /bıldırcın/i],
    sebze: [/بصلها/, /soğan|sarımsak|mercimek|sebze/i], sofra: [/مائدة/, /sofra/i], hardal: [/خردل/, /hardal/i], muz: [/طلح/, /muz ağa/i], zencefil: [/زنجبيل/, /zencefil/i]
};
const TR = await edition('tur-diyanetisleri', dir);
const sureler = {};
for (const h of D.yiyecekler) {
    const [a, t] = KELIME[h.id];
    sureler[h.id] = [...new Set([...ar.filter((x) => a.test(bare(x.text))), ...TR.filter((x) => t.test(x.text))].map((x) => +x.chapter))].sort((x, y) => x - y);
    for (const r of h.ayetler) if (r !== '76:8-10' && !sureler[h.id].includes(parseRef(r).s)) hata.push(`${h.id}: ${r} suresi geçtiği sureler listesinde yok`);
}
const havuz = [...new Set(D.yiyecekler.map((h) => parseRef(h.ayetler[0]).s))];
for (const h of D.yiyecekler) if (havuz.filter((s) => !sureler[h.id].includes(s)).length < 3) hata.push(`${h.id}: oyunda üç yanlış seçenek kalmıyor`);

// ---- hadis denetimi
async function hadith(name) {
    const f = dir && path.join(dir, name + '.json');
    if (f && fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
    const r = await fetch(`https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/${name}.json`);
    if (!r.ok) throw new Error(name + ' indirilemedi: ' + r.status);
    return r.json();
}
// hadith-api bölüm adları → künyede kullanılan Türkçe kitap adları
const KITAP = {
    b: { 'Food, Meals': 'Et‘ime', 'Knowledge': 'İlim', 'Belief': 'Îmân', 'Agriculture': 'Hars ve müzâraa', "Ablutions (Wudu')": 'Vudû’',
        'Military Expeditions led by the Prophet (pbuh) (Al-Maghaazi)': 'Meğâzî', 'Call to Prayers (Adhaan)': 'Ezân', 'Beginning of Creation': 'Bed’ü’l-halk',
        'Obligatory Charity Tax (Zakat)': 'Zekât' },
    m: { 'Characteristics of the Day of Judgment, Paradise, and Hell': 'Sıfâtü’l-münâfikīn', 'The Book of Musaqah': 'Müsâkât',
        'The Book of Menstruation': 'Hayz', 'The Book of Divorce': 'Talâk', 'The Book of Hunting, Slaughter, and what may be Eaten': 'Sayd ve zebâih',
        'The Book of Mosques and Places of Prayer': 'Mesâcid', 'The Book of Faith': 'Îmân', 'The Book of Paradise, its Description, its Bounties and its Inhabitants': 'Cennet',
        'The Book of Drinks': 'Eşribe', 'The Book of Zakat': 'Zekât',
        'The Book Pertaining to the Remembrance of Allah, Supplication, Repentance and Seeking Forgiveness': 'Zikir' }
};
const AD = { b: 'Buhârî', m: 'Müslim' };
const KOD = { Buhârî: 'b', Müslim: 'm' };
const ed = { b: await hadith('eng-bukhari'), m: await hadith('eng-muslim') };
const bul = (k, no) => ed[k].hadiths.filter((h) => Math.floor(+(k === 'm' ? h.arabicnumber : h.hadithnumber)) === no);
function bolumAdi(k, h) {
    const E = ed[k];
    for (const [id, x] of Object.entries(E.metadata.section_details)) if (id !== '0' && h.hadithnumber >= x.hadithnumber_first && h.hadithnumber <= x.hadithnumber_last) return E.metadata.sections[id].trim();
    return '';
}
function kunyeler(s) {
    const out = [];
    const re = /(Buhârî|Müslim), ([^,;]+), (\d+(?:[–-]\d+)?)/g;
    let m;
    while ((m = re.exec(s))) {
        const [a, b] = m[3].split(/[–-]/).map(Number);
        const nolar = []; for (let i = a; i <= (b || a); i++) nolar.push(i);
        out.push({ k: KOD[m[1]], kitap: m[2].trim(), nolar });
    }
    return out;
}
function denetle(yer, k, no, kitap, ravi) {
    const hs = bul(k, no);
    if (!hs.length) { hata.push(`${yer}: ${AD[k]} ${no} bulunamadı`); return; }
    const uyan = hs.filter((h) => KITAP[k][bolumAdi(k, h)] === kitap);
    if (!uyan.length) { hata.push(`${yer}: ${AD[k]} ${no} kitabı "${kitap}" değil (${[...new Set(hs.map((h) => bolumAdi(k, h)))].join(' / ')})`); return; }
    if (ravi && !uyan.some((h) => h.text.toLowerCase().includes(ravi.toLowerCase()))) hata.push(`${yer}: ${AD[k]} ${no} metninde "${ravi}" geçmiyor`);
}
let say = 0;
for (const [id, h] of Object.entries(D.hadisler)) {
    for (const f of ['baslik', 'metin', 'ravi', 'kaynak', 'ders']) if (!h[f]) hata.push(`hadis ${id}: ${f} boş`);
    const kun = kunyeler(h.kaynak);
    for (const [k, no, ravi] of h.k) {
        say++;
        const kk = kun.find((x) => x.k === k && x.nolar.includes(no));
        if (!kk) { hata.push(`hadis ${id}: künye "${h.kaynak}" içinde ${AD[k]} ${no} yok`); continue; }
        denetle(`hadis ${id}`, k, no, kk.kitap, ravi);
    }
    const kNo = new Set(h.k.map(([k, no]) => k + no));
    for (const x of kun) for (const no of x.nolar) if (!kNo.has(x.k + no)) hata.push(`hadis ${id}: künyedeki ${AD[x.k]} ${no} denetim listesinde (k) yok`);
}

if (hata.length) { console.error('Yiyecekler denetimi başarısız:\n  ' + hata.join('\n  ')); process.exit(1); }

fs.writeFileSync(path.join(root, 'adlar.js'), `// Bu dosya tools/yiyecekler-uret.mjs ile üretilir; elle düzenlemeyin.
// Her ad, data.js'teki "adAyet" ayetinin Tanzil (Simple) metninden harekeleriyle alınmıştır.
window.YIYECEK_ADLAR = ${JSON.stringify(adlar, null, 1)};
// "Hangi surede?" oyununda yanlış seçenek olamayacak sureler (bilerek geniş tutulur; kaynak listesi değildir).
window.YIYECEK_SURELER = ${JSON.stringify(sureler)};
`);
console.log(`docs/yiyecekler/ayetler.js: ${n} ayet · adlar.js: ${Object.keys(adlar).length} ad · ${say} hadis künyesi denetlendi`);
console.log(Object.entries(adlar).map(([k, v]) => `${k}: ${v}`).join(' | '));
console.log(Object.entries(sureler).map(([k, v]) => `${k}: ${v.map((s) => SURE[s]).join(', ')}`).join('\n'));
