// ============================================
// Kur'an'da Yiyecekler — yiyecek çizimleri (renkli düz SVG)
// --------------------------------------------
// Şekiller renk sınıfı taşır; renkler CSS değişkenlerinden gelir (yiyecekler.css, ".ciz"):
//   a ana renk · b açık ton · c vurgu · f ek renk (çoğunlukla yaprak) · bk ikinci ek renk · d koyu ayrıntı
//   e beyaz / parıltı · sh gölge · g zemin · ln koyu çizgi · wv dalga
// Çocuk temasında her yiyeceğin kendi paleti (--k1…--k6) kullanılır; yetişkin temasında bütün renkler tek
// renge (altın) iner. İnsan ya da peygamber çizilmez; yalnızca yiyecek, doğa ve eşya vardır.
// Kullanım: YIYECEK_CIZ('hurma', 'buyuk')  →  <svg …>
// ============================================
(function () {
    'use strict';
    const r1 = (n) => Math.round(n * 10) / 10;
    const zemin = (rx) => `<ellipse class="g" cx="60" cy="104" rx="${rx || 40}" ry="4.5"/>`;
    // Sivri yaprak: (x, y) sapından deg yönüne (0 = yukarı), boy ve en ile.
    const yaprak = (x, y, deg, boy, en, cls) => `<path class="${cls || 'f'}" transform="translate(${x} ${y}) rotate(${deg})" d="M0 0 Q${-en} ${r1(-boy * 0.5)} 0 ${-boy} Q${en} ${r1(-boy * 0.5)} 0 0 Z"/>`;
    // Yuvarlak tane, parıltısıyla
    const tane = (x, y, r, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/><circle class="e" style="opacity:.45" cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.26)}"/>`;
    // Altıgen (bal peteği)
    function hex(cx, cy, r, cls) {
        const pts = [];
        for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; pts.push(`${r1(cx + r * Math.cos(a))},${r1(cy + r * Math.sin(a))}`); }
        return `<polygon class="${cls}" points="${pts.join(' ')}"/>`;
    }
    // Buğday başağı: sapı (60, 104)'ten çıkar, deg kadar yana yatar.
    function basak(deg, boy) {
        let t = `<path class="ln" style="stroke:var(--h5);stroke-width:2.4" d="M0 0 L0 ${-boy + 24}"/>`;
        for (let i = 0; i < 4; i++) { const y = -boy + 26 - i * 7; t += `<ellipse class="a" cx="-3.6" cy="${y}" rx="3" ry="5" transform="rotate(-24 -3.6 ${y})"/><ellipse class="c" cx="3.6" cy="${y}" rx="3" ry="5" transform="rotate(24 3.6 ${y})"/>`; }
        return `<g transform="translate(60 104) rotate(${deg})">${t}<ellipse class="a" cx="0" cy="${-boy - 1}" rx="2.8" ry="5"/></g>`;
    }
    // Kapaklı kap (içindeki gösterilmez)
    const kap = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="c" d="M-14 0 Q-14 -17 0 -17 Q14 -17 14 0 Z"/><path class="e" style="opacity:.35" d="M-9 -3 Q-9 -12 -2 -13 Q-6 -9 -6 -3 Z"/><circle class="d" cx="0" cy="-19" r="2.6"/><rect class="d" x="-17" y="-1" width="34" height="4" rx="2"/></g>`;

    const C = {
        hurma: { renk: ['#8a5a34', '#c08a58', '#b4531f', '#3f2817', '#5e9b4b', '#d9782d'], svg: `
            ${zemin(34)}
            <path class="a" d="M54 104 Q50 74 58 44 L66 44 Q61 74 68 104 Z"/>
            <path class="ln" style="stroke-width:2;opacity:.5" d="M54 92 L65 90 M53 79 L63 77 M55 66 L63 64"/>
            <path class="f" d="M62 42 Q38 20 10 40 Q38 32 62 46 Z M62 42 Q44 6 22 14 Q46 18 62 46 Z M62 42 Q86 20 112 40 Q86 32 62 46 Z M62 42 Q80 6 100 14 Q78 18 62 46 Z M62 44 Q58 18 62 6 Q68 20 62 44 Z"/>
            <path class="f" style="opacity:.75" d="M62 44 Q30 40 18 62 Q38 48 62 48 Z M62 44 Q94 40 106 62 Q86 48 62 48 Z"/>
            ${[[44, 54], [50, 60], [42, 64], [48, 70], [76, 54], [70, 60], [79, 64], [73, 70]].map(([x, y], i) => `<ellipse class="${i % 2 ? 'bk' : 'c'}" cx="${x}" cy="${y}" rx="4" ry="5.6"/>`).join('')}` },
        uzum: { renk: ['#7b4fa3', '#b592d6', '#5c3585', '#4a3426', '#6aa84f', '#8fc46a'], svg: `
            ${zemin(26)}
            <path class="ln" d="M60 30 Q58 16 66 8"/>
            <path class="f" d="M58 24 Q40 4 18 14 Q24 20 20 28 Q30 28 32 38 Q48 38 58 24 Z"/>
            <path class="ln" style="stroke-width:1.6;opacity:.45" d="M55 24 Q40 18 28 21"/>
            ${[[38, 40], [53, 38], [68, 38], [83, 41], [45, 53], [60, 52], [75, 54], [52, 67], [68, 67], [60, 81], [60, 94]].map(([x, y], i) => tane(x, y, 9, i % 3 === 1 ? 'c' : 'a')).join('')}` },
        zeytin: { renk: ['#7f9440', '#c7d08f', '#4d3b55', '#46502a', '#6f9a56', '#9fbf74'], svg: `
            ${zemin(38)}
            <path class="ln" d="M12 26 Q52 20 108 48"/>
            ${yaprak(28, 24, -28, 24, 7)}${yaprak(48, 25, 12, 26, 7, 'bk')}${yaprak(70, 30, 32, 28, 7)}${yaprak(92, 40, 48, 26, 7, 'bk')}${yaprak(24, 25, -150, 30, 7, 'bk')}${yaprak(106, 47, 118, 20, 6)}
            <path class="ln" style="stroke-width:2.2" d="M50 25 L46 46 M78 33 L80 54"/>
            <ellipse class="a" cx="45" cy="64" rx="15" ry="19"/><ellipse class="e" style="opacity:.4" cx="39" cy="57" rx="3.4" ry="6" transform="rotate(18 39 57)"/>
            <ellipse class="c" cx="81" cy="73" rx="15" ry="19"/><ellipse class="e" style="opacity:.3" cx="75" cy="66" rx="3.4" ry="6" transform="rotate(18 75 66)"/>` },
        incir: { renk: ['#7b4b8b', '#e9b9c1', '#d2647a', '#3f2747', '#6d9b52', '#f3e3c3'], svg: `
            ${zemin(44)}
            <path class="ln" d="M42 22 Q42 14 47 9"/>
            ${yaprak(44, 18, 62, 34, 12)}
            <path class="a" d="M42 20 Q46 36 60 50 Q74 68 62 88 Q52 100 36 98 Q14 94 14 72 Q14 58 28 46 Q38 34 42 20 Z"/>
            <path class="ln" style="stroke-width:1.8;opacity:.4" d="M38 42 Q24 60 28 88 M44 42 Q46 66 42 94 M50 48 Q62 66 56 88"/>
            <path class="a" d="M84 42 Q88 52 98 62 Q110 76 102 90 Q94 102 82 101 Q64 99 62 82 Q62 70 74 60 Q82 52 84 42 Z"/>
            <path class="bk" d="M84 52 Q88 60 95 67 Q104 78 98 88 Q92 97 82 96 Q69 94 67 82 Q67 73 76 65 Q82 60 84 52 Z"/>
            <path class="c" d="M84 63 Q94 71 94 81 Q92 91 82 91 Q72 89 72 81 Q73 73 84 63 Z"/>
            ${[[82, 74], [77, 80], [87, 79], [82, 85], [89, 85], [77, 86]].map(([x, y]) => `<circle class="bk" cx="${x}" cy="${y}" r="1.5"/>`).join('')}` },
        nar: { renk: ['#c8384c', '#f6c9b4', '#e5566a', '#6b1a2a', '#6d9b52', '#a31f3a'], svg: `
            ${zemin(44)}
            <path class="bk" d="M38 30 L34 14 L42 20 L48 10 L54 20 L62 14 L58 30 Z"/>
            <circle class="a" cx="48" cy="62" r="36"/>
            <path class="e" style="opacity:.28" d="M22 58 Q22 40 38 34 Q30 44 29 60 Z"/>
            <circle class="bk" cx="86" cy="82" r="24"/><circle class="b" cx="86" cy="82" r="20"/>
            ${[[86, 70], [76, 75], [96, 75], [86, 82], [75, 87], [97, 87], [86, 94]].map(([x, y]) => `<ellipse class="c" cx="${x}" cy="${y}" rx="4.4" ry="5"/><circle class="e" style="opacity:.6" cx="${x - 1.4}" cy="${y - 1.6}" r="1.1"/>`).join('')}` },
        tahil: { renk: ['#e0b040', '#f5dd9a', '#c98f22', '#6b4a16', '#a98a3a', '#8a5a34'], svg: `
            ${zemin(30)}
            ${[-54, -36, -18, 18, 36, 54, 0].map((d) => basak(d, d === 0 ? 92 : 98 - Math.abs(d) * 0.45)).join('')}
            <path class="bk" d="M50 88 Q60 93 70 88 L71 94 Q60 99 49 94 Z"/>` },
        sut: { renk: ['#5f8fb8', '#cfe3f2', '#8fb7d6', '#2f4a63', '#ffffff', '#c58a5a'], svg: `
            ${zemin(46)}
            <path class="a" d="M18 34 Q18 28 24 28 L50 28 Q56 28 56 34 L58 50 Q64 60 64 74 L64 94 Q64 102 56 102 L20 102 Q12 102 12 94 L12 74 Q12 60 18 50 Z"/>
            <path class="ln" style="stroke:var(--h1);stroke-width:6" d="M62 58 Q78 62 74 78 Q72 88 62 88"/>
            <path class="b" d="M20 62 Q38 54 56 62 L56 90 Q38 96 20 90 Z"/>
            <ellipse class="e" cx="37" cy="30" rx="16" ry="4"/>
            <path class="c" d="M76 62 L108 62 L103 98 Q102 102 98 102 L86 102 Q82 102 81 98 Z"/>
            <path class="e" d="M78.5 70 Q92 65 105.5 70 L102 96 Q101.5 99 98 99 L86 99 Q82.5 99 82 96 Z"/>
            <path class="b" d="M86 76 L88 93 L91 93 L90 76 Z"/>` },
        bal: { renk: ['#f0a81c', '#fbdc8b', '#d98508', '#6b3f0c', '#f6c445', '#a8652a'], svg: `
            ${zemin(46)}
            ${hex(22, 34, 13, 'a')}${hex(45, 34, 13, 'f')}${hex(33.5, 54, 13, 'c')}${hex(22, 34, 8, 'b')}${hex(45, 34, 8, 'b')}${hex(33.5, 54, 8, 'b')}
            <path class="b" d="M46 54 L102 54 Q108 64 106 80 Q104 102 90 102 L58 102 Q44 102 42 80 Q40 64 46 54 Z"/>
            <path class="a" d="M43 68 Q58 62 74 68 T105 68 Q107 78 104 88 Q101 99 90 99 L58 99 Q47 99 44 88 Q42 78 43 68 Z"/>
            <rect class="c" x="42" y="47" width="64" height="9" rx="4.5"/>
            <path class="ln" style="stroke:var(--h6);stroke-width:4" d="M98 8 L80 38"/>
            <g transform="rotate(31 77 42)"><rect class="bk" x="69" y="32" width="16" height="4" rx="2"/><rect class="bk" x="67" y="38" width="20" height="4" rx="2"/><rect class="bk" x="69" y="44" width="16" height="4" rx="2"/></g>
            <path class="e" style="opacity:.45" d="M52 74 Q50 84 55 92 L59 92 Q55 84 57 74 Z"/>` },
        balik: { renk: ['#3d9fb3', '#bfe6ea', '#f2a65a', '#1f4a57', '#8fd0dc', '#e9824a'], svg: `
            <path class="wv" d="M4 90 q9 -8 18 0 t18 0 t18 0 t18 0 t18 0 t18 0"/><path class="wv" style="opacity:.55" d="M12 102 q9 -8 18 0 t18 0 t18 0 t18 0 t18 0"/>
            <path class="c" d="M84 50 L112 28 Q106 50 112 74 Z"/>
            <path class="c" d="M44 32 Q56 14 74 22 L70 36 Z M50 70 Q56 84 68 82 L66 68 Z"/>
            <path class="a" d="M8 52 Q28 24 58 28 Q80 32 92 51 Q80 72 56 75 Q28 77 8 52 Z"/>
            <path class="b" d="M12 56 Q32 66 60 64 Q76 62 88 54 Q78 71 56 73 Q30 75 12 56 Z"/>
            <path class="ln" style="stroke-width:2;opacity:.5" d="M38 36 Q46 50 38 66 M54 42 q6 7 0 14 M66 42 q6 7 0 14"/>
            <circle class="e" cx="26" cy="47" r="5.5"/><circle class="d" cx="25" cy="47" r="2.8"/>` },
        kudret: { renk: ['#b98050', '#e8cda6', '#8a5a34', '#4a2f1c', '#f7ead2', '#e0a13a'], svg: `
            ${zemin(48)}
            <path class="ln" style="stroke-width:2.4" d="M84 82 L82 99 M94 82 L95 99 M78 100 L86 100 M91 100 L99 100"/>
            <path class="c" d="M62 62 L50 72 L66 76 Z"/>
            <ellipse class="a" cx="86" cy="64" rx="25" ry="20"/><ellipse class="b" cx="93" cy="71" rx="15" ry="11"/>
            <path class="c" d="M66 60 Q80 48 94 60 Q86 76 70 72 Z"/><path class="ln" style="stroke:var(--h2);stroke-width:2" d="M72 62 L86 60 M74 68 L85 66"/>
            <circle class="a" cx="101" cy="42" r="11"/><path class="bk" d="M111 40 L119 44 L110 47 Z"/>
            <path class="c" d="M94 34 Q100 28 109 34 Q102 34 97 38 Z"/>
            <circle class="e" cx="104" cy="41" r="3"/><circle class="d" cx="104.8" cy="41" r="1.7"/>
            <path class="f" d="M12 80 Q12 66 24 68 Q28 58 38 66 Q50 64 50 80 Z"/>
            <path class="e" style="opacity:.75" d="M19 76 Q21 71 26 73 M31 71 Q36 67 40 72"/>
            <path class="bk" d="M6 80 L56 80 Q54 102 38 102 L24 102 Q8 102 6 80 Z"/><path class="sh" d="M6 80 L56 80 L55 85 L7 85 Z"/>
            ${[[16, 22, 3], [34, 14, 2.4], [48, 30, 3], [26, 40, 2.4], [58, 14, 2], [10, 48, 2]].map(([x, y, r]) => `<circle class="bk" style="opacity:.7" cx="${x}" cy="${y}" r="${r}"/>`).join('')}` },
        sebze: { renk: ['#6fae5a', '#f3ead9', '#c9743a', '#3c4a2a', '#4e8a3e', '#d9a05a'], svg: `
            ${zemin(50)}
            <g transform="rotate(-24 60 40)"><rect class="f" x="16" y="26" width="86" height="21" rx="10.5"/><rect class="a" x="16" y="26" width="86" height="13" rx="6.5"/><path class="ln" style="stroke:var(--h2);stroke-width:1.8;stroke-dasharray:5 7;opacity:.8" d="M28 34 H92"/></g>
            <path class="ln" style="stroke:var(--h5);stroke-width:3" d="M34 54 Q32 40 26 34 M35 54 Q38 42 44 38"/>
            <path class="c" d="M35 50 Q40 58 52 65 Q62 74 56 89 Q48 102 35 102 Q20 102 13 89 Q8 74 18 65 Q30 58 35 50 Z"/>
            <path class="ln" style="stroke:var(--h6);stroke-width:2" d="M33 60 Q18 76 28 98 M37 60 Q36 80 36 99 M39 60 Q54 76 45 97"/>
            <path class="b" d="M80 54 Q82 62 92 68 Q102 76 97 90 Q91 101 80 101 Q68 101 63 90 Q58 76 68 68 Q77 62 80 54 Z"/>
            <path class="ln" style="stroke-width:1.8;opacity:.45" d="M79 66 Q68 80 74 98 M81 66 Q92 80 86 98"/>
            ${[[100, 98], [108, 101], [105, 92], [113, 95], [97, 104]].map(([x, y], i) => `<ellipse class="${i % 2 ? 'bk' : 'c'}" cx="${x}" cy="${y}" rx="4.4" ry="2.8"/>`).join('')}` },
        sofra: { renk: ['#b5703c', '#f2e2c4', '#d99a4e', '#5a3418', '#bfd8ea', '#c9564a'], svg: `
            <path class="f" d="M22 34 Q14 34 14 26 Q14 18 24 18 Q28 8 40 10 Q50 2 60 10 Q74 4 80 14 Q94 12 96 24 Q98 34 86 34 Z"/>
            <path class="ln" style="stroke:var(--h3);stroke-width:2.2;opacity:.7" d="M34 40 L30 52 M60 40 L60 50 M86 40 L90 52"/>
            <ellipse class="g" cx="60" cy="105" rx="46" ry="4.5"/>
            <path class="a" d="M32 90 L26 104 L33 104 L40 90 Z M88 90 L94 104 L87 104 L80 90 Z"/>
            <ellipse class="a" cx="60" cy="87" rx="56" ry="13"/><ellipse class="b" cx="60" cy="83" rx="56" ry="13"/>
            <path class="ln" style="stroke:var(--h6);stroke-width:2;stroke-dasharray:4 5" d="M10 84 A50 10 0 0 0 110 84"/>
            <g>${kap(28, 82, 0.95)}${kap(92, 82, 0.95)}${kap(60, 86, 1.2)}</g>` },
        hardal: { renk: ['#c79a2e', '#f3dd94', '#a8781c', '#4c3a14', '#7fae55', '#f2c230'], svg: `
            ${zemin(36)}
            <rect class="a" x="57" y="22" width="6" height="76" rx="3"/><path class="c" d="M40 104 Q42 94 60 94 Q78 94 80 104 Z"/>
            <circle class="c" cx="60" cy="19" r="5.5"/>
            <path class="ln" d="M22 30 L98 30"/>
            <path class="ln" style="stroke-width:1.8" d="M24 30 L10 64 M24 30 L38 64 M96 30 L82 64 M96 30 L110 64"/>
            <path class="a" d="M6 64 L42 64 Q38 78 24 78 Q10 78 6 64 Z M78 64 L114 64 Q110 78 96 78 Q82 78 78 64 Z"/>
            <circle class="bk" cx="24" cy="60" r="4"/><circle class="e" style="opacity:.6" cx="22.8" cy="58.8" r="1.1"/>
            ${yaprak(96, 64, -26, 16, 5)}${yaprak(96, 64, 26, 16, 5)}<path class="ln" style="stroke:var(--h5);stroke-width:2.2" d="M96 64 L96 46"/>
            ${[[96, 41], [90.5, 45], [101.5, 45], [96, 48]].map(([x, y]) => `<circle class="bk" cx="${x}" cy="${y}" r="3.2"/>`).join('')}` },
        muz: { renk: ['#f2c832', '#fbe796', '#d9a516', '#5a431a', '#6aa84f', '#8a6a2a'], svg: `
            ${zemin(40)}
            ${yaprak(66, 22, -76, 58, 15)}${yaprak(66, 22, 70, 46, 13)}
            <path class="c" d="M62 20 Q30 38 24 70 Q22 82 28 88 Q34 88 36 80 Q44 50 70 30 Z"/>
            <path class="a" d="M64 20 Q46 44 48 78 Q49 92 57 97 Q63 95 62 86 Q58 54 74 30 Z"/>
            <path class="c" d="M66 20 Q68 48 80 74 Q86 88 95 90 Q100 86 96 78 Q82 52 78 26 Z"/>
            <path class="b" d="M60 38 Q53 58 55 80 Q56 88 58 92 Q50 88 50 76 Q50 54 60 38 Z"/>
            <path class="d" d="M24 84 L28 88 L33 88 L30 82 Z M53 94 L57 97 L61 95 L58 90 Z M92 88 L95 90 L99 87 L94 84 Z"/>
            <path class="bk" d="M60 10 L72 8 L80 28 Q70 34 60 26 Z"/>` },
        zencefil: { renk: ['#d2a064', '#f3dcae', '#b57f41', '#5a3b1a', '#9fc6d9', '#e6b84a'], svg: `
            ${zemin(48)}
            <path class="a" d="M8 84 Q6 72 18 70 Q20 54 32 56 Q40 58 38 68 Q46 66 50 60 Q50 46 61 46 Q72 48 69 60 Q66 68 62 72 Q74 76 71 88 Q66 98 54 94 Q46 102 34 98 Q14 102 8 84 Z"/>
            <path class="b" d="M54 52 Q62 47 66 54 Q66 60 60 60 Q54 59 54 52 Z M24 62 Q30 57 35 62 Q35 68 29 68 Q24 67 24 62 Z"/>
            <path class="ln" style="stroke-width:1.8;opacity:.45" d="M18 74 Q22 80 20 90 M30 76 Q35 84 32 95 M46 72 Q51 80 48 92 M60 78 Q63 84 60 90"/>
            <path class="f" d="M74 72 L116 72 Q115 98 101 101 L89 101 Q75 98 74 72 Z"/><rect class="f" x="85" y="100" width="20" height="4" rx="2"/>
            <ellipse class="e" cx="95" cy="72" rx="21" ry="5.5"/><ellipse class="bk" cx="95" cy="72.5" rx="17.5" ry="3.8"/>
            <path class="ln" style="stroke-width:2;opacity:.5" d="M87 62 q-5 -6 0 -11 t0 -11 M102 62 q-5 -6 0 -11 t0 -11"/>` },
        adab: { renk: ['#c58a5a', '#f6e8cc', '#e0a13a', '#5a3418', '#8fbf73', '#c9564a'], svg: `
            ${zemin(50)}
            <path class="ln" style="stroke-width:2.2;opacity:.45" d="M46 34 q-6 -7 0 -13 t0 -13 M60 34 q-6 -7 0 -13 t0 -13 M74 34 q-6 -7 0 -13 t0 -13"/>
            <ellipse class="c" cx="60" cy="50" rx="44" ry="9"/>
            <path class="a" d="M14 50 Q16 92 44 98 L76 98 Q104 92 106 50 Q84 62 60 62 Q36 62 14 50 Z"/>
            <path class="ln" style="stroke:var(--h2);stroke-width:2.6" d="M22 70 q8 7 15 2 t15 3 t15 -3 t15 2 t14 -5"/>
            <rect class="bk" x="42" y="97" width="36" height="7" rx="3.5"/>
            ${yaprak(56, 50, -60, 14, 5)}${yaprak(58, 50, 40, 14, 5)}` }
    };

    // id → <svg>. cls: ek sınıf (buyuk…). label verilirse role="img" + aria-label, yoksa aria-hidden.
    window.YIYECEK_CIZ = function (id, cls, label) {
        const c = C[id];
        if (!c) return '';
        const vars = c.renk.map((v, i) => `--k${i + 1}:${v}`).join(';');
        const a11y = label ? `role="img" aria-label="${String(label).replace(/"/g, '&quot;')}"` : 'aria-hidden="true" focusable="false"';
        return `<svg class="ciz${cls ? ' ' + cls : ''}" viewBox="0 0 120 112" style="${vars}" ${a11y}>${c.svg}</svg>`;
    };
    window.YIYECEK_CIZ.ids = Object.keys(C);
})();
