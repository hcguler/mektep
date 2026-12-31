// ============================================
// Mektep — service worker (kapsam: /mektep/)
// --------------------------------------------
// SURUM, ONBELLEK listesindeki dosyaların içeriğinden üretilir:
//   node tools/pwa-surum.mjs
// docs/ altında bir şey değiştiğinde yayından önce bu komut çalıştırılır. Tarayıcı sw.js'nin
// değiştiğini görünce yeni sürümü arka planda indirir; sayfa "Yeni sürüm hazır" penceresini
// açar, kullanıcı "Güncelle" deyince yeni sürüm devreye girer (pwa.js).
//
// Strateji
//   · Uygulama dosyaları: önce önbellek, arka planda ağdan tazeleme (çevrimdışı çalışır).
//   · Ayet Ayet Arapça cüz paketleri: listede değildir (30 cüz, sıkıştırılmış ~5 MB). Yalnızca açılan cüz
//     saklanır; yeni sürüm kurulurken saklanmış olanlar tazelenip yeni sürüme taşınır.
//   · Google Fonts: önbellekte kalıcı.
//   · Ses kayıtları (Range istekleri) ve diğer siteler: doğrudan ağ, önbelleğe alınmaz.
// ============================================
const SURUM = '2026.12.31-3dc23c53';
const CEKIRDEK = 'apps-' + SURUM;
const FONTLAR = 'apps-fontlar';
const CUZLER = 'apps-arapca-' + SURUM;
const CUZ = /\/arapca\/veri\/c\d+\.json$/;

const ONBELLEK = [
    './',
    'apps.js',
    'hub.js',
    'pwa.js',
    'medya.js',
    'anlatim.js',
    'anlatim.css',
    'launcher.js',
    'launcher.css',
    'favori.js',
    'favori.css',
    'manifest.webmanifest',
    'icons/icon.svg',
    'icons/icon-192.png',
    'icons/apple-touch-icon.png',
    'icons/favicon-32.png',
    'css/style.css',
    'js/site.js',
    'assets/icons.svg',
    'namaz.html',
    'ezberler/',
    'ezberler/ezberler.css',
    'ezberler/ezberler.js',
    'ezberler/data.js',
    'ezberler/audio/manifest.json',
    'kavram/',
    'kavram/kavram.css',
    'kavram/kavram.js',
    'kavram/data.js',
    'kavram/ayetler.js',
    'davranis/',
    'davranis/davranis.css',
    'davranis/davranis.js',
    'davranis/data.js',
    'davranis/ayetler.js',
    'esma/',
    'esma/esma.css',
    'esma/esma.js',
    'esma/data.js',
    'esma/isimler.js',
    'esma/ayetler.js',
    'peygamberler/',
    'peygamberler/peygamberler.css',
    'peygamberler/peygamberler.js',
    'peygamberler/data.js',
    'peygamberler/adlar.js',
    'peygamberler/ayetler.js',
    'siyer/',
    'siyer/siyer.css',
    'siyer/siyer.js',
    'siyer/data.js',
    'siyer/ayetler.js',
    'dualar/',
    'dualar/dualar.css',
    'dualar/dualar.js',
    'dualar/data.js',
    'dualar/metinler.js',
    'giyim/',
    'giyim/giyim.css',
    'giyim/giyim.js',
    'giyim/data.js',
    'giyim/ayetler.js',
    'giyim/cizimler.js',
    'sahabe/',
    'sahabe/sahabe.css',
    'sahabe/sahabe.js',
    'sahabe/data.js',
    'sahabe/ayetler.js',
    'sahabe/siyer-baglanti.js',
    'oruc/',
    'oruc/oruc.css',
    'oruc/oruc.js',
    'oruc/data.js',
    'oruc/ayetler.js',
    'oruc/kunye.js',
    'sureler/',
    'sureler/sureler.css',
    'sureler/sureler.js',
    'sureler/kunye.js',
    'sureler/data.js',
    'sureler/ayetler.js',
    'zekat/',
    'zekat/zekat.css',
    'zekat/zekat.js',
    'zekat/data.js',
    'zekat/hesap.js',
    'zekat/ayetler.js',
    'hayvanlar/',
    'hayvanlar/hayvanlar.css',
    'hayvanlar/hayvanlar.js',
    'hayvanlar/data.js',
    'hayvanlar/ayetler.js',
    'hayvanlar/adlar.js',
    'hayvanlar/cizimler.js',
    'yiyecekler/',
    'yiyecekler/yiyecekler.css',
    'yiyecekler/yiyecekler.js',
    'yiyecekler/data.js',
    'yiyecekler/ayetler.js',
    'yiyecekler/adlar.js',
    'yiyecekler/cizimler.js',
    'mucizeler/',
    'mucizeler/mucizeler.css',
    'mucizeler/mucizeler.js',
    'mucizeler/data.js',
    'mucizeler/ayetler.js',
    'mucizeler/ifadeler.js',
    'arapca/',
    'arapca/arapca.css',
    'arapca/arapca.js',
    'arapca/simgeler.js',
    'arapca/veri/indeks.json'
];

self.addEventListener('install', (event) => {
    // Yeni sürüm hemen devreye girmez; kullanıcı onaylayınca (SKIP_WAITING) girer.
    event.waitUntil(caches.open(CEKIRDEK).then((cache) =>
        cache.addAll(ONBELLEK.map((u) => new Request(u, { cache: 'reload' })))
    ).then(() => cuzleriTasi(true)));
});

// Açılmış cüzleri önceki sürümün önbelleğinden taşır; agdan: güncel hâli indirilir, inmezse eldeki kalır.
async function cuzleriTasi(agdan) {
    const yeni = await caches.open(CUZLER);
    for (const ad of await caches.keys()) {
        if (!ad.startsWith('apps-arapca-') || ad === CUZLER) continue;
        const eski = await caches.open(ad);
        await Promise.all((await eski.keys()).map(async (req) => {
            if (await yeni.match(req)) return;
            const res = agdan ? await fetch(req.url, { cache: 'reload' }).catch(() => null) : null;
            await yeni.put(req, res && res.ok ? res : await eski.match(req));
        }));
    }
}

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        await cuzleriTasi(false);   // kurulumdan sonra eski sürümde açılanlar
        const keys = await caches.keys();
        await Promise.all(keys
            .filter((k) => k.startsWith('apps-') && k !== CEKIRDEK && k !== FONTLAR && k !== CUZLER)
            .map((k) => caches.delete(k)));
        await self.clients.claim();
    })());
});

self.addEventListener('message', (event) => {
    const tip = event.data && event.data.tip;
    if (tip === 'SKIP_WAITING') self.skipWaiting();
    if (tip === 'SURUM' && event.ports[0]) event.ports[0].postMessage({ surum: SURUM });
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    if (req.headers.has('range') || req.destination === 'audio' || req.destination === 'video') return;
    const url = new URL(req.url);

    if (url.origin === 'https://fonts.gstatic.com') { event.respondWith(fontFile(req)); return; }
    if (url.origin === 'https://fonts.googleapis.com') { event.respondWith(fontCss(req, event)); return; }
    if (url.origin !== self.location.origin) return;
    if (url.pathname.endsWith('/sw.js')) return;

    event.respondWith(staleWhileRevalidate(req, event));
});

async function staleWhileRevalidate(req, event) {
    const nav = req.mode === 'navigate';
    const cache = await caches.open(CUZ.test(new URL(req.url).pathname) ? CUZLER : CEKIRDEK);
    const cached = await cache.match(req, { ignoreSearch: nav });
    const network = fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
    }).catch(() => null);
    if (cached) {
        event.waitUntil(network);
        return cached;
    }
    const res = await network;
    if (res) return res;
    if (nav) {
        const home = await cache.match('./');
        if (home) return home;
    }
    return Response.error();
}

async function fontFile(req) {
    const cache = await caches.open(FONTLAR);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
    } catch (e) {
        return Response.error();
    }
}

async function fontCss(req, event) {
    const cache = await caches.open(FONTLAR);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
    }).catch(() => null);
    if (cached) { event.waitUntil(network); return cached; }
    return (await network) || Response.error();
}
