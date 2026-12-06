// Okunuş denetimi: ünsüz iskeleti (tools/dualar-uret.mjs ve tools/ezberler-asirlar.mjs ortak kullanır)
// Arapça metinden ünsüz iskeleti çıkarılır (harekeler, uzatma harfleri, ayın ve hemze düşer; şemsî harflerde
// lâm düşer; şedde ve aynı harf tekrarları teke iner) ve Türkçe okunuşun iskeletiyle karşılaştırılır.
// Ünlüler ve uzatmalar bu denetimin dışındadır.
const isWord = (w) => /[ء-ي]/.test(w);
const HARF = { 'ب': 'b', 'ت': 't', 'ث': 's', 'ج': 'c', 'ح': 'h', 'خ': 'h', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ş', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'غ': 'g', 'ف': 'f', 'ق': 'k', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h' };
const FATHA = 'َ', DAMMA = 'ُ', KASRA = 'ِ', SUKUN = 'ْ', SEDDE = 'ّ', TANVIN = /[ً-ٍ]/;
export function arIskelet(metin) {
    // durak: metnin sonu ya da ardından vakıf işareti gelen kelime (tenvin okunmaz, tâ-i merbûta "h" okunur)
    const tum = metin.split(/\s+/);
    const kelimeler = tum.map((k, i) => ({ k, durak: i === tum.length - 1 || (tum[i + 1] && !isWord(tum[i + 1])) })).filter((x) => isWord(x.k));
    let out = '';
    kelimeler.forEach(({ k, durak: son }) => {
        // harfleri işaretleriyle grupla
        const g = [];
        for (const ch of k) {
            if (/[ء-يٱ]/.test(ch)) g.push({ h: ch, m: '' });
            else if (g.length) g[g.length - 1].m += ch;
        }
        g.forEach((x, i) => {
            const prev = g[i - 1], next = g[i + 1];
            const hareke = /[ً-ْ]/.test(x.m) || x.m.includes(SEDDE);
            if (x.h === 'ل' && !hareke && prev && /[اٱ]/.test(prev.h) && next && next.m.includes(SEDDE)) return; // şemsî harf: lâm okunmaz
            if (x.h === 'و') { if (!hareke && prev && (prev.m.includes(DAMMA) || !next)) return; out += 'v'; }
            else if (x.h === 'ي') { if (!hareke && prev && prev.m.includes(KASRA)) return; out += 'y'; }
            else if (x.h === 'ة') out += son ? 'h' : 't';
            else if (HARF[x.h]) out += HARF[x.h];
            if (TANVIN.test(x.m) && !son) out += 'n';
        });
    });
    return out.replace(/(.)\1+/g, '$1');
}
export const trIskelet = (okunus) => okunus.toLocaleLowerCase('tr').replace(/ğ/g, 'g').replace(/[^bcçdfghjklmnprsştvyz]/g, '').replace(/(.)\1+/g, '$1');
