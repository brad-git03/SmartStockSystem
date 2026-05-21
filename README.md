---

# SmartStock System

A modernized digital inventory management system migrated from a legacy Django/React architecture into a highly scalable Node.js/Express + React (Vite) + PostgreSQL 3-Tier Layered Architecture.

## Architecture

* **Frontend:** React + Vite + Tailwind CSS
* **Backend:** Node.js + Express.js
* **Database:** PostgreSQL

## Features

* **Secure Authentication:** JWT-based login with bcrypt password hashing. Role-based access control (Admin/Staff).
* **Inventory Management:** Full CRUD operations for products with barcode support. Real-time stock tracking with `InventoryLogs`.
* **Sales & POS:** Seamless checkout process that automatically deducts stock, records sale history, and maintains audit trails.
* **Reporting & Notifications:** Business analytics overview and automated low-stock alert generation.

## Project Structure

```text
SmartStockSystem/
├── client/                 # React frontend application (Vite)
├── server/                 # Express backend API
├── database/               # SQL schemas (init.sql)
└── docs/                   # System documentation and migration plan

```

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

* [Node.js](https://nodejs.org/) (v18 or higher)
* [PostgreSQL](https://www.postgresql.org/) (v14 or higher)

## Environment Variables

You must create a `.env` file in the `server/` directory for the backend to connect to the database and sign JWTs. Use the following template:

```env
# Server Configuration
PORT=5000
JWT_SECRET=your_super_secret_jwt_key

# Database Configuration
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_NAME=smartstock_db
DB_PORT=5432

```

*(Note: Ensure the PORT matches the one you are running locally, such as 5000).*

## Running the Application

**1. Database Initialization**

* Create a PostgreSQL database named `smartstock_db`.
* Execute the SQL script located in `database/init.sql` to build the tables and insert default data.

**2. Backend Server**

Open a terminal and run the following commands:

```bash
cd server
npm install
npm run dev

```

**3. Frontend Client**

Open a separate, second terminal and run the following commands:

```bash
cd client
npm install
npm run dev

```

## Default Credentials

Upon successful database initialization, you can access the system using the following default Admin account:

* **Username:** `admin`
* **Password:** `admin123` *(Note: Automatically hashed via bcrypt during init)*

## Testing

* **API Validation:** A complete Postman collection (`SmartStock_Postman_Collection.json`) is available to test authentication, inventory CRUD, and POS endpoints.
* **UI Automation:** Frontend User Acceptance Testing (UAT) was recorded and verified using Selenium IDE.

## Authors

* **Bolus, Nicole Andrea G.**
* **Manalese, Bradley S.**
* *University of the Assumption - College of Information Technology and Computer Learning Sciences*
