# 🗺️ Harita Task – React & Next.js Real Estate Map App

Bu proje, kullanıcıların **emlak ilanlarını harita üzerinde filtreleyerek görüntüleyebildiği** modern bir web uygulamasıdır.  
React, Next.js, Redux Toolkit ve Leaflet teknolojileriyle geliştirilmiştir.

---

## 🚀 Özellikler

- 🌍 **Harita Entegrasyonu (Leaflet)**
  - İlanların koordinatlarını harita üzerinde marker olarak gösterir.
  - Seçilen ilan konumuna otomatik **zoom ve odaklama** yapılır.
  - Seçili marker kırmızı renkle vurgulanır.

- 🧭 **Filtreleme Sistemi (Redux Toolkit)**
  - Durum, kategori, oda sayısı, alt kategori ve ilçe bazlı filtreleme.
  - Filtreler global state’te tutulur (Redux).
  - Filtreler URL parametrelerine senkronize edilir.
  - Sayfa yenilense bile filtre durumu korunur.

- 🏘️ **Dinamik Listeleme (Card View)**
  - Haritadaki marker’larla senkronize çalışan ilan kartları.
  - Kart seçildiğinde harita marker’ı aktifleşir ve zoom yapılır.

- 🔄 **URL Senkronizasyonu**
  - `useSearchParams` ile URL tabanlı filtre durumu yönetimi.
  - Filtre değiştiğinde URL otomatik güncellenir.

- 🧩 **Redux State Yönetimi**
  - `filtersSlice` → Filtre CRUD işlemleri
  - `listingsSlice` → İlan listesi ve seçili ilan bilgisi
  - `Provider` yapısı ile global erişim

- ⚡ **Modern Frontend Stack**
  - Next.js 14 (App Router)
  - React 18
  - Redux Toolkit
  - Material UI
  - React-Leaflet (Leaflet 1.9)
  - TypeScript

---

## ⚙️ Kurulum ve Çalıştırma

### 1️⃣ Bağımlılıkları yükle
```bash
npm install
```

### 2️⃣ Geliştirme modunda başlat
```bash
npm run dev
```
➡ [http://localhost:3000](http://localhost:3000)

---

## 🧭 Redux Yapısı (Filtre CRUD)

| İşlem | Redux Action | Açıklama |
|--------|---------------|-----------|
| **Create/Update** | `setFilter()` | Yeni filtre ekler veya günceller |
| **Read** | `useSelector()` | Mevcut filtreleri okur |
| **Delete (Tekil)** | `removeRoom()` | Belirli filtreyi kaldırır |
| **Delete All** | `clearAll()` | Tüm filtreleri sıfırlar |

---

## 🧩 Teknolojiler

| Kategori | Teknoloji |
|-----------|------------|
| Framework | Next.js 14, React 18 |
| State Management | Redux Toolkit |
| UI | Material UI (MUI) |
| Harita | React Leaflet + Leaflet 1.9 |
| Dil | TypeScript |
| Diğer | URL sync, Suspense, Dynamic import |

---


## 📄 Lisans
Bu proje [MIT License](LICENSE) kapsamında yayınlanmıştır.
