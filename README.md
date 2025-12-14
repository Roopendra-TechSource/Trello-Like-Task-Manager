# Trello Dummy – Task Manager App

A **Trello-style Task Management Web Application** built as part of an assignment. This app allows users to create, manage, and organize tasks across multiple boards with drag-and-drop functionality, filters, sorting, and persistent storage.

---

## 🚀 Live Demo & Repository

* **GitHub Repository**: *([add your repo link here](https://github.com/Roopendra-TechSource/Trello-Like-_Task-Manager.git))*


## 🛠️ Tech Stack

* **React** (Create React App)
* **JavaScript (ES6+)**
* **Tailwind CSS** – UI styling
* **react-beautiful-dnd** – Drag & Drop
* **dayjs** – Date formatting
* **LocalStorage** – Data persistence

---

## ✨ Features

### ✅ Core Functionality

* 3-column board layout:

  * **To-Do**
  * **In-Progress**
  * **Completed**
* Add, edit, and delete tasks using a modal
* Drag & drop tasks between boards
* Click task cards to edit details

### 📋 Task Fields

Each task includes:

* Title
* Description
* Priority (Low / Medium / High)
* Due Date
* Status
* Created Timestamp

### 🔍 Filters & Sorting

* Filter by **Priority**
* Filter by **Status**
* Sort by:

  * Newest first
  * Oldest first
  * Closest due date

### 🟡 Duplicate Handling

* If multiple tasks share the same title in the same board, a **Duplicate** badge is displayed.

### 💾 Data Handling

* Initial tasks loaded from a static `tasks.json`
* All updates are persisted using **localStorage**

### 📱 Responsive Design

* Fully responsive UI for mobile, tablet, and desktop screens


## ⚙️ Setup & Installation

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd trello_dummy
```

### 2️⃣ Install dependencies

npm install

### 3️⃣ Run the development server

npm start

The app will run at: `http://localhost:3000`

## 🌐 Deployment

You can deploy this project using any of the following:

### ▶ Netlify

* Drag & drop the `build/` folder **or** connect GitHub repo easy to deploy.

### ▶ Vercel

### ▶ GitHub Pages

* Use `gh-pages` or GitHub Actions



## 🧠 Key Learnings

* Managing complex state in React
* Handling drag & drop interactions
* Persisting data using localStorage
* Building responsive layouts with Tailwind CSS
* Implementing filters, sorting, and duplicate detection

## 👤 Author

**ROOPENDRA**
Frontend Developer


## 📄 License

This project is created for assignment and learning purposes.
