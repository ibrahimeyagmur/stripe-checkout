# Stripe Checkout Demo

Stripe Checkout entegrasyonunu gösteren full-stack bir web uygulaması. React + TypeScript frontend ve Node.js + Express backend kullanılarak geliştirilmiştir.

> ⚠️ **Bu uygulama yalnızca Stripe test modunda çalışır. Gerçek ödeme işlemi yapılmaz.**

## Özellikler

- 🔒 Stripe Checkout hosted ödeme sayfası
- 💳 Gerçekçi kredi kartı önizlemesi
- 🧾 Profesyonel ödeme makbuzu görünümü
- 📱 Responsive tasarım
- 🎨 Premium fintech UI/UX

## Teknolojiler

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- React Router

### Backend
- Node.js
- Express
- TypeScript
- Stripe SDK

## Kurulum

### 1. Repoyu klonlayın

```bash
git clone https://github.com/ibrahimeyagmur/stripe-checkout.git
cd stripe-checkout
```

### 2. Bağımlılıkları yükleyin

```bash
# Client
cd client
npm install

# Server
cd ../server
npm install
```

### 3. Environment değişkenlerini ayarlayın

Server klasöründe `.env` dosyası oluşturun:

```bash
cd server
cp .env.example .env
```

`.env` dosyasını düzenleyin:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
CLIENT_URL=http://localhost:5173
PORT=4242
```

> 🔑 Stripe API anahtarlarınızı [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys) adresinden alabilirsiniz.

### 4. Uygulamayı başlatın

İki ayrı terminal açın:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Uygulama http://localhost:5173 adresinde çalışacaktır.

## Kullanım

1. Ana sayfada ödeme tutarını girin (₺)
2. "Continue to payment" butonuna tıklayın
3. Stripe Checkout sayfasına yönlendirileceksiniz
4. Test kartı bilgilerini girin
5. Ödeme sonucu sayfasında detayları görüntüleyin

## Test Kartları

| Kart Numarası | Açıklama |
|---------------|----------|
| `4242 4242 4242 4242` | Başarılı ödeme |
| `4000 0000 0000 9995` | Reddedilen kart |
| `4000 0025 0000 3155` | 3D Secure doğrulama |

- **Son kullanma tarihi:** Gelecekte herhangi bir tarih (örn: 12/25)
- **CVC:** Herhangi 3 haneli sayı (örn: 123)
- **Posta kodu:** Herhangi 5 haneli sayı (örn: 12345)

## API Endpoints

### POST `/api/checkout/create-session`

Yeni bir checkout session oluşturur.

**Request Body:**
```json
{
  "amount": 5000,
  "currency": "try"
}
```

**Response:**
```json
{
  "url": "https://checkout.stripe.com/...",
  "id": "cs_test_..."
}
```

### GET `/api/checkout/session/:sessionId`

Session detaylarını getirir.

**Response:**
```json
{
  "session": { ... },
  "customer": { ... },
  "paymentIntent": { ... },
  "charge": { ... },
  "paymentMethod": { ... },
  "summary": {
    "amount": 500000,
    "amountFormatted": "₺5.000,00",
    "currency": "try",
    "paymentStatus": "paid",
    ...
  }
}
```

## Proje Yapısı

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI bileşenleri
│   │   ├── pages/          # Sayfa bileşenleri
│   │   ├── lib/            # Yardımcı fonksiyonlar
│   │   └── types/          # TypeScript tipleri
│   └── ...
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API route'ları
│   │   ├── lib/            # Stripe yapılandırması
│   │   └── types/          # TypeScript tipleri
│   └── ...
│
└── README.md
```

## Lisans

MIT
