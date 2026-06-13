# 💰 Expense Tracker - Full Stack Web Application

A complete **Full Stack Expense Tracker Application** built using **Spring Boot, React.js, and MySQL**. The application allows users to manage expenses, incomes, categories, and analyze their financial data through dashboards, reports, and visual charts.

---

## 🚀 Features

### 📂 Category Management
- Create new expense categories
- Update existing categories
- Delete categories
- View all available categories
- Category-wise color customization

---

### 💸 Expense Management
- Add new expenses
- Update expense details
- Delete expenses
- View complete expense history
- Associate expenses with categories

---

### 💵 Income Management
- Add income records
- Update income details
- Delete income records
- View all income transactions

---

### 📊 Dashboard & Analytics

#### Financial Summary
- Total Income Calculation
- Total Expense Calculation
- Current Balance Calculation

#### Category Analysis
- Category-wise spending breakdown
- Spending distribution charts

#### Monthly Trends
- Monthly income trends
- Monthly expense trends
- Comparative financial analysis

---

### 📈 Reports
- Income vs Expense comparison
- Category-wise spending reports
- Monthly expense trajectory
- Savings analysis
- Export financial report as PDF

---

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- React.js
- JavaScript (ES6+)
- Vite
- Fetch API
- Recharts (for visual charts)
- CSS3

---

## 🏗️ Backend Architecture

```
Controller
    ↓
Service Layer
    ↓
Repository Layer
    ↓
MySQL Database
```

---

## 📦 Project Architecture

```
Expense Tracker
|
├── Backend (Spring Boot)
│   ├── Controllers
│   ├── Services
│   ├── Repositories
│   ├── DTOs
│   ├── Models / Entities
│   ├── Exception Handling
│   └── JPQL Queries
|
└── Frontend (React)
    ├── Pages
    ├── Components
    ├── API Services
    ├── Charts
    └── UI Components
```

---

## 🔥 Advanced Concepts Implemented

### Backend Concepts
- REST API Development
- Layered Architecture
- Dependency Injection
- DTO Pattern (Request & Response DTOs)
- Global Exception Handling
- Entity Relationships
- Custom JPQL Queries
- Aggregate Functions (`SUM`)
- `GROUP BY` Queries
- Constructor Projection
- Data Transformation using Service Layer
- Stream API & Collection Framework
- File Response Handling (PDF Export)

### Frontend Concepts
- Component Based Architecture
- State Management using React Hooks
- API Integration using Fetch
- Asynchronous Programming
- Loading Skeletons
- Dynamic Charts
- Data Transformation for UI

---

## 📡 API Endpoints

### Categories

```
GET    /api/categories
GET    /api/categories/{id}
POST   /api/categories
PUT    /api/categories/{id}
DELETE /api/categories/{id}
```

---

### Expenses

```
GET    /api/expenses
GET    /api/expenses/{id}
POST   /api/expenses
PUT    /api/expenses/{id}
DELETE /api/expenses/{id}
```

---

### Income

```
GET    /api/income
GET    /api/income/{id}
POST   /api/income
PUT    /api/income/{id}
DELETE /api/income/{id}
```

---

### Dashboard

```
GET /api/dashboard/summary
GET /api/dashboard/category-breakdown
GET /api/dashboard/monthly-trends
```

---

### Reports

```
GET /api/reports/pdf
```

---

## 📊 Database Design

### Category
```
id
name
color
```

### Expense
```
id
title
amount
date
notes
category_id
```

### Income
```
id
title
amount
date
notes
```

---

## 🖥️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/expense-tracker.git
```

---

### Backend Setup

```bash
cd Expense_Tracker_Backend
```

Configure `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker
spring.datasource.username=your_username
spring.datasource.password=your_password
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

### Frontend Setup

```bash
cd expense-tracker-frontend
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 📷 Screenshots

Add your project screenshots here.

Example:

```
/screenshots/dashboard.png
/screenshots/expenses.png
/screenshots/reports.png
```

---

## 🎯 Future Improvements

- User Authentication using Spring Security & JWT
- Role Based Authorization
- Email Reports
- Excel Export
- Cloud Deployment
- React Router for URL based navigation
- Docker Containerization
- Automated Testing

---

## 👨‍💻 Author

**Kalpesh Khairnar**

Full Stack Java Developer

---

## ⭐ If you found this project useful, consider giving it a star!