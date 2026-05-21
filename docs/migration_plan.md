# SmartStock System Migration Plan

## 1. Existing System Analysis
**Current Stack:** Django (Backend), React CRA + Bootstrap (Frontend), SQLite (Database)
**Current Architecture:** Monolithic Django app with simple functional views (`api/views.py`) directly manipulating models. Frontend is a single-page app managing state via `useState`.
**Existing Features:**
- **Users**: Basic add/delete users, simple login (username-only check, no passwords).
- **Products**: Add, List, Delete products with basic stock tracking and barcode (text field).
- **Sales**: Process a sale by reducing product stock, recording `Sales` and `SalesDetails`.
- **Reports**: Basic count of transactions and sum of revenue.

## 2. Migration Strategy
**Goal:** Migrate to a secure, scalable 3-Tier Node.js/Express + React (Vite) + MySQL stack with Docker.
**Strategy:**
1. **Database Modernization:** Move from SQLite to MySQL. Add missing fields (e.g., `password_hash` for `Users`) and new tables (`Inventory_Logs`, `Notifications`).
2. **Backend Refactor:** Implement Node.js + Express with a strict 3-tier structure (Routes -> Controllers -> Services -> Database). Implement JWT authentication and bcrypt for passwords.
3. **Frontend Refactor:** Migrate to Vite + React + Tailwind CSS. Implement React Router for proper navigation instead of conditional rendering (`activeTab`).
4. **Containerization:** Create Dockerfiles for `server`, `client`, and a `docker-compose.yml` for local orchestration and Render deployment.

## 3. Updated Architecture
**3-Tier Layered Architecture (Backend):**
- **Presentation Layer (Routes & Controllers):** Handles HTTP requests, validates input, returns HTTP responses.
- **Application Layer (Services):** Contains all business logic (e.g., checking stock before processing a sale, triggering low-stock notifications).
- **Data Access Layer (Models/Queries):** Executes raw SQL or ORM queries to MySQL.

## 4. Database Design (MySQL)
**Entities & Relationships:**
- **Users:** `id`, `username`, `password_hash`, `role` (Admin/Staff), `created_at`
- **Products:** `id`, `name`, `barcode`, `price`, `stock`, `created_at`
- **Sales:** `id`, `user_id` (FK), `total_amount`, `created_at`
- **Sales_Details:** `id`, `sale_id` (FK), `product_id` (FK), `quantity`, `price_at_time`
- **Inventory_Logs:** `id`, `product_id` (FK), `action` (ADD, SUBTRACT, SET), `quantity_changed`, `user_id` (FK), `created_at`
- **Notifications:** `id`, `message`, `is_read`, `created_at`

## 5. Folder Structure
```
SmartStockSystem/
├── client/                 # React + Vite + Tailwind
├── server/                 # Node.js + Express
├── database/               # SQL schema and migration scripts
├── docker/                 # Dockerfile configurations
├── docs/                   # Documentation
├── README.md               # Main project README
├── .env.example            # Environment variables
└── docker-compose.yml      # Orchestration
```

## 6. Migration Checklist
- [x] Initialize Root Directory
- [ ] Database Setup (SQL Schema)
- [ ] Backend Initialization (Express + Dependencies)
- [ ] Backend Architecture Setup (Routes, Controllers, Services, Middleware)
- [ ] Authentication System (JWT + bcrypt)
- [ ] Product & Inventory Management APIs
- [ ] Sales Processing APIs
- [ ] Analytics & Notification APIs
- [ ] Frontend Initialization (Vite + React + Tailwind)
- [ ] Frontend Routing Setup
- [ ] Frontend Pages (Login, Dashboard, Products, Sales, Settings)
- [ ] API Integration (Axios)
- [ ] Dockerization (docker-compose, Dockerfile for Client and Server)
