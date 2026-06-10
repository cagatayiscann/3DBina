# Prosedürel Villa Turu — 3D İnteraktif Konut Gezintisi

Next.js 15 (App Router) + React Three Fiber ile geliştirilmiş, **tamamen prosedürel** (hiçbir GLB/dış model yok) 3 katlı modern konutun birinci şahıs 3D turu.

## Özellikler

- **Prosedürel bina**: Dış cephe (pencereler, balkonlar, parapet çatı, kat silmeleri), gezilebilir zemin + 1. kat iç mekanları (salon, adalı mutfak, küvet+duşlu banyo, yatak odaları, çalışma odası), tüm mobilyalar temel geometrilerden üretilir.
- **First-person navigasyon**: Pointer Lock + WASD + fare; Shift ile koşma; merdivenle kat çıkma; eksen ayrımlı AABB çarpışma (duvar boyunca kayma).
- **Hotspot bilgi panelleri**: Oda işaretçilerine/zeminlere tıklayınca (raycast) oda adı, açıklama, m² ve özelliklerle modern bir panel açılır.
- **Minimap**: 2D kat planı, oyuncu konumu + bakış yönü, otomatik kat algılama.
- **Mobil destek**: Sanal joystick (hareket) + sağ bölgede sürükleme (bakış), dokunarak hotspot açma.
- **UI**: Karanlık glassmorphism arayüz, loading/başlangıç ekranı, duraklatma overlay'i, tam ekran butonu, crosshair.
- **Performans**: Tüm yapısal geometri tek `InstancedMesh` (1 draw call), camlar ikinci bir instanced mesh, paylaşılan geometri/materyal önbelleği, tek gölge ışığı, sınırlı DPR.

## Çalıştırma

```bash
npm install
npm run dev
```

Ardından [http://localhost:3000](http://localhost:3000) adresini açın.

## Kontroller

| Girdi | İşlev |
| --- | --- |
| `W A S D` / Ok tuşları | Hareket |
| Fare | Etrafa bakma (Pointer Lock) |
| `Shift` | Koşma |
| Sol tık | Oda işaretçisi / zemin → bilgi paneli |
| `ESC` | Turu duraklat |
| Sol joystick (mobil) | Hareket |
| Sağ bölge sürükleme (mobil) | Bakış |

## Mimari

Binanın tüm yerleşimi tek veri kaynağından üretilir:

- `lib/layout.ts` — duvarlar, kapı/pencere boşlukları, döşemeler, merdiven, balkonlar → hem 3D kutu listesi, hem collision AABB listesi, hem minimap duvar dikdörtgenleri.
- `lib/collision.ts` — daire (oyuncu) vs AABB çözümü + merdiven rampası yükseklik fonksiyonu.
- `lib/rooms.ts` — oda içerikleri (hotspot panelleri, minimap, zemin renkleri).
- `components/scene/` — Structure (instanced), mobilyalar, ışıklar, hotspot'lar.
- `components/controls/` — first-person kontrolcü + mobil joystick.
- `components/ui/` — InfoPanel, Minimap, HUD, StartOverlay.

## Vercel'e Deploy

Proje ek yapılandırma gerektirmez:

```bash
npm i -g vercel
vercel
```

veya repoyu GitHub'a itip Vercel'de "Import Project" ile bağlayın. Canvas içeren uygulama `ssr: false` ile yalnızca istemcide yüklendiği için sunucu tarafında WebGL sorunu yaşanmaz.
