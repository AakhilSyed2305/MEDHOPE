# MEDHOPE-PFD (Patient Fundraising & Donation Platform)

MEDHOPE-PFD is a premium medical crowdfunding and patient fundraising ecosystem designed as a healthcare startup platform (GoFundMe/Milaap hybrid). It connects patients in need of emergency funding with verified donors, supported by automated hospital verification billing escrows.

---

## 🌟 Key Features

### 1. Ultra Premium UX/UI Design
- **Poppins Modern Typography**: Google Fonts loading.
- **Glassmorphism & Shadows**: High-end look and feel.
- **Responsive Navigation**: Full mobile support.
- **Micro Interactions & Animations**: Controlled by Framer Motion.
- **Dark Mode Support**: Seamless toggle styling.

### 2. Campaign Operations
- **Interactive Browsing & Search**: Live keyword search and category tags.
- **Multi-Step Fundraiser Builder**: Multi-phase creation wizard.
- **Transparent Audit Downloads**: Invoices, prescriptions, and identity proof downloads.
- **Flexible Donation Sliders**: Presets (₹100, ₹500, ₹1000) and custom inputs.
- **Demo Gateway & QR Sharing**: Interactive UPI/Card gates and QR codes.

### 3. Role-Based Dashboards
- **Patient Dashboard**: Goal progress tracking, Recharts transaction graphs, and withdrawal settlement requests.
- **Admin Dashboard**: Verification approvals queue and transaction audits.
- **Profile Center**: Avatar displays, information updates, and donation histories.

---

## 🛠️ Tech Stack

- **Frontend Core**: React.js, Vite
- **CSS & Stylings**: Tailwind CSS, PostCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Graphics & Charts**: Recharts
- **Database & Auth**: Firebase / Firestore (with LocalStorage fallbacks)

---

## 📦 Directory Structure

```
MEDHOPE/
├── package.json          # Dependencies & Scripts
├── vite.config.js        # Vite parameters
├── tailwind.config.js    # Premium color extensions
├── postcss.config.js     # PostCSS styling setup
├── index.html            # Core entry file
├── src/
│   ├── main.jsx          # Entry bootloader
│   ├── index.css         # Global tailwind styles & meshes
│   ├── App.jsx           # Routing & global context boundaries
│   ├── components/       # Custom reusable components
│   │   ├── Navbar.jsx          # Glassmorphic header with user dropdowns
│   │   ├── Footer.jsx          # Detailed links and trust badges
│   │   ├── ThemeToggle.jsx     # Framer-Motion dark mode toggler
│   │   ├── CampaignCard.jsx    # Progress indicators and action keys
│   │   ├── AnimatedCounter.jsx # Numeric roll-up stat tickers
│   │   ├── LoadingSkeleton.jsx # Placeholders for fetching states
│   │   └── Toast.jsx           # Global sliding alert notifications
│   ├── context/          # State systems
│   │   ├── AuthContext.jsx     # Mode configurations (Firebase/Mock)
│   │   └── DatabaseContext.jsx # Refreshes for campaigns & donors
│   ├── services/         # API layers
│   │   ├── firebase.js         # Firebase config loader
│   │   └── mockDb.js           # LocalStorage query adapters
│   ├── pages/            # Core views
│   │   ├── Home.jsx            # Landing page
│   │   ├── Campaigns.jsx       # Campaign gallery
│   │   ├── CampaignDetails.jsx # Story & donation page
│   │   ├── CreateFundraiser.jsx# Multi-step creation form
│   │   ├── PatientDashboard.jsx# Analytics and bank withdrawals
│   │   ├── AdminDashboard.jsx  # Audit control rooms
│   │   ├── Profile.jsx         # Profile settings & logs
│   │   ├── Login.jsx           # Log-in forms
│   │   ├── Signup.jsx          # Signup forms
│   │   └── NotFound.jsx        # 404 handler page
```

---

## 🔌 Dual-Mode Backend Setup (Firebase / LocalStorage)

To ensure the evaluator can run and review all features instantly without configuration delays, the database layer automatically operates in **Simulated LocalStorage Mode** if no Firebase configs are provided.

### To Enable Live Firebase:
Create a `.env` file in the root folder (`d:/Projects/MEDHOPE/.env`) and add:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

---

## 🔑 Evaluator Test Credentials

In Simulated/Mock Mode, you can use these seeded credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin Board** | `admin@medhope.org` | `adminpassword` |
| **Patient Profile** | `patient@gmail.com` | `patientpassword` |
| **Donor Profile** | `donor@gmail.com` | `donorpassword` |

You can also sign up as a new user (with any password).

---

## 🚀 Running Locally

1. **Extract / Navigate to Workspace**:
   ```bash
   cd MEDHOPE
   ```

2. **Install Packages**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Production Build**:
   ```bash
   npm run build
   ```
