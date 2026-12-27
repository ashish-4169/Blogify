# 📝 Blogify – Full-Stack Blogging Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://blogify-xh8u.onrender.com/)

Blogify is a full-stack blogging application where users can create, publish, and explore blogs. It provides user authentication, blog management, image uploads, and a commenting system.

## 🌐 Live Demo

**Try Blogify:** https://blogify-xh8u.onrender.com/

## 🚀 Features

- **User Authentication** – Secure signup and signin functionality using JWT.
- **Password Security** – Password hashing using Crypto and randomly generated salts.
- **Blog Management** – Create and publish blog posts.
- **Image Uploads** – Upload cover images for blog posts using Multer.
- **Comment System** – Add and view comments on individual blog posts.
- **Dynamic UI** – Server-side rendering using EJS.
- **Database Integration** – Store users, blogs, and comments using MongoDB.
- **Cookie-Based Authentication** – Maintain authenticated sessions using JWT stored in cookies.
- **Dynamic Navigation** – Navbar adapts based on the user's authentication status.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Backend | Node.js, Express.js |
| Frontend | EJS, HTML, CSS, Bootstrap |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), Cookie Parser |
| Password Security | Crypto |
| File Uploads | Multer |
| Development Tools | Nodemon, Git, GitHub |

## 📂 Project Structure

```text
Blogify/
│
├── middlewares/
│   └── authentication.js
│
├── models/
│   ├── user.js
│   ├── blog.js
│   └── comment.js
│
├── public/
│   ├── uploads/
│   └── ...
│
├── routes/
│   ├── user.js
│   └── blog.js
│
├── services/
│   └── auth.js
│
├── views/
│   ├── partials/
│   ├── home.ejs
│   └── ...
│
├── connection.js
├── index.js
├── package.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run Blogify locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ashish-4169/Blogify.git
```

### 2. Navigate to the Project Directory

```bash
cd Blogify
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=8000
```

Replace the placeholder values with your actual MongoDB connection string and JWT secret.

**Important:** Never commit your `.env` file or expose your secret credentials publicly.

### 5. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

Open your browser:

```text
http://localhost:8000
```

## 🌍 Deployment

Blogify is deployed using **Render**.

Deployment configuration:

- **Platform:** Render
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** `MONGO_URL`, `JWT_SECRET`

Live Application: https://blogify-xh8u.onrender.com/

## 🔮 Future Improvements

- User profile management
- Blog editing and deletion
- Search and category-based filtering
- Pagination
- Rich text editor
- Cloud-based image storage

## 👨‍💻 Author

**Ashish Kumar**

B.Tech – Electrical Engineering  
National Institute of Technology, Agartala

- GitHub: [@ashish-4169](https://github.com/ashish-4169)
- Project: [Blogify](https://github.com/ashish-4169/Blogify)
- Live Demo: [Blogify](https://blogify-xh8u.onrender.com/)

---

⭐ If you find this project interesting, consider giving it a star!