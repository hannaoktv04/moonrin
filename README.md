# 🌕 Moonrin

**Moonrin** is a modern, responsive web application for reading comics and manhwa online. Built with the **PERN Stack** (PostgreSQL, Express, React, Node.js), this project focuses on providing a smooth user experience with features like Dark Mode, real-time search, and genre filtering.

## 🚀 Features

* **📖 Read Manhwa:** Seamless reading experience with chapter navigation.
* **🌙 Dark/Light Mode:** Toggle between themes for comfortable reading anytime.
* **🔍 Search System:** Find comics by title or uploader username.
* **🏷️ Genre Filter:** Multi-select genre filtering system.
* **🔐 Authentication:** Secure Login & Register system using JWT & Bcrypt.
* **📱 Responsive Design:** Fully optimized for Desktop, Tablet, and Mobile using Tailwind CSS.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Lucide React (Icons)
* SweetAlert2 (Notifications)
* React Router DOM

**Backend:**
* Node.js & Express.js
* Prisma ORM
* PostgreSQL
* JSON Web Token (JWT) & Bcrypt

## 📂 Project Structure

```bash
moonrin-web/
├── frontend/     # React.js Application
├── backend/      # Express.js API & Database Logic
└── README.md     # Project Documentation
```

## 💿 Installation
1. Clone the repository
   ```
   git clone https://github.com/hannaoktv04/moonrin.git
   ```
2. Setup Backend
   ```
   cd backend
   npm install
   npx prisma migrate dev
   npm start
   ```
3. Setup Frontend
   ```
   cd frontend
   npm install
   npm run dev
   ```
##
Made with ☕ by hann
