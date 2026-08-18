# PIXORIVA STUDIO — Official Website

> **CAPTURE. FEEL. REMEMBER.**  
> Official web platform for PIXORIVA STUDIO — Photography, Videography, Graphic Design, and Post-Production Services. Based in Ongole & Hyderabad.

---

## 🚀 Netlify Deployment Configuration

This project is fully configured for continuous deployment on **Netlify** using standard Vite & Single Page Application (SPA) configuration.

### Deployment Settings
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **SPA Redirect:** Configured via `netlify.toml` (`/*` -> `/index.html` `200`)

---

## 🔑 Environment Variables Setup

Configure the following environment variables in **Netlify → Site configuration → Environment variables**:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> **Note:** Environment variables must be set in Netlify before deploying, as Vite embeds `import.meta.env` values during `npm run build`.

---

## 🛠 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Type check
npm run type-check

# 5. Build for production
npm run build
```

---

## 🔐 Firebase & Firestore Security Setup

### Firestore Security Rules
Deploy `firestore.rules` to your Firebase project:

```bash
firebase deploy --only firestore:rules
```

### Admin Access Configuration
To grant admin access to a user:
1. Register/create an account via Firebase Auth.
2. In Firestore, create a document in the `users` collection:
   - **Document ID:** `[User UID]`
   - **Field:** `role` = `"admin"`

---

## 📁 Project Structure

```text
pixoriva-website/
├── public/
│   ├── favicon.svg
│   ├── images/
│   └── robots.txt
├── src/
│   ├── components/       # UI, Layout, Quote, About, Contact
│   ├── config/           # Site & Firebase configuration
│   ├── data/             # Service & portfolio catalog data
│   ├── hooks/            # Custom React hooks & context
│   ├── pages/            # Page components & Admin Dashboard
│   ├── utils/            # PDF Generator, WhatsApp, Firebase utils
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── firestore.rules
├── index.html
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```
