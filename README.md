# Book Haven — MERN Book Recommendation & Reading Tracker

A beginner-friendly MERN starter project with:
- Register / login using bcryptjs + JWT
- MongoDB user accounts
- Explore and search books through the Open Library API (called through your backend)
- Personal library with Want to Read, Currently Reading, and Read statuses
- Current-page tracking and completion percentage
- Public book reviews with star ratings
- User-specific library data

## Requirements
- Node.js LTS (18+ recommended)
- MongoDB Community Server running locally OR a MongoDB Atlas connection string
- VS Code

## 1. Extract and open
1. Extract `book-haven.zip`.
2. Open the extracted `book-haven` folder in VS Code.
3. Open Terminal → New Terminal.

## 2. Configure the backend
In the VS Code terminal:
```powershell
cd backend
npm install
```
Copy `.env.example` to a new file named `.env`. Edit it:
```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/bookhaven
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
If you use MongoDB Atlas, replace `MONGO_URL` with your Atlas connection string.
Keep `.env` private. Do not upload it to GitHub.

Start the backend:
```powershell
npm run dev
```
You should see `MongoDB connected` and `Book Haven API running on port 5000`.

## 3. Configure the frontend
Open a second VS Code terminal:
```powershell
cd frontend
npm install
npm run dev
```
Open the local URL Vite prints, usually:
`http://localhost:5173`

## 4. Test the app
1. Create an account from the Register page.
2. Sign in.
3. Search for a book in Explore.
4. Click **Add to Library** and choose a status.
5. Open **My Books** to update the current page.
6. The progress bar and percentage update automatically.
7. Open a book and submit a review.

## Project structure
```text
book-haven/
  backend/
    config/db.js
    middleware/auth.js
    models/User.js
    models/LibraryEntry.js
    models/Review.js
    routes/authRoutes.js
    routes/bookRoutes.js
    routes/libraryRoutes.js
    routes/reviewRoutes.js
    server.js
    .env.example
  frontend/
    src/
      components/Navbar.jsx
      context/AuthContext.jsx
      pages/Explore.jsx
      pages/Login.jsx
      pages/Register.jsx
      pages/MyBooks.jsx
      pages/Reviews.jsx
      pages/BookDetails.jsx
      api.js
      App.jsx
      main.jsx
      styles.css
```

## Important notes
- Book metadata and cover images come from Open Library. Availability and cover quality depend on that external service.
- Reading status options are **Want to Read**, **Currently Reading**, and **Read**. "Yet to read" is represented by "Want to Read".
- When you mark a book as Read, its current page is set to its total pages.
- Page counts are not consistently available from Open Library. If a book has no page count, enter it when adding the book.
- This starter uses REST APIs; Socket.IO/WebSockets are not required for this type of application.
- This is a learning starter. Before deploying publicly, add rate limiting, stronger validation, password reset, email verification, and production security settings.
