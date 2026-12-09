
import React, { useState, useEffect } from "react";
import "./App.css";
import Auth from "./pages/Auth";
import api from "./api";

function App() {
  // Authentication states
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Book Haven states
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("All Books");

  // Verify whether the user is already logged in
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("bookhaven_token");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        console.error("Authentication error:", error);
        localStorage.removeItem("bookhaven_token");
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    verifyUser();
  }, []);

  // Load saved books
  useEffect(() => {
    const savedBooks = localStorage.getItem("bookHavenBooks");

    if (savedBooks) {
      try {
        setBooks(JSON.parse(savedBooks));
      } catch {
        setBooks([]);
      }
    }
  }, []);

  // Save books whenever they change
  useEffect(() => {
    localStorage.setItem("bookHavenBooks", JSON.stringify(books));
  }, [books]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("bookhaven_token");
    setUser(null);
  };

  // Search books using Open Library
  const searchBooks = async (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    setLoading(true);
    setSearchResults([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(
          search
        )}&limit=12`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch books");
      }

      const data = await response.json();
      setSearchResults(data.docs || []);
    } catch (error) {
      console.error("Search error:", error);
      alert("Unable to search books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Add a book to personal library
  const addBook = (book) => {
    const exists = books.some((item) => item.key === book.key);

    if (exists) {
      alert("This book is already in your library!");
      return;
    }

    const newBook = {
      key: book.key,
      title: book.title || "Untitled",
      author: book.author_name?.[0] || "Unknown Author",
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
      status: "Want to Read",
      progress: 0,
      rating: 0,
      review: ""
    };

    setBooks((previous) => [...previous, newBook]);
  };

  // Change reading status
  const updateStatus = (key, status) => {
    setBooks((previous) =>
      previous.map((book) =>
        book.key === key ? { ...book, status } : book
      )
    );
  };

  // Update reading progress
  const updateProgress = (key, progress) => {
    setBooks((previous) =>
      previous.map((book) =>
        book.key === key
          ? { ...book, progress: Number(progress) }
          : book
      )
    );
  };

  // Update rating
  const updateRating = (key, rating) => {
    setBooks((previous) =>
      previous.map((book) =>
        book.key === key
          ? { ...book, rating: Number(rating) }
          : book
      )
    );
  };

  // Delete book
  const removeBook = (key) => {
    setBooks((previous) =>
      previous.filter((book) => book.key !== key)
    );
  };

  // Filter books according to selected tab
  const filteredBooks = books.filter((book) => {
    if (activeTab === "All Books") return true;
    return book.status === activeTab;
  });

  // Book statistics
  const totalBooks = books.length;

  const completedBooks = books.filter(
    (book) => book.status === "Completed"
  ).length;

  const currentlyReading = books.filter(
    (book) => book.status === "Currently Reading"
  ).length;

  // Show loading screen while checking authentication
  if (authLoading) {
    return (
      <div className="loading-screen">
        Opening your library...
      </div>
    );
  }

  // Show login/register page if user is not logged in
  if (!user) {
    return <Auth onAuthenticated={setUser} />;
  }

  // Main Book Haven dashboard
  return (
    <div className="app">

      <header className="navbar">
        <div className="logo">
          <span>📚</span> Book Haven
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#library">My Library</a>
          <a href="#discover">Discover</a>
        </nav>

        <div className="user-section">
          <span>Welcome, {user.name}</span>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div>
            <p className="eyebrow">
              YOUR PERSONAL READING SPACE
            </p>

            <h1>
              Every book is a new
              <br />
              <span>adventure.</span>
            </h1>

            <p className="hero-description">
              Keep track of your reading journey, discover new
              stories and build your own personal library.
            </p>

            <a href="#discover" className="hero-button">
              Explore Books →
            </a>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h2>{totalBooks}</h2>
            <p>Total Books</p>
          </div>

          <div className="stat-card">
            <h2>{currentlyReading}</h2>
            <p>Currently Reading</p>
          </div>

          <div className="stat-card">
            <h2>{completedBooks}</h2>
            <p>Books Completed</p>
          </div>
        </section>

        <section className="discover" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR NEXT STORY</p>
              <h2>Discover Books</h2>
            </div>
          </div>

          <form className="search-form" onSubmit={searchBooks}>
            <input
              type="text"
              placeholder="Search by book title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          <div className="book-grid">
            {searchResults.map((book, index) => (
              <div className="book-card" key={book.key || index}>
                {book.cover_i ? (
                  <img
                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                    alt={book.title}
                  />
                ) : (
                  <div className="no-cover">📖</div>
                )}

                <h3>{book.title}</h3>

                <p>
                  {book.author_name?.[0] || "Unknown Author"}
                </p>

                <button
                  onClick={() => addBook(book)}
                  className="add-button"
                >
                  + Add to Library
                </button>
              </div>
            ))}
          </div>

          {searchResults.length === 0 && !loading && (
            <p className="empty-message">
              Search for a book to discover your next read.
            </p>
          )}
        </section>

        <section className="library" id="library">
          <p className="eyebrow">YOUR COLLECTION</p>
          <h2>My Library</h2>

          <div className="tabs">
            {[
              "All Books",
              "Want to Read",
              "Currently Reading",
              "Completed"
            ].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active-tab" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="book-grid">
            {filteredBooks.map((book) => (
              <div className="book-card library-card" key={book.key}>
                {book.cover ? (
                  <img src={book.cover} alt={book.title} />
                ) : (
                  <div className="no-cover">📖</div>
                )}

                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <label>Reading Status</label>

                <select
                  value={book.status}
                  onChange={(e) =>
                    updateStatus(book.key, e.target.value)
                  }
                >
                  <option>Want to Read</option>
                  <option>Currently Reading</option>
                  <option>Completed</option>
                </select>

                <label>
                  Reading Progress: {book.progress}%
                </label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={book.progress}
                  onChange={(e) =>
                    updateProgress(book.key, e.target.value)
                  }
                />

                <label>Your Rating</label>

                <select
                  value={book.rating}
                  onChange={(e) =>
                    updateRating(book.key, e.target.value)
                  }
                >
                  <option value="0">Not Rated</option>
                  <option value="1">⭐ 1</option>
                  <option value="2">⭐⭐ 2</option>
                  <option value="3">⭐⭐⭐ 3</option>
                  <option value="4">⭐⭐⭐⭐ 4</option>
                  <option value="5">⭐⭐⭐⭐⭐ 5</option>
                </select>

                <button
                  className="remove-button"
                  onClick={() => removeBook(book.key)}
                >
                  Remove Book
                </button>
              </div>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <p className="empty-message">
              No books here yet. Discover and add some books!
            </p>
          )}
        </section>

      </main>

      <footer>
        <h3>Book Haven</h3>
        <p>Your reading journey, one page at a time.</p>
      </footer>

    </div>
  );
}

export default App;
