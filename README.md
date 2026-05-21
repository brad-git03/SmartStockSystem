# SmartStock System

A modernized digital inventory management system migrated from a legacy Django/React architecture into a highly scalable Node.js/Express + React (Vite) + MySQL 3-Tier Layered Architecture.

## Architecture
- **Frontend**: React + Vite + Tailwind CSS + React Router
- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **Orchestration**: Docker + Docker Compose

## Features
- **Secure Authentication**: JWT-based login with bcrypt password hashing. Role-based access control (Admin/Staff).
- **Inventory Management**: Full CRUD operations for products with barcode support. Real-time stock tracking with `InventoryLogs`.
- **Sales & POS**: Seamless checkout process that automatically deducts stock, records sale history, and maintains audit trails.
- **Reporting & Notifications**: Business analytics overview. Low-stock alert generation.

## Project Structure
```
SmartStockSystem/
├── client/                 # React frontend application
├── server/                 # Express backend API
├── database/               # SQL schemas and DB initialization
├── docker/                 # Dockerfiles for containerization
├── docs/                   # System documentation and migration plan
└── docker-compose.yml      # Orchestration config
```

## Running the Application

### Using Docker (Recommended for Production/Render Deployment)
Ensure you have Docker and Docker Compose installed.
1. Run `docker-compose up --build -d`
2. The frontend will be available at `http://localhost:80`
3. The backend API will be available at `http://localhost:5000`
4. The PostgreSQL database will be available at `localhost:5432`

### Manual Setup (Development)
**1. Database**
- Create a PostgreSQL database named `smartstock_db`
- Execute the SQL script located in `database/init.sql`

**2. Backend**
```bash
cd server
npm install
npm run dev
```

**3. Frontend**
```bash
cd client
npm install
npm run dev
```

## Default Credentials
**Username**: `admin`
**Password**: `admin123`
