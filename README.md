# 🌍 Travel Tracker

A full-stack travel tracking web application that allows users to record visited countries, manage trips, and visualize their travel history on an interactive world map.

## ✨ Features

* 🔐 **User Authentication**

  * User signup and login
  * Password hashing using bcrypt
  * JWT-based authentication
  * Protected API routes

* 🌎 **Visited Countries**

  * Search for countries
  * Add and remove visited countries
  * Prevent duplicate country entries per user
  * View visited-country statistics

* ✈️ **Trip Management**

  * Create, view, update, and delete trips
  * Associate multiple countries with each trip
  * Automatically record trip countries as visited countries
  * Transaction-based trip updates for database consistency

* 🗺️ **Interactive World Map**

  * Visualize visited countries using Leaflet
  * OpenStreetMap-based map
  * Dynamically update the map when visited countries change

* 📊 **Travel Statistics**

  * Total countries visited
  * Number of continents visited
  * Percentage of the world explored

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* EJS
* Leaflet
* OpenStreetMap

### Backend

* Node.js
* Express.js
* REST APIs
* JWT
* bcrypt

### Database

* PostgreSQL
* PostgreSQL connection pooling
* SQL joins
* Transactions
* Foreign keys and relational constraints

## 🏗️ Project Architecture

The application follows a layered backend architecture:

```text
Travel Tracker
│
├── views/
│   ├── index.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── dashboard.ejs
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── countryController.js
│   │   ├── visitedCountryController.js
│   │   └── tripController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── countryRoutes.js
│   │   ├── visitedCountryRoutes.js
│   │   └── tripRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── countryService.js
│   │   ├── visitedCountryService.js
│   │   └── tripService.js
│   │
│   ├── data/
│   │   └── countries.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 🗄️ Database Design

The application uses PostgreSQL with the following main tables:

### `users`

Stores registered users and their hashed passwords.

### `countries`

Stores country information such as country code, country name, and continent.

### `visited_countries`

Maintains the countries visited by each user.

Each user can have a country only once.

### `trips`

Stores detailed trip information such as title, description, start date, and end date.

### `trip_countries`

Implements the many-to-many relationship between trips and countries.

```text
users
  │
  ├─────────────── visited_countries ─────────────── countries
  │
  └─────────────── trips ───────────── trip_countries ───────── countries
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint           | Description            |
| ------ | ------------------ | ---------------------- |
| POST   | `/api/auth/signup` | Register a new user    |
| POST   | `/api/auth/login`  | Login and receive JWT  |
| GET    | `/api/auth/me`     | Get authenticated user |

### Countries

| Method | Endpoint                         | Description      |
| ------ | -------------------------------- | ---------------- |
| GET    | `/api/countries/search?name=...` | Search countries |

### Visited Countries

| Method | Endpoint                            | Description                  |
| ------ | ----------------------------------- | ---------------------------- |
| POST   | `/api/visited-countries`            | Add a visited country        |
| GET    | `/api/visited-countries`            | Get user's visited countries |
| DELETE | `/api/visited-countries/:countryId` | Remove a visited country     |

### Trips

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/api/trips`     | Create a trip       |
| GET    | `/api/trips`     | Get user's trips    |
| GET    | `/api/trips/:id` | Get a specific trip |
| PUT    | `/api/trips/:id` | Update a trip       |
| DELETE | `/api/trips/:id` | Delete a trip       |

Protected endpoints require a valid JWT:

```text
Authorization: Bearer <token>
```

## 🔄 Application Flow

```text
User
 │
 ▼
Signup / Login
 │
 ▼
JWT Authentication
 │
 ▼
Dashboard
 │
 ├── Search Countries
 │
 ├── Add / Remove Visited Countries
 │
 ├── View Travel Statistics
 │
 ├── View Interactive World Map
 │
 └── Create / Update / Delete Trips
          │
          ▼
      PostgreSQL
```

When a trip is created:

```text
Create Trip
    │
    ├── Insert trip
    │
    ├── Insert trip-country relationships
    │
    └── Add countries to visited_countries
```

These operations are performed inside a PostgreSQL transaction so that either all related operations succeed or none are committed.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Travel-Tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the PostgreSQL database

Create a PostgreSQL database named:

```text
travel_tracker
```

Create the required tables:

* `users`
* `countries`
* `visited_countries`
* `trips`
* `trip_countries`

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PG_USER=your_postgres_username
PG_HOST=localhost
PG_DATABASE=travel_tracker
PG_PASSWORD=your_postgres_password
PG_PORT=5432

JWT_SECRET=your_secret_key
```

### 5. Seed countries

Run the country seed script:

```bash
node src/seed-countries.js
```

### 6. Start the application

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## 🔒 Security

* Passwords are never stored directly; bcrypt is used for password hashing.
* JWTs are used to authenticate protected API requests.
* User-specific database queries use the authenticated user's ID.
* Parameterized SQL queries are used to avoid SQL injection.
* Sensitive environment variables are stored in `.env` and excluded from Git using `.gitignore`.

## 📌 Future Improvements

Possible future improvements include:

* More detailed trip analytics
* Trip photos and media
* Improved map interactions
* Country-wise travel history
* Deployment with a managed PostgreSQL database
* Automated testing

