import { useEffect, useState } from "react";
import api from "../api";
import BookCard from "../components/BookCard";

export default function Explore() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRecommendations() {
    setLoading(true); setError("");
    try { const { data } = await api.get("/books/recommendations"); setBooks(data.books); }
    catch (e) { setError(e.response?.data?.message || "Could not load books."); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadRecommendations(); }, []);

  async function search(e) {
    e.preventDefault();
    if (!query.trim()) return loadRecommendations();
    setLoading(true); setError("");
    try { const { data } = await api.get(`/books/search?q=${encodeURIComponent(query)}`); setBooks(data.books); }
    catch (e) { setError(e.response?.data?.message || "Search failed."); }
    finally { setLoading(false); }
  }
  return <main className="page">
    <section className="hero"><p className="eyebrow">A LITTLE WORLD BETWEEN THE COVERS</p><h1>Find your next<br/><em>favorite story.</em></h1><p className="hero-copy">Discover books, keep track of your reading, and share the stories that stay with you.</p>
      <form className="searchbar" onSubmit={search}><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by title, author, or keyword..." /><button className="button">Search books</button></form>
    </section>
    <section className="section-heading"><div><p className="eyebrow">THE BOOKSHELF</p><h2>{query ? `Results for “${query}”` : "Books to explore"}</h2></div>{query && <button className="text-button" onClick={() => {setQuery(""); loadRecommendations();}}>Clear search</button>}</section>
    {error && <p className="error">{error}</p>}
    {loading ? <p className="muted">Finding books for you...</p> : books.length ? <div className="book-grid">{books.map((book) => <BookCard key={book.bookId} book={book}/>)}</div> : <p className="muted">No books found. Try another search.</p>}
  </main>;
}
