# To-Do Manager

## Description  
This project is a simple To-Do Manager built with Vue 3 and TypeScript. It allows users to create, edit, delete, and track tasks with three statuses: To Do, In Progress, and Done.

All tasks are stored locally in the browser using localStorage, ensuring persistence across page reloads. The application is modular, reactive, and easy to maintain.

**This project was completed during a frontend development module at ETNA, as part of the Code2Work curriculum, to practice Vue.js and TypeScript fundamentals.**

---

## Technologies Used  
- Vue 3 – for reactive components  
- TypeScript – for typing and safer code  
- Vite – development server and build tool  
- ESLint & Prettier – for code formatting and quality  
- LocalStorage API – to save tasks locally  
- Scoped CSS – for component styles  

---

## Project Setup  

### 1. Install dependencies  
```bash
npm install
```

### 2. Run the project  
```bash
npm run dev
```

Open your browser at http://localhost:5173 (or the port shown in the terminal).

---

## Usage Instructions  
- **Add a task**: Write a title and submit. (Title cannot be empty.)  
- **Edit a task**: Double-click the title, modify it, then press Enter or click outside to confirm.  
- **Delete a task**: Click the Delete button.  
- **Change status**: Click the Change Status button to cycle through:  
  To Do → In Progress → Done → To Do  
- **Filter tasks**: Use the dropdown to display tasks by status or show all.

---

## Folder Structure  
```
to-do-manager/
│
├─ src/
│  ├─ components/      
│  │  ├─ Header.vue
│  │  ├─ Footer.vue
│  │  ├─ TaskForm.vue
│  │  ├─ TaskList.vue
│  │  └─ TaskItem.vue
│  ├─ types/           
│  │  └─ Task.ts
│  ├─ style.css
│  ├─ main.ts
│  └─ App.vue
│
├─ package.json
├─ package-lock.json
├─ tsconfig.json
└─ README.md
```

---

## Author  
Honnygloire MBOMBOTO TO HOUNDA

