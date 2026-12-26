# URL Shortener
 
A full-stack URL shortener built with Node.js, Express, MongoDB and EJS. Users can sign up, log in, create short links, and track how many times each link is clicked. Admins can view every link created on the platform.
 
## Features
 
- Sign up and log in with JWT authentication stored in an HTTP cookie
- Role-based access control (`NORMAL` and `ADMIN`)
- Generate short URLs with unique IDs (`shortid`)
- Redirect from the short URL to the original URL
- Click tracking with a timestamp for every visit
- Dashboard showing each user's own links and click counts
- Admin page listing all links from all users
- Analytics API for the total clicks of any short URL
 
## Tech Stack
 
| Layer | Technology |
| --- | --- |
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, cookie-parser |
| Views | EJS |
| Dev tools | nodemon |
 
## Project Structure
 
```
SHORT-URL/
├── constrollers/
│   ├── url.js            # create short URL, analytics
│   └── user.js           # signup, login
├── middlewares/
│   └── auth.js           # checkForAuthentication, restrictTo
├── models/
│   ├── url.js
│   └── user.js
├── routes/
│   ├── staticRouter.js   # pages: /, /login, /signup, /admin/urls
│   ├── url.js            # /url
│   └── user.js           # /user
├── service/
│   └── auth.js           # JWT sign and verify
├── view/
│   ├── home.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── admin.ejs
├── connect.js            # MongoDB connection
└── index.js              # app entry point
```
 
## Getting Started
 
### Prerequisites
 
- Node.js 18 or newer
- MongoDB running locally on `mongodb://localhost:27017`
 
### Installation
 
```bash
git clone https://github.com/webdev-anup/URL-SHORTNER.git
cd URL-SHORTNER
npm install
npm start
```
 
The server starts on **http://localhost:8001**.
 
### Environment Variables
 
Set a JWT secret instead of relying on the development default:
 
```
JWT_SECRET=your_long_random_secret
```
 
Never commit your `.env` file. It is already listed in `.gitignore`.
 
## Usage
 
1. Open `http://localhost:8001/signup` and create an account.
2. Log in at `http://localhost:8001/login`.
3. On the home page, enter a URL and click **Generate Short URL**.
4. Open the generated short link to be redirected to the original site.
 
### Making a user an admin
 
Open `mongosh` and run:
 
```js
use short-url
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "ADMIN" } }
)
```
 
Log in again so the new role is added to your token. Then visit `http://localhost:8001/admin/urls`.
 
## Routes
 
### Pages
 
| Method | Route | Access | Description |
| --- | --- | --- | --- |
| GET | `/signup` | Public | Signup form |
| GET | `/login` | Public | Login form |
| GET | `/` | NORMAL, ADMIN | Dashboard with your links |
| GET | `/admin/urls` | ADMIN | All links from all users |
 
### API
 
| Method | Route | Access | Description |
| --- | --- | --- | --- |
| POST | `/user` | Public | Create an account |
| POST | `/user/login` | Public | Log in and set the auth cookie |
| POST | `/url` | NORMAL, ADMIN | Create a short URL (`url` in the body) |
| GET | `/url/analytics/:shortId` | NORMAL, ADMIN | Total clicks and visit history |
| GET | `/:shortId` | Public | Redirect to the original URL |
 
Example analytics response:
 
```json
{
  "totalClick": 3,
  "analytics": [
    { "timestamp": 1766712345678 },
    { "timestamp": 1766712399999 },
    { "timestamp": 1766712444444 }
  ]
}
```
 
## Data Models
 
**User**: `name`, `email` (unique), `password`, `role` (default `NORMAL`)
 
**URL**: `shortId` (unique), `redirectURL`, `visitHistory[{ timestamp }]`, `createdBy` (user id)
 
## Planned Improvements
 
- Hash passwords with bcrypt
- Add a logout route
- Validate URLs and add `https://` automatically
- Deploy with MongoDB Atlas
 
## Author
 
**Anup Patwa**
GitHub: [@webdev-anup](https://github.com/webdev-anup)
 
