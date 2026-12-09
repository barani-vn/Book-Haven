import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookCard({ book }) {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  async function addBook() {
    if (!user) { setMessage("Log in to save books."); return; }
    try {
      await api.post("/library", { ...book, status: "want-to-read" });
      setMessage("Added to your library!");
    } catch (error) { setMessage(error.response?.data?.message || "Could not add book."); }
  }
  return <article className="book-card">
    <Link to={`/book/${encodeURIComponent(book.bookId)}`} className="cover-wrap">
      {book.coverUrl ? <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" /> : <div className="no-cover">No cover<br/>available</div>}
    </Link>
    <div className="book-info"><Link to={`/book/${encodeURIComponent(book.bookId)}`} className="book-title">{book.title}</Link>
      <p className="muted">{book.authors?.slice(0, 2).join(", ") || "Unknown author"}</p>
      {book.year && <p className="tiny muted">{book.year}</p>}
      <button className="button button-small button-full" onClick={addBook}>+ Add to Library</button>
      {message && <p className="tiny feedback">{message}</p>}
    </div>
  </article>;
}
