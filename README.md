# ServeNow — Service Booking App

A full-stack-ready React application with Firebase Auth, i18n (English + Arabic RTL), and payment integration (Stripe + PayPal). Built with MUI v5 and Vite.

---

## 🗂 Project Structure

```
service-booking/
├── index.html
├── vite.config.js
├── package.json
├── .env
└── src/
    ├── main.jsx              ← app entry
    ├── App.jsx               ← routes + RTL theme switcher
    ├── firebase/
    │   └── config.js         ← Firebase init
    ├── i18n/
    │   ├── index.js          ← i18next setup
    │   └── locales/
    │       ├── en.json       ← English strings
    │       └── ar.json       ← Arabic strings (RTL)
    ├── theme/
    │   └── theme.js          ← MUI luxury theme with RTL support
    ├── context/
    │   └── AuthContext.jsx   ← Firebase auth (email + Google)
    ├── components/
    │   ├── Navbar.jsx
    │   ├── LanguageSwitcher.jsx
    │   └── ProtectedRoute.jsx
    └── pages/
        ├── HomePage.jsx      ← hero + services grid
        ├── LoginPage.jsx     ← email + Google sign in
        ├── RegisterPage.jsx  ← email + Google sign up
        ├── PaymentPage.jsx   ← Stripe + PayPal tabs
        └── DashboardPage.jsx ← user dashboard
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in your keys (see sections below).###

### 3. Start the dev server

```bash
npm run dev
```

---

## 🔑 API Keys Setup

### Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Click **Add app → Web**
4. Copy the config values into your `.env`
5. Enable **Authentication → Sign-in methods**:
   - ✅ Email/Password
   - ✅ Google

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Copy the **Publishable Key** (starts with `pk_test_`)
3. For production, create a backend endpoint to create `PaymentIntents`

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

> **Test card:** `4242 4242 4242 4242` · any future date · any CVC

### PayPal

1. Go to [PayPal Developer](https://developer.paypal.com/dashboard/applications)
2. Create a **Sandbox app** → copy the **Client ID**

```env
VITE_PAYPAL_CLIENT_ID=...
```

---

## 🌍 Localization

The app supports **English (LTR)** and **Arabic (RTL)**.

- Toggle using the `EN / عر` switcher in the navbar
- The MUI theme automatically switches direction
- Emotion CSS cache switches between LTR and RTL plugins
- All strings are in `src/i18n/locales/en.json` and `ar.json`

To add a new language:

1. Create `src/i18n/locales/fr.json`
2. Import and register it in `src/i18n/index.js`
3. Add a flag button in `LanguageSwitcher.jsx`

---

## 💳 Payment Architecture

### Stripe (Card)

- Uses `@stripe/react-stripe-js` with `Elements` + `CardElement`
- Demo mode: `createPaymentMethod` flow
- **Production:** Add a backend endpoint (`/create-payment-intent`) that returns a `clientSecret`, then use `stripe.confirmCardPayment(clientSecret, ...)`

### PayPal

- Uses `@paypal/react-paypal-js` with `PayPalScriptProvider` + `PayPalButtons`
- Order is created and captured client-side for demo
- **Production:** Move `createOrder` and `onApprove` to your backend for security

---

## 🔒 Protected Routes

`/payment` and `/dashboard` require the user to be authenticated. Unauthenticated users are redirected to `/login`, and after login they are returned to the page they originally tried to visit.

---

## 🎨 Design System

| Token        | Value                      |
| ------------ | -------------------------- |
| Primary      | `#0A1628` (Deep Navy)      |
| Secondary    | `#C8922A` (Warm Gold)      |
| Background   | `#F9F7F4` (Warm Off-white) |
| Heading Font | Cormorant Garamond (serif) |
| Body Font    | DM Sans / Noto Sans Arabic |

---

## 📦 Build for Production

```bash
npm run build
```

Output is in the `dist/` folder — deploy to Vercel, Netlify, or any static host.
