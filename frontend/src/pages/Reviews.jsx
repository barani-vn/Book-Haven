import { useEffect, useState } from "react";
import api from "../api";
export default function Reviews() {
  const [reviews,setReviews]=useState([]); const [loading,setLoading]=useState(true);
  useEffect(()=>{api.get("/reviews").then(r=>setReviews(r.data.reviews)).catch(()=>{}).finally(()=>setLoading(false));},[]);
  return <main className="page"><div className="page-intro"><p className="eyebrow">FROM THE COMMUNITY</p><h1>Reader Reviews</h1><p className="muted">Discover what other readers thought about their latest stories.</p></div>{loading?<p className="muted">Loading reviews...</p>:reviews.length?<div className="reviews-grid">{reviews.map(r=><article className="review-card" key={r._id}><div className="review-top"><strong>{r.userName}</strong><span className="stars">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span></div><h3>{r.title}</h3><p>{r.comment}</p><small className="muted">{new Date(r.createdAt).toLocaleDateString()}</small></article>)}</div>:<div className="empty-state"><h2>No reviews yet.</h2><p className="muted">Be the first to share your thoughts on a book.</p></div>}</main>;
}
