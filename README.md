<div align="center">

<img src="./public/readme/hero-banner.jpg" alt="StudyHive — Collaborative Learning & Live Tutoring Platform" width="100%" />

<br />
<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-StudyHive-3B7BF8?style=for-the-badge&logo=vercel&logoColor=white)](https://study-hive-steel.vercel.app/)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-0C173B?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-10B981?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

### Collaborative Study Sessions, Verified Tutors & Role-Based Learning Workspaces

[**Explore Live App →**](https://study-hive-steel.vercel.app/) · [**Browse Courses**](https://study-hive-steel.vercel.app/course) · [**Meet Tutors**](https://study-hive-steel.vercel.app/tutor)

</div>

---

## ✨ About StudyHive

**StudyHive** is a modern full-stack EdTech platform built with **Next.js 15 App Router**, **MongoDB Atlas**, **Stripe**, and **Firebase Authentication**. It connects students with verified tutors through live collaborative study sessions, interactive personal study passes, shared course materials, and dedicated role-based dashboards for **Students**, **Tutors**, and **Administrators**.

### Signature UX Highlights
- **Interactive Animated Owl Mascot** — Greets logged-in learners by name, waves, blinks, reacts with playful peekaboo animations, and **covers its eyes** when entering sensitive card details during Stripe checkout.
- **3D Interactive Stripe Card Checkout** — Split card inputs (`Card Number`, `Expiry`, `CVC`) synced with a live animated payment card that lifts on card number entry and flips to the security strip on CVC focus.
- **Study Pass Ticket Booked Sessions** — Every enrolled session renders as a perforated study pass with live status filters, search, schedule metadata, and direct access to materials and tutor reviews.
- **Smart Initials Avatars & Responsive Polish** — Crisp auto-generated initials badges when users have no profile photo, plus mobile-first navigation and accessible reduced-motion support.

---

## 📸 Project Showcase

<div align="center">
  <img src="./public/readme/project-showcase-thumbnail.jpg" alt="StudyHive Multi-Screen Showcase — Landing, Booked Study Passes, Stripe Checkout & Mobile" width="100%" />
</div>

---

## 🎯 Core Features by Role

<div align="center">
  <img src="./public/readme/features-banner.jpg" alt="StudyHive Features — Student Study Passes, Live Tutor Studio, and Secure Stripe Checkout" width="100%" />
</div>

<br />

| Role | Capabilities |
| :--- | :--- |
| **🎓 Student** | Browse & filter approved study sessions, book free or paid sessions via Stripe Checkout, access **Personal Study Passes**, download tutor materials, write/edit/delete personal study notes, and submit session reviews. |
| **🧑‍🏫 Tutor** | Create and submit new study sessions for review, track approval status & admin feedback, manage published sessions, and upload/update study materials & drive links for enrolled students. |
| **🛡️ Admin** | View live platform analytics & Recharts dashboards, manage user roles (`Student` / `Tutor` / `Admin`), approve or reject tutor sessions with feedback & registration fees, and moderate all uploaded study materials. |

---

## 🏗️ Tech Stack & Full-Stack Architecture

<div align="center">
  <img src="./public/readme/architecture-banner.jpg" alt="StudyHive Full-Stack Architecture" width="100%" />
</div>

<br />

| Layer | Technology |
| :--- | :--- |
| **Framework & Routing** | Next.js 15 (App Router, Full-Stack Route Handlers) & React 18 |
| **Styling & Design System** | Tailwind CSS, Custom StudyHive Palette (`#FBF7F4`, `#0C173B`, `#3B7BF8`, `#F79806`), Google Fonts (`Outfit`, `DM Sans`, `Caveat`, `Kaushan Script`) |
| **State & Data Fetching** | TanStack React Query (`@tanstack/react-query`) & Axios |
| **Database** | MongoDB Atlas (`mongodb` official Node.js driver) |
| **Authentication & Security** | Firebase Authentication (Email/Password, Google, GitHub) + JWT Session Token API |
| **Payments** | Stripe Elements (`@stripe/react-stripe-js`) & Stripe Payment Intents API |
| **Charts, Icons & Alerts** | Recharts, Lucide React, React Toastify (custom StudyHive theme), SweetAlert2 |
| **Deployment** | Vercel Production (`https://study-hive-steel.vercel.app/`) |

---

## 📁 Project Structure

```bash
studyHive-client/
├── public/
│   ├── images/                  # Custom hero illustration & owl mascot assets
│   ├── readme/                  # GitHub README visual banners
│   └── studyHive-logo.svg       # Custom hexagonal honeycomb-book-cap SVG emblem
└── src/
    ├── app/
    │   ├── (main)/              # Public routes: Home, Courses, Tutors, Support, Login, Register, Session Details
    │   ├── dashboard/           # Protected role workspaces: Student, Tutor, Admin & Profile
    │   ├── api/                 # Full-stack Next.js API Route Handlers (MongoDB, Stripe, JWT)
    │   ├── globals.css          # Brand tokens, toast styling & mascot/card keyframe animations
    │   └── not-found.jsx        # Custom StudyHive 404 experience
    ├── components/
    │   ├── home/                # Landing sections (Banner, Blog, StudySession, HowWorks, AllTutor, StudentSays, Faq, Achievement)
    │   ├── shared/              # Navbar, Footer, UserAvatar (initials fallback)
    │   └── InteractiveOwlMascot.jsx
    ├── Dashboard/               # Student, Tutor, and Admin dashboard views
    ├── page/payment/            # Interactive 3D Stripe CheckoutForm & Payment wrapper
    ├── provider/                # AuthProvider & TanStack Query / Toast Providers
    └── lib/mongodb.js           # Pooled MongoDB Atlas connection helper
```

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Takmim00/Study-Hive.git
cd Study-Hive
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root directory:

```env
# MongoDB Atlas
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password

# Stripe Payments
PAYMENT_SECRET_KEY=sk_test_your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_your_stripe_publishable_key

# JWT
ACCESS_TOKEN_SECRET=your_jwt_secret_key

# Firebase Authentication
NEXT_PUBLIC_API_KEY=your_firebase_api_key
NEXT_PUBLIC_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_APP_ID=your_firebase_app_id
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Live Deployment

- **Production URL:** [https://study-hive-steel.vercel.app/](https://study-hive-steel.vercel.app/)
- **Repository:** [https://github.com/Takmim00/Study-Hive](https://github.com/Takmim00/Study-Hive)

---

<div align="center">
  Built with care for collaborative learners & mentors on <strong>StudyHive</strong> 🦉
</div>
