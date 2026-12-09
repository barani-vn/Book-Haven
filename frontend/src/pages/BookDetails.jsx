import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookDetails() {
  const { bookId }=useParams(); const {user}=useAuth();
  const [book,setBook]=useState(null); const [reviews,setReviews]=useState([]); const [rating,setRating]=useState("5"); const [comment,setComment]=useState(""); const [message,setMessage]=useState("");
  useEffect(()=>{ const id = decodeURIComponent(bookId); api.get(`/books/details?id=${encodeURIComponent(id)}`).then(r=>setBook(r.data.book)).catch(()=>setBook(null)); api.get(`/reviews?bookId=${encodeURIComponent(id)}`).then(r=>setReviews(r.data.reviews)); },[bookId]);
  async function submit(e){e.preventDefault();setMessage("");try{const {data}=await api.post("/reviews",{bookId:decodeURIComponent(bookId),title:book?.title || "Book",rating:Number(rating),comment});setReviews(old=>[data.review,...old.filter(x=>x.user!==data.review.user)]);setComment("");setMessage("Your review has been saved.");}catch(e){setMessage(e.response?.data?.message || "Could not save review.");}}
  if(!book) return <main className="page"><p className="muted">Loading book details...</p><Link to="/">Back to Explore</Link></main>;
  return <main className="page"><Link to="/" className="back-link">← Back to Explore</Link><section className="detail-layout"><div className="detail-cover">{book.coverUrl?<img src={book.coverUrl} alt=""/>:<div className="no-cover">No cover available</div>}</div><div><p className="eyebrow">BOOK DETAILS</p><h1>{book.title}</h1><p className="muted">{book.authors?.join(", ") || "Unknown author"}</p>{book.year&&<p className="muted">First published: {book.year}</p>}<p className="muted">{book.totalPages ? `Approx. ${book.totalPages} pages` : "Page count not available"}</p><button className="button" onClick={async()=>{if(!user){setMessage("Please log in to add this book.");return;}try{await api.post("/library",{...book,status:"want-to-read"});setMessage("Added to your library!");}catch(e){setMessage(e.response?.data?.message||"Could not add book.");}}}>+ Add to Library</button>{message&&<p className="feedback">{message}</p>}</div></section>
    <section className="review-area"><h2>Reader reviews</h2>{user?<form className="review-form" onSubmit={submit}><label>Your rating<select value={rating} onChange={e=>setRating(e.target.value)}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} / 5</option>)}</select></label><label>Your review<textarea rows="4" value={comment} onChange={e=>setComment(e.target.value)} required placeholder="What did this book make you think or feel?"/></label><button className="button">Post review</button>{message&&<p className="feedback">{message}</p>}</form>:<p className="muted">Log in to write a review.</p>}
    {reviews.map(r=><article className="review-card" key={r._id}><div className="review-top"><strong>{r.userName}</strong><span className="stars">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span></div><p>{r.comment}</p><small className="muted">{new Date(r.createdAt).toLocaleDateString()}</small></article>)}</section>
  </main>;
}
