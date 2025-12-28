
# 🚀 Task Management REST API

A clean and beginner-friendly **RESTful API** built using **Node.js** and **Express.js**.  
This project manages tasks (to-do items) and supports full **CRUD operations** using **in-memory storage**.

---

## ✨ Features

- RESTful API design
- Create, Read, Update, Delete (CRUD) operations
- In-memory data storage (no database)
- Pagination support
- Input validation
- Proper HTTP status codes
- Modular folder structure (server, routes, controllers, data)
- Tested using Postman / curl

---

## 📂 Project Structure

```
task-api/
│
├── server.js              # Server entry point
├── app.js                 # Express app configuration
│
├── routes/
│   └── taskRoutes.js      # API routes
│
├── controllers/
│   └── taskController.js  # Business logic
│
├── data/
│   └── taskStore.js       # In-memory storage
│
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- Node.js (v16 or above)
- npm (Node Package Manager)

Check installation:
```bash
node -v
npm -v
```

---

## 📥 Download Project

### Option 1: Clone using Git
```bash
git clone <repository-url>
cd task-api
```

### Option 2: Download ZIP
- Click **Code → Download ZIP**
- Extract the files
- Open the folder in terminal or VS Code

---

## 📦 Install Dependencies

```bash
npm install
```

**Explanation:**  
This command installs all dependencies listed in `package.json`, including **Express.js**, which is required to run the server.

---

## ▶️ Run the Project

```bash
npm start
```
or
```bash
node server.js
```

Server will start at:
```
http://localhost:3000
```

---

## 🔗 API Endpoints

### Create Task
**POST** `/tasks`
```json
{
  "title": "Learn Node.js",
  "description": "Practice REST API"
}
```

### Get All Tasks
**GET** `/tasks?page=1&limit=5`

### Get Task by ID
**GET** `/tasks/1`

### Update Task
**PUT** `/tasks/1`
```json
{
  "title": "Learn Express",
  "description": "Routing and middleware",
  "completed": true
}
```

### Delete Task
**DELETE** `/tasks/1`

---

## 🧪 Testing

You can test the API using:
- Postman
- curl
- Browser (GET requests)

---

## ⚠️ Notes

- Data is stored in memory
- Data resets when server restarts
- No database is used (as per assignment requirements)

---

## 🗣️ Interview One‑Line Explanation

> “I built a RESTful API using Node.js and Express with proper routing, controllers, validation, pagination, and in-memory data storage.”

---

## 📚 References

- Node.js Docs: https://nodejs.org/en/docs/
- Express.js Docs: https://expressjs.com/
- HTTP Status Codes (MDN): https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

---

**Author:**  
Task Management REST API  
(Assignment / Learning Project)
