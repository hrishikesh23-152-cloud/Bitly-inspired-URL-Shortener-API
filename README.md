# 🔗 Bitly Prototype Backend

A **Bitly-inspired URL Shortener Backend** built with **Node.js**, **Express.js**, **PostgreSQL**, **Drizzle ORM**, and **JWT Authentication**. This project provides secure REST APIs for creating, managing, and redirecting shortened URLs using a clean, service-oriented architecture.

---

## 🚀 Features

* 🔐 JWT Authentication
* 👤 User Registration & Login
* ✂️ Generate Short URLs
* 🎯 Custom Short Codes
* 🔄 Redirect Short URL to Original URL
* 🗑️ Delete User-Owned URLs
* ✅ Request Validation using Zod
* 🐘 PostgreSQL Database
* 🛠️ Drizzle ORM
* 🐳 Docker Compose Support
* 🧩 Middleware-based Authentication
* 📂 Service Layer Architecture

---

## 🛠 Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Drizzle ORM
* JWT
* Zod
* Docker Compose

---

## 📁 Project Structure

```text
.
├── db/
├── middleware/
├── model/
├── routes/
├── services/
├── validation/
├── drizzle/
├── docker-compose.yml
├── drizzle.config.js
├── index.js
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Clone the repository

```bash
git clone https://github.com/<your-username>/bitly-prototype-backend.git
cd bitly-prototype-backend
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file.

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
PORT=3000
```

### Start PostgreSQL using Docker

```bash
docker compose up -d
```

### Run database migrations

```bash
npx drizzle-kit push
```

### Start the server

```bash
npm start
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint         |
| ------ | ---------------- |
| POST   | `/auth/register` |
| POST   | `/auth/login`    |

### URL Management

| Method | Endpoint       | Description              |
| ------ | -------------- | ------------------------ |
| POST   | `/url/shorten` | Create Short URL         |
| GET    | `/url/codes`   | Get User URLs            |
| GET    | `/url/:code`   | Redirect to Original URL |
| DELETE | `/url/:id`     | Delete URL               |

---

## 🏗 Architecture

```text
Client
   │
   ▼
Routes
   │
   ▼
Validation (Zod)
   │
   ▼
Authentication Middleware
   │
   ▼
Services
   │
   ▼
Drizzle ORM
   │
   ▼
PostgreSQL
```

---

## 📚 What I Learned

* Designing RESTful APIs
* JWT-based Authentication
* Middleware Design
* PostgreSQL Integration
* Drizzle ORM
* Docker Compose
* Request Validation using Zod
* Layered Backend Architecture

---

## 🔮 Future Improvements

* URL Analytics
* Click Counter
* URL Expiration
* Redis Caching
* Rate Limiting
* Swagger/OpenAPI Documentation
* Unit & Integration Tests
* Global Error Handling Middleware

---

## 📄 License

This project is for educational purposes and is inspired by Bitly. It is not affiliated with or endorsed by Bitly.
