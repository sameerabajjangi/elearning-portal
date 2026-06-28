# 📚 E-Learn Portal — Capstone Project

A full-stack E-Learning Portal built with **Node.js + Express + MySQL + EJS**.

---

## 🚀 Features

- ✅ Email OTP Verification on Register
- ✅ Role-based Access (Student / Instructor / Admin)
- ✅ Course Creation with Thumbnail Upload
- ✅ AJAX Real-time Search & Filtering
- ✅ Course Enrollment & Progress Tracking
- ✅ Student Reviews & Ratings
- ✅ Analytics Dashboard (Chart.js)
- ✅ Full Admin Panel (Users + Courses)
- ✅ Responsive Design

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Frontend | EJS Templates, CSS3 |
| Database | MySQL |
| Auth | bcryptjs, express-session |
| Email OTP | Nodemailer |
| Charts | Chart.js |
| File Upload | Multer |

---

## ⚙️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` with your database credentials and email settings.

### 3. Setup Database
```bash
mysql -u root -p < config/schema.sql
```

### 4. Run the App
```bash
npm start
# or for development:
npm run dev
```

Visit: **http://localhost:3000**

---

## 🔐 Default Admin Login
- **Email:** admin@elearning.com
- **Password:** Admin@123

---

## 📁 Project Structure

```
elearning-portal/
├── config/
│   ├── database.js       # DB connection
│   └── schema.sql        # Database schema + seed data
├── middleware/
│   └── auth.js           # Auth middleware
├── routes/
│   ├── auth.js           # Login, Register, OTP
│   ├── courses.js        # Course CRUD
│   ├── dashboard.js      # Student/Instructor dashboard
│   └── admin.js          # Admin panel
├── views/
│   ├── partials/         # Navbar, Footer
│   ├── auth/             # Login, Register, OTP
│   ├── courses/          # Course pages
│   ├── admin/            # Admin pages
│   ├── dashboard.ejs
│   ├── home.ejs
│   └── error.ejs
├── public/
│   ├── css/style.css
│   └── images/           # Uploaded thumbnails
├── server.js
├── package.json
└── .env.example
```

---

## 🌐 Deployment (InfinityFree / 000webhost)

1. Export your local MySQL DB
2. Upload project files via FTP
3. Set environment variables in hosting panel
4. Point domain to your server

---

## 📋 ER Diagram (Simplified)

```
users ──< enrollments >── courses
users ──< reviews >────── courses
courses ──< lessons
courses >── categories
```

---

## 👨‍💻 Built for ApexPlanet Capstone — Task 5 (Days 49–60)
