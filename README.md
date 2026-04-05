# Finance Dashboard Backend

A clean and simple backend for a finance dashboard system demonstrating fundamental API design, data modeling, business logic, and access control. Built to satisfy all core requirements without unnecessary over-complexity.

## Tech Stack
- **Node.js** & **Express.js**: Core framework for robust and simple API routing.
- **SQLite3**: In-process SQL database to provide persistence without complicated external database setups.

## Installation & Setup

1. **Install dependencies:**
   ```bash
   cd finance-backend
   npm install
   ```

2. **Run the server:**
   ```bash
   node app.js
   ```
   The API will be available on `http://localhost:3000`.

## Assumptions & Design Choices
- **Authentication**: Authentication is explicitly mocked via HTTP headers according to the requirements of keeping the setup simple. To authenticate yourself as a specific role for endpoint testing, attach the `X-User-Role` header to your request (e.g. `X-User-Role: admin`).
- **Roles Implemented**:
  - `admin`: Full configuration access. Can view/create users, and perform full CRUD on records.
  - `analyst`: Can merely view records and retrieve dashboard summary aggregations.
  - `viewer`: Can only view records, but not the dashboard summaries nor configure users.
- **Seeding**: Upon running the server for the first time, a local database `finance.db` is built inside the `models` folder and pre-seeded with some example users.

## API Endpoints

### 1. User Management Domain
* **`GET /users`** — Admins & Analysts only 
* **`POST /users`** — Admins only (Body requires `name` and `role`)

### 2. Finance Records Domain
* **`GET /records`** — Admins, Analysts & Viewers *(Accepts `?type=income` and `?category=salary` search parameters via query strings)*
* **`POST /records`** — Admins only *(Body explicitly validates `amount` and `type` parameters)*
* **`PUT /records/:id`** — Admins only
* **`DELETE /records/:id`** — Admins only

### 3. Dashboard Analytics Domain
* **`GET /dashboard/summary`** — Admins & Analysts only *(Calculates logic behind `totalIncome`, `totalExpense` & native `netBalance` from underlying records data)*
