# 🛍️ Shopedia — Modern E-Ticaret

<p align="center">
  <strong>React 19 + Vite 6 + Redux Toolkit + Framer Motion</strong><br/>
  Premium tasarım, modern mimari, tam işlevsel e-ticaret deneyimi.
</p>

---

## ✨ Özellikler

- 🎨 **Premium UI** — Glassmorphism header, gradient hero banner, CSS Modules ile özel tasarım
- 🌙 **Dark / Light Tema** — Sistem tercihi algılama + localStorage kalıcılığı
- 🔍 **Debounced Arama** — Anlık ürün ve kategori arama
- 🏷️ **Kategori Filtreleme** — Tüm kategoriler, sayılı pill butonlar
- 📊 **Gelişmiş Sıralama** — Fiyat, puan ve isme göre sıralama
- 🛒 **Sepet Yönetimi** — Framer Motion slide-in drawer, miktar güncelleme, ücretsiz kargo hesaplama
- 💫 **Animasyonlar** — Framer Motion sayfa geçişleri, stagger card animasyonları
- 🔔 **Toast Bildirimler** — Sepet işlemleri için anlık geri bildirim
- 📱 **Tam Responsive** — Mobile-first, 320px'den 1920px'e kadar
- ⚡ **Code Splitting** — React.lazy + Suspense ile performanslı yükleme
- ♿ **Erişilebilirlik** — ARIA etiketleri, semantic HTML, focus yönetimi
- 🔖 **SEO** — Meta tags, Open Graph, semantic heading hiyerarşisi

---

## 🏗️ Teknoloji Stack

| Teknoloji | Versiyon | Kullanım |
|-----------|----------|---------|
| React | 19.x | UI Framework |
| Vite | 6.x | Build Tool |
| Redux Toolkit | 2.x | State Management |
| React Router DOM | 7.x | Routing |
| Framer Motion | 12.x | Animasyonlar |
| React Hot Toast | 2.x | Bildirimler |
| React Icons | 5.x | İkon Seti |
| Axios | 1.x | HTTP Client |

**API:** [FakeStore API](https://fakestoreapi.com)

---

## 📁 Proje Yapısı

```
src/
├── assets/              # Statik dosyalar (logo, görseller)
├── components/
│   ├── cart/            # CartDrawer, CartItem
│   ├── home/            # HeroBanner
│   ├── layout/          # Header, Footer, Layout
│   ├── product/         # ProductCard, ProductGrid, CategoryFilter
│   └── ui/              # Button, Skeleton, StarRating
├── config/
│   └── RouterConfig.jsx # Lazy yüklenen route'lar
├── hooks/               # useTheme, useDebounce
├── pages/               # Home, ProductDetail, NotFound
├── redux/
│   ├── store.js
│   └── slices/          # productSlice, basketSlice, themeSlice, filterSlice
├── styles/
│   ├── globals.css      # CSS reset + design tokens
│   ├── theme.css        # Dark/Light tema CSS variables
│   ├── animations.css   # Keyframe animasyonlar
│   └── modules/         # Component-scoped CSS Modules
└── utils/               # formatPrice, constants
```

---

## 🚀 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Build önizleme
npm run preview
```

---

## 🎨 Tasarım Sistemi

Proje, CSS Custom Properties (değişkenler) üzerine kurulu bir design token sistemi kullanmaktadır.

```css
/* Örnek token'lar */
--accent:        #7C3AED   /* Ana marka rengi */
--bg-primary:    #FAFAFA   /* Sayfa arka planı */
--text-primary:  #111827   /* Ana metin */
--shadow-md:     ...       /* Gölge katmanları */
--radius-lg:     16px      /* Yuvarlatılmış köşeler */
```

Tema değişimi `data-theme="dark|light"` attribute'u ile `<html>` elementine uygulanır — DOM manipülasyonu yoktur.

---

## 📄 Lisans

MIT
