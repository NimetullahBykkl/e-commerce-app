# 🛍️ SHOPEDIA — Modern E-Ticaret Dönüşüm Planı

> **Proje:** Shopedia E-Commerce  
> **Mevcut Stack:** React 19 + Vite 6 + Redux Toolkit + MUI 7 + Axios  
> **API:** FakeStore API (`https://fakestoreapi.com`)  
> **Tarih:** 2026-05-13  

---

## 📋 MEVCUT DURUM ANALİZİ

### Proje Yapısı
```
src/
├── App.jsx              # Ana uygulama (tema + drawer sepet)
├── App.css              # Global stiller
├── main.jsx             # Entry point (Provider + BrowserRouter)
├── index.css            # Boş
├── components/
│   ├── Header.jsx       # Navbar (logo, arama, tema, sepet)
│   ├── Loading.jsx      # MUI Backdrop spinner
│   ├── Product.jsx      # Tekil ürün kartı
│   ├── ProductDetails.jsx # Ürün detay sayfası
│   └── ProductList.jsx  # Ürün listesi grid
├── config/
│   └── RouterConfig.jsx # 2 route: Home + ProductDetails
├── container/
│   └── PageContainer.jsx # MUI Container wrapper
├── css/
│   ├── Header.css       # Header stilleri
│   └── Product.css      # Ürün kartı stilleri
├── image/
│   └── logo.png         # Mevcut logo
├── pages/
│   └── Home.jsx         # Sadece ProductList render
└── redux/
    ├── store.jsx
    └── slices/
        ├── appSlice.jsx     # Boş (kullanılmıyor)
        ├── basketSlice.jsx  # Sepet CRUD + localStorage
        └── productSlice.jsx # API fetch + selectedProduct
```

### Tespit Edilen Sorunlar

#### 🔴 Kritik Teknik Sorunlar
1. **Inline style abuse** — App.jsx'te 100+ satır inline style var, bakım imkansız
2. **Tema yönetimi DOM manipülasyonu** — `document.body.style` ile direkt DOM müdahalesi (React anti-pattern)
3. **`router-dom` gereksiz paket** — `react-router-dom` zaten var, `router-dom` fazlalık
4. **Logo path hard-coded** — `./src/image/logo.png` production'da çalışmaz
5. **`flex-column` class'ı yanlış** — `flex-direction: row` yazılmış, `column` olması lazım
6. **ProductDetails'da `==` kullanımı** — Strict equality (`===`) olmalı
7. **`map` yerine `find` kullanılmalı** — `getProductById` fonksiyonunda
8. **count 0'dan başlıyor** — Kullanıcı 0 ürünle sepete ekleyebilir
9. **decrement negatife gidebilir** — Alt sınır kontrolü yok
10. **useEffect dependency eksik** — ProductDetails'da `id` dependency yok

#### 🟡 Tasarım/UX Sorunları
1. Sadece 2 sayfa var (Home + Detail) — Kategoriler, Favoriler, Sepet sayfası yok
2. Responsive tasarım yok — Mobilde kırılıyor
3. Footer yok
4. Arama çalışmıyor (sadece input var)
5. Skeleton loading yok
6. Ürün kartları çok basit
7. Animasyon ve geçiş efektleri minimal
8. SEO meta tag'leri yok

---

## 🎯 DÖNÜŞÜM HEDEFLERİ

### Vizyon
Shopedia'yı **premium, modern, tam işlevsel** bir e-ticaret deneyimine dönüştürmek. Trendyol/Amazon kalitesinde UI/UX.

### Hedef Özellikler
- ✅ Tam responsive (mobile-first)
- ✅ Dark/Light tema (CSS Variables ile)
- ✅ Gerçek arama fonksiyonu
- ✅ Kategori filtreleme
- ✅ Ürün favorileme
- ✅ Gelişmiş sepet (miktar güncelleme, toplam hesaplama)
- ✅ Skeleton loading
- ✅ Smooth animasyonlar (Framer Motion)
- ✅ Toast bildirimler
- ✅ Modern tipografi (Google Fonts: Inter)
- ✅ SEO optimizasyonu

---

## 🏗️ YENİ MİMARİ

### Teknoloji Stack (Güncellenmiş)
| Teknoloji | Versiyon | Amaç |
|-----------|----------|------|
| React | 19.x | UI Framework |
| Vite | 6.x | Build tool |
| Redux Toolkit | 2.x | State management |
| React Router DOM | 7.x | Routing |
| Framer Motion | 12.x | Animasyonlar |
| React Hot Toast | 2.x | Bildirimler |
| React Icons | 5.x | İkonlar |
| Axios | 1.x | HTTP client |
| CSS Modules | Built-in | Scoped styling |

> **Kaldırılacaklar:** `@mui/material`, `@emotion/react`, `@emotion/styled`, `router-dom` (gereksiz)  
> **Eklenecekler:** `framer-motion`, `react-hot-toast`  
> **Neden MUI kaldırılıyor?** Proje kendi design system'ine sahip olacak. MUI gereksiz bundle boyutu ekliyor (~300KB). Vanilla CSS ile tam kontrol sağlanacak.

### Yeni Dosya Yapısı
```
src/
├── main.jsx
├── App.jsx
├── styles/
│   ├── globals.css          # CSS reset, variables, fonts
│   ├── theme.css            # Dark/light tema token'ları
│   ├── animations.css       # Keyframe animasyonlar
│   └── modules/
│       ├── Header.module.css
│       ├── Footer.module.css
│       ├── ProductCard.module.css
│       ├── ProductDetail.module.css
│       ├── ProductGrid.module.css
│       ├── CartDrawer.module.css
│       ├── CategoryFilter.module.css
│       ├── SearchBar.module.css
│       ├── HeroBanner.module.css
│       ├── Skeleton.module.css
│       └── Button.module.css
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx       # Header + Footer wrapper
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Skeleton.jsx
│   │   ├── Badge.jsx
│   │   ├── Modal.jsx
│   │   └── StarRating.jsx
│   ├── product/
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── CategoryFilter.jsx
│   ├── cart/
│   │   ├── CartDrawer.jsx
│   │   └── CartItem.jsx
│   └── home/
│       ├── HeroBanner.jsx
│       └── SearchBar.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetail.jsx
│   ├── CategoryPage.jsx
│   └── NotFound.jsx
├── hooks/
│   ├── useTheme.js
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── redux/
│   ├── store.js
│   └── slices/
│       ├── productSlice.js
│       ├── basketSlice.js
│       ├── themeSlice.js
│       └── filterSlice.js
├── utils/
│   ├── formatPrice.js
│   └── constants.js
├── config/
│   └── RouterConfig.jsx
└── assets/
    └── logo.png
```

---

## 🎨 TASARIM SİSTEMİ

### Renk Paleti
```css
/* Light Tema */
--bg-primary: #FAFAFA;
--bg-secondary: #FFFFFF;
--bg-tertiary: #F3F4F6;
--text-primary: #111827;
--text-secondary: #6B7280;
--accent: #7C3AED;         /* Mor — premium his */
--accent-hover: #6D28D9;
--accent-light: #EDE9FE;
--success: #10B981;
--danger: #EF4444;
--warning: #F59E0B;
--border: #E5E7EB;
--shadow: rgba(0, 0, 0, 0.08);

/* Dark Tema */
--bg-primary: #0F172A;
--bg-secondary: #1E293B;
--bg-tertiary: #334155;
--text-primary: #F1F5F9;
--text-secondary: #94A3B8;
--accent: #A78BFA;
--accent-hover: #8B5CF6;
--accent-light: rgba(167, 139, 250, 0.15);
--border: #334155;
--shadow: rgba(0, 0, 0, 0.3);
```

### Tipografi
```css
--font-primary: 'Inter', sans-serif;
--font-display: 'Inter', sans-serif;
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;
```

### Spacing & Border Radius
```css
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;
```

### Glassmorphism Header
```css
.header {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}
```

---

## 📐 SAYFA PLANLARI

### 1. Home Page
- **Hero Banner** — Gradient arka plan, animasyonlu başlık, CTA butonu
- **Kategori Filtreleri** — Yatay kaydırılabilir pill butonlar (electronics, jewelery, men's clothing, women's clothing)
- **Arama Çubuğu** — Debounced real-time arama, arama ikonu animasyonu
- **Ürün Grid** — Responsive grid (1/2/3/4 kolon), skeleton loading, fade-in animasyon
- **Footer** — Linkler, sosyal medya ikonları, copyright

### 2. Product Detail Page
- **Breadcrumb** — Home > Kategori > Ürün Adı
- **Ürün Galerisi** — Büyük görsel, zoom efekti
- **Ürün Bilgileri** — Başlık, açıklama, fiyat, yıldız rating
- **Miktar Seçici** — +/- butonlar (min: 1, UI feedback)
- **Sepete Ekle** — Animasyonlu buton + toast bildirim
- **İlgili Ürünler** — Aynı kategoriden ürünler

### 3. Category Page (Yeni)
- Seçilen kategoriye göre filtrelenmiş ürünler
- Sıralama seçeneği (fiyat artan/azalan)

### 4. 404 Page (Yeni)
- Şık 404 tasarımı, ana sayfaya yönlendirme

---

## 🔧 UYGULAMA ADIMLARI (SIRALAMA)

### Faz 1: Temel Altyapı
```
Adım 1.1 — package.json güncelle (MUI kaldır, framer-motion & react-hot-toast ekle)
Adım 1.2 — Gereksiz dosyaları temizle (App.css, css/ klasörü, index.css eski içerik)
Adım 1.3 — styles/globals.css oluştur (CSS reset, Google Font import, CSS variables)
Adım 1.4 — styles/theme.css oluştur (dark/light token sistemi)
Adım 1.5 — styles/animations.css oluştur (fadeIn, slideUp, pulse, shimmer)
Adım 1.6 — index.html güncelle (meta tags, font preconnect, title)
```

### Faz 2: State Management Modernizasyonu
```
Adım 2.1 — themeSlice.js oluştur (dark/light + localStorage persist)
Adım 2.2 — filterSlice.js oluştur (kategori, arama, sıralama)
Adım 2.3 — basketSlice.js refactor (bug fix: count validation, strict equality)
Adım 2.4 — productSlice.js refactor (error handling, rejected case)
Adım 2.5 — appSlice.jsx kaldır (kullanılmıyor)
Adım 2.6 — store.js güncelle
Adım 2.7 — useTheme.js custom hook
Adım 2.8 — useDebounce.js custom hook
```

### Faz 3: UI Bileşenleri
```
Adım 3.1 — Button.jsx + Button.module.css (variants: primary, secondary, danger, ghost)
Adım 3.2 — Skeleton.jsx + Skeleton.module.css (shimmer animasyonlu)
Adım 3.3 — Badge.jsx (sepet ürün sayısı)
Adım 3.4 — StarRating.jsx (ürün puanı gösterimi)
Adım 3.5 — Modal.jsx (genel amaçlı modal)
```

### Faz 4: Layout Bileşenleri
```
Adım 4.1 — Header.jsx yeniden yaz + Header.module.css (glassmorphism, sticky, animasyonlu)
Adım 4.2 — Footer.jsx + Footer.module.css (modern grid footer)
Adım 4.3 — Layout.jsx (Header + children + Footer + Toaster)
Adım 4.4 — SearchBar.jsx + SearchBar.module.css (debounced arama, ikon animasyonu)
```

### Faz 5: Ürün Bileşenleri
```
Adım 5.1 — ProductCard.jsx + ProductCard.module.css (hover efekt, favori ikonu, rating, fiyat badge)
Adım 5.2 — ProductGrid.jsx + ProductGrid.module.css (responsive grid + skeleton fallback)
Adım 5.3 — CategoryFilter.jsx + CategoryFilter.module.css (pill butonlar, aktif state animasyon)
```

### Faz 6: Sepet Bileşenleri
```
Adım 6.1 — CartItem.jsx (ürün görseli, miktar kontrol, silme, fiyat)
Adım 6.2 — CartDrawer.jsx + CartDrawer.module.css (slide-in drawer, framer-motion ile)
```

### Faz 7: Sayfalar
```
Adım 7.1 — HeroBanner.jsx + HeroBanner.module.css (gradient, animasyonlu text)
Adım 7.2 — Home.jsx yeniden yaz (Hero + Search + Categories + Grid)
Adım 7.3 — ProductDetail.jsx yeniden yaz (breadcrumb, zoom, ilgili ürünler)
Adım 7.4 — CategoryPage.jsx (yeni sayfa)
Adım 7.5 — NotFound.jsx (yeni 404 sayfası)
```

### Faz 8: Entegrasyon
```
Adım 8.1 — RouterConfig.jsx güncelle (yeni route'lar ekle)
Adım 8.2 — App.jsx yeniden yaz (temiz, Layout wrapper kullan)
Adım 8.3 — main.jsx güncelle
Adım 8.4 — utils/formatPrice.js ve constants.js oluştur
```

### Faz 9: Son Dokunuşlar
```
Adım 9.1 — Tüm sayfalarda Framer Motion page transition
Adım 9.2 — Toast entegrasyonu (sepete ekleme/silme bildirimleri)
Adım 9.3 — Scroll-to-top fonksiyonu
Adım 9.4 — Responsive test (320px - 1920px)
Adım 9.5 — Performance optimizasyonu (React.lazy, Suspense)
Adım 9.6 — Favicon güncelle
Adım 9.7 — Logo dosyasını assets/ altına taşı
```

---

## 🧩 BİLEŞEN DETAYLARI

### Header Bileşeni
```
Özellikler:
- Glassmorphism efekti (backdrop-filter: blur)
- Sticky pozisyon, scroll'da shadow artışı
- Logo + marka adı (tıklanabilir, ana sayfa)
- Arama çubuğu (entegre veya toggle)
- Tema değiştirme butonu (güneş/ay ikonu, dönerek geçiş)
- Sepet ikonu + badge (ürün sayısı)
- Mobilde hamburger menü
```

### ProductCard Bileşeni
```
Özellikler:
- Hover'da scale(1.03) + shadow artışı
- Ürün görseli (object-fit: cover, aspect-ratio: 1)
- Kategori etiketi (üst köşe, pill badge)
- Yıldız rating gösterimi
- Fiyat (büyük, bold, accent renk)
- "Detaylar" butonu (hover animasyonu)
- Favori kalp ikonu (sağ üst köşe)
- Staggered fade-in animasyon (grid'de sırayla belirme)
```

### CartDrawer Bileşeni
```
Özellikler:
- Sağdan slide-in (Framer Motion AnimatePresence)
- Overlay backdrop (tıklanabilir, kapanır)
- Ürün listesi (görsel, başlık, miktar, fiyat)
- Miktar güncelleme (+/- butonlar)
- Ürün silme (swipe veya buton)
- Toplam tutar (alt kısım, sticky)
- Boş sepet görseli + mesajı
- Sepeti temizle butonu
```

### HeroBanner Bileşeni
```
Özellikler:
- Gradient arka plan (accent renk tonları)
- Büyük başlık: "Shopedia'ya Hoş Geldiniz"
- Alt başlık: "En iyi ürünleri keşfedin"
- CTA butonu: "Alışverişe Başla" (aşağı scroll)
- Floating dekoratif şekiller (animasyonlu)
- Responsive yükseklik
```

---

## 🎬 ANİMASYON PLANI

### Framer Motion Kullanımı
```javascript
// Sayfa geçişleri
const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};

// Ürün kartları stagger
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};
```

### CSS Animasyonları
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
```

---

## 📱 RESPONSİVE BREAKPOINTS

```css
/* Mobile First */
--mobile: 0px;        /* 1 kolon grid */
--tablet: 640px;      /* 2 kolon grid */
--laptop: 1024px;     /* 3 kolon grid */
--desktop: 1280px;    /* 4 kolon grid */
```

---

## ✅ KALİTE KONTROL LİSTESİ

### Teknik
- [ ] Tüm console.log/console.error kaldırılacak
- [ ] PropTypes veya varsayılan değerler eklenecek
- [ ] Tüm useEffect dependency array'leri doğru olacak
- [ ] Strict equality (`===`) kullanılacak
- [ ] `key` prop'ları unique olacak
- [ ] Accessibility (aria-label, alt text, semantic HTML)
- [ ] Error boundary eklenecek
- [ ] Boş state'ler için fallback UI

### Performans
- [ ] React.lazy ile code splitting
- [ ] Görseller için loading="lazy"
- [ ] useMemo/useCallback gereken yerlerde
- [ ] Bundle size optimizasyonu (MUI kaldırma ~300KB kazanç)

### SEO
- [ ] Her sayfa için title ve meta description
- [ ] Semantic HTML (header, main, nav, section, article, footer)
- [ ] H1-H6 hiyerarşisi doğru
- [ ] Open Graph meta tags

---

## 📌 ÖNEMLİ KURALLAR

1. **Asla inline style kullanma** — Her şey CSS Modules ile olacak
2. **DOM manipülasyonu yapma** — Tema için CSS Variables + data attribute kullan
3. **Hardcoded path kullanma** — Import ile dosya referansı ver
4. **MUI bileşen kullanma** — Kendi bileşenlerini yaz (tam kontrol)
5. **Her bileşen tek sorumluluk** — Separation of concerns
6. **Türkçe UI metinleri** — Butonlar, mesajlar, placeholder'lar Türkçe
7. **Her dosya `.js` uzantılı** — JSX olmayan dosyalar `.js` olmalı (slice, hook, util)
8. **CSS değişkenleri kullan** — Renk, font, spacing her yerde token olarak
9. **Mobile-first yaklaşım** — Küçük ekrandan büyüğe doğru CSS yaz
10. **Framer Motion** — Sayfa geçişleri ve list animasyonları için kullan

---

## 🚀 BAŞLATMA KOMUTU

```bash
# Bağımlılık güncelleme
npm uninstall @mui/material @emotion/react @emotion/styled router-dom
npm install framer-motion react-hot-toast
npm run dev
```

---

> **Bu doküman, projenin modernizasyon sürecinde rehber olarak kullanılacaktır.**  
> **Her faz tamamlandığında kontrol listesi güncellenecektir.**
