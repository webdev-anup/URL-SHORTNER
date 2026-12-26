# 🔗 ShortURL - URL Shortener

A full-stack URL Shortener application built using **React.js, Node.js, Express.js, and MongoDB**.

ShortURL allows users to convert long URLs into short, shareable links, manage their shortened URLs, and track link visits through an analytics system.

The application also includes JWT-based authentication, cookie management, role-based authorization, and a dedicated Admin Dashboard.

## ✨ Features

### 🔗 URL Management

- Generate unique short URLs from long URLs.
- Automatically handle URLs with or without HTTP/HTTPS.
- Redirect users to the original website using short links.
- Copy generated short URLs with one click.
- View all previously generated URLs.

### 🔐 Authentication & Authorization

- User registration and login.
- JWT-based authentication.
- HTTP-only cookie-based token management.
- Password hashing using bcryptjs.
- Protected routes for authenticated users.
- Role-based access control (NORMAL and ADMIN).
- Logout functionality.

### 📊 URL Analytics

- Track the number of clicks on shortened URLs.
- Store visit timestamps in MongoDB.
- View click counts for individual links.
- Retrieve URL analytics through API endpoints.

### 👤 User Dashboard

- Generate and manage personal short URLs.
- View previously created links.
- Copy and open shortened URLs.
- See the number of visits for each link.

### 🛡️ Admin Dashboard

- Dedicated Admin Dashboard.
- View all users' shortened URLs.
- View original URLs and shortened links.
- Monitor total clicks.
- View information about the users who created links.

## 🛠️ Tech Stack

| Technology    | Purpose                             |
| ------------- | ----------------------------------- |
| React.js      | Frontend UI                         |
| React Router  | Client-side routing                 |
| Tailwind CSS  | Styling                             |
| Node.js       | Backend runtime                     |
| Express.js    | REST API                            |
| MongoDB       | Database                            |
| Mongoose      | MongoDB object modeling             |
| JWT           | Authentication                      |
| bcryptjs      | Password hashing                    |
| Cookie-parser | Cookie management                   |
| ShortID       | Unique short ID generation          |
| Vite          | Frontend development and build tool |

## 📁 Project Structure

```text
SHORT-URL/
│
├── backend/
│   ├── constrollers/
│   │   ├── url.js
│   │   └── user.js
│   │
│   ├── middlewares/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── url.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── api.js
│   │   ├── url.js
│   │   └── user.js
│   │
│   ├── service/
│   │   └── auth.js
│   │
│   ├── view/
│   ├── connect.js
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Admin.jsx
│   │   │
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd SHORT-URL
```

### 3. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8001
MONGO_URL=mongodb://localhost:27017/short-url
JWT_SECRET=your_long_random_secret
```

Make sure MongoDB Server is running on your system.

Start the backend server:

```bash
npm start
```

Backend will run at:

```text
http://localhost:8001
```

### 4. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:8001
```

Start the frontend development server:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

## 🔌 API Endpoints

### User Authentication

| Method | Endpoint       | Description            |
| ------ | -------------- | ---------------------- |
| POST   | `/user`        | Register a new user    |
| POST   | `/user/login`  | Login user             |
| POST   | `/user/logout` | Logout user            |
| GET    | `/api/me`      | Get authenticated user |

### URL Management

| Method | Endpoint                  | Description               |
| ------ | ------------------------- | ------------------------- |
| POST   | `/url`                    | Generate a short URL      |
| GET    | `/api/urls`               | Get logged-in user's URLs |
| GET    | `/url/analytics/:shortId` | Get URL click analytics   |
| GET    | `/:shortId`               | Redirect to original URL  |

### Admin

| Method | Endpoint          | Description              |
| ------ | ----------------- | ------------------------ |
| GET    | `/api/admin/urls` | Retrieve all users' URLs |

**Note:** URL management endpoints require authentication. Admin endpoints require the ADMIN role.

## 🔄 How It Works

1. A user registers with their name, email, and password.
2. The password is hashed using bcryptjs before storing it in MongoDB.
3. After successful login, the backend generates a JWT token.
4. The JWT token is stored in an HTTP-only browser cookie.
5. Authenticated users can access their dashboard.
6. Users enter a long URL to generate a unique short ID.
7. The original URL, short ID, and user information are stored in MongoDB.
8. When someone visits the shortened URL, the application records the visit timestamp and redirects them to the original website.
9. Users can view their URL statistics, while Admin users can access the global URL dashboard.

## 🗄️ Database Models

### User Model

Stores user information:

- Name
- Email
- Hashed password
- User role (NORMAL / ADMIN)
- Created and updated timestamps

### URL Model

Stores shortened URL information:

- Short ID
- Original redirect URL
- Visit history
- User reference (createdBy)
- Created and updated timestamps

## 🔒 Security

- Password hashing with bcryptjs.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Protected API routes.
- Role-based authorization.
- User-specific URL access.

**Important:** Keep environment variables and API secrets private. Never commit `.env` files to GitHub.

## 🚀 Future Improvements

- AI-powered URL analytics assistant.
- AI-based URL categorization.
- Link safety and suspicious URL detection.
- Advanced analytics dashboard.
- QR code generation.
- Custom short URL support.
- URL expiration functionality.

## 👨‍💻 Author

**Anup Patwa**

BSc Information Technology Student | Aspiring Full Stack Developer

- GitHub: [@webdev-anup](https://github.com/webdev-anup)
- LinkedIn: [Add your LinkedIn profile](https://www.linkedin.com/in/anup-patwa-8b91b8372/)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using React.js, Node.js, Express.js, and MongoDB.**
