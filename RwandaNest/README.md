# 🏡 RwandaNest

> Modern accommodation booking platform for Rwanda — inspired by Airbnb, Booking.com & Agoda, built with a unique Rwandan identity.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env .env.local
# Edit .env with your DB credentials

# 3. Set up database
mysql -u root -p < database/schema.sql
mysql -u root -p rwandanest < database/seed.sql

# 4. Start the server
npm run dev

# 5. Open in browser
open http://localhost:3000
```

---

## 📁 Project Structure

```
rwandanest/
├── client/                    # Frontend
│   ├── index.html             # Entry point (redirects to home)
│   ├── pages/
│   │   ├── home.html          # Landing page with hero search
│   │   ├── search.html        # Property search & filter results
│   │   ├── room.html          # Property detail page
│   │   ├── booking.html       # Booking flow (dates → payment)
│   │   ├── login.html         # Sign in page
│   │   ├── register.html      # Registration (guest / host)
│   │   ├── user-dashboard.html   # Guest dashboard & bookings
│   │   ├── host-dashboard.html   # Company/Host dashboard
│   │   ├── admin-dashboard.html  # Admin control panel
│   │   ├── wishlist.html         # Saved properties
│   │   ├── messages.html         # In-app messaging
│   │   ├── notifications.html    # Notification center
│   │   └── promotions.html       # Special offers & deals
│   ├── css/
│   │   ├── style.css          # Global design system
│   │   └── dashboard.css      # Dashboard-specific styles
│   └── js/
│       ├── main.js            # Auth, API helpers, components
│       ├── search.js          # Search & filter logic
│       └── booking.js         # Booking & payment flow
│
├── server/                    # Node.js / Express Backend
│   ├── server.js              # Express app entry point
│   ├── db.js                  # MySQL connection pool
│   ├── routes/
│   │   ├── authRoutes.js      # POST /api/auth/login|register
│   │   ├── usersRoutes.js     # GET/PATCH /api/users
│   │   ├── hostsRoutes.js     # GET /api/hosts/dashboard
│   │   ├── guesthousesRoutes.js  # GET/POST /api/properties
│   │   ├── bookingsRoutes.js  # POST/GET /api/bookings
│   │   ├── wishlistRoutes.js  # GET/POST/DELETE /api/wishlist
│   │   ├── messagesRoutes.js  # GET/POST /api/messages
│   │   ├── notificationsRoutes.js
│   │   ├── paymentsRoutes.js
│   │   └── promotionsRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   └── guesthouseController.js
│   └── middleware/
│       └── authMiddleware.js  # JWT auth + role guard
│
└── database/
    ├── schema.sql             # Full MySQL schema (15 tables)
    └── seed.sql               # Sample data for development
```

---

## 🧑‍💻 User Roles

| Role    | Access |
|---------|--------|
| `user`  | Search, book, review, wishlist, messages |
| `company` | Host dashboard, upload/manage properties, analytics |
| `admin` | Full platform control — users, companies, bookings, analytics |

---

## 🌍 Multi-Language Support

Supports **English**, **French**, **Kinyarwanda**, and **Swahili**.  
Language switcher is in the top-right of every page.

---

## 🗄️ Database Tables

| Table | Description |
|-------|-------------|
| `users` | All platform users (guest, host, admin) |
| `companies` | Host/company profiles |
| `properties` | Property listings |
| `property_images` | Multiple images per property |
| `bookings` | Booking records |
| `reviews` | Guest reviews & ratings |
| `favorites` | Wishlist / saved properties |
| `messages` | In-app messaging |
| `notifications` | System & booking notifications |
| `promotions` | Discount offers |
| `payments` | Payment records with commission |
| `availability` | Property date availability |
| `ideas` | Host idea submissions |

---

## 💡 Key Features (60+)

- 🔍 Smart search with location, dates, guests, price filters
- 🗺️ Map view with property locations
- 🏡 Property types: Guest Houses, Hotels, Apartments, Villas
- 📅 Booking calendar & availability tracking
- 💳 Multi-payment: MTN MoMo, Card, Cash
- ⭐ Reviews & ratings system
- ❤️ Wishlist / favorites
- 📬 Real-time notifications
- 💬 In-app messaging (guest ↔ host)
- 🎁 Promotions & discount system
- 📊 Host analytics dashboard
- 🛡️ Admin moderation & company verification
- 🌍 4-language support (EN, FR, RW, SW)
- 📱 Fully mobile responsive

---

## 💰 Monetization

- **10% commission** per booking (configurable via `COMMISSION_RATE` in `.env`)
- **Premium listings** (featured properties)
- **Company subscriptions** (basic / premium / featured)
- **Advertising spaces**

---

## 🔐 Security

- JWT authentication (7-day tokens)
- bcrypt password hashing
- Role-based access control (RBAC)
- Input validation with express-validator
- CORS protection

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Auth | JWT + bcrypt |
| File Upload | Multer |

---

## 📞 Support

Built for Rwanda 🇷🇼 — by RwandaNest Team  
Contact: support@rwandanest.rw

