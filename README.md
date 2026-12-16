# 🔗 URL Shortener

A simple and user-friendly URL Shortener application built using **Node.js, Express.js, MongoDB, and EJS**.

This project allows users to convert long URLs into short, shareable links. It also includes user authentication, JWT-based authorization, cookie management, and URL click analytics.

## 🚀 Features

- **URL Shortening:** Convert long URLs into unique short links.
- **User Authentication:** User signup and login functionality.
- **JWT Authentication:** Secure token-based authentication.
- **Cookie Management:** Store authentication tokens using browser cookies.
- **MongoDB Integration:** Store user details and shortened URLs.
- **Click Analytics:** Track the number of visits for each shortened URL.
- **User-specific URLs:** Users can view their own generated URLs.
- **URL Redirection:** Redirect users to the original website using short links.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| JWT | User authentication |
| Cookie-parser | Cookie handling |
| ShortID | Unique short ID generation |

## 📁 Project Structure

```text
SHORT-URL/
│
├── constrollers/
│   ├── url.js
│   └── user.js
│
├── middlewares/
│   └── auth.js
│
├── models/
│   ├── url.js
│   └── user.js
│
├── routes/
│   ├── staticRouter.js
│   ├── url.js
│   └── user.js
│
├── service/
│   └── auth.js
│
├── view/
│   ├── home.ejs
│   ├── login.ejs
│   └── signup.ejs
│
├── connect.js
├── index.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd SHORT-URL
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure your MongoDB server is running locally.

The project currently uses:

```text
mongodb://localhost:27017/short-url
```

### 5. Start the Application

```bash
npm start
```

The server will start at:

```text
http://localhost:8001
```

## 🔄 How It Works

1. A user creates an account and logs in.
2. The application generates a JWT token and stores it in a browser cookie.
3. The authenticated user enters a long URL.
4. The backend generates a unique short ID.
5. The original URL and short ID are stored in MongoDB.
6. When someone visits the short link, the application records the visit and redirects them to the original URL.
7. Users can check click analytics for their shortened URLs.

## 📌 API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user` | User signup |
| POST | `/user/login` | User login |
| GET | `/` | Home dashboard |
| POST | `/url` | Generate a short URL |
| GET | `/url/analytics/:shortId` | Get URL analytics |
| GET | `/:shortId` | Redirect to original URL |

## 📊 Future Improvements

- Password hashing using bcrypt.
- Environment variable configuration.
- Improved UI and responsive design.
- Custom short URL support.
- URL expiration functionality.
- Enhanced analytics dashboard.

## 👨‍💻 Author

**Anup Patwa**

- GitHub: [webdev-anup](https://github.com/webdev-anup)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using Node.js and MongoDB.**
