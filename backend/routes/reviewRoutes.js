import express from "express";
import Review from "../models/Review.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const filter = req.query.bookId ? { bookId: req.query.bookId } : {};
  const reviews = await Review.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ reviews });
});

router.post("/", auth, async (req, res) => {
  try {
    const { bookId, title, rating, comment } = req.body;
    const score = Number(rating);
    if (!bookId || !title || !comment?.trim() || !Number.isInteger(score) || score < 1 || score > 5) {
      return res.status(400).json({ message: "Book, review, and a rating from 1 to 5 are required." });
    }
    const User = (await import("../models/User.js")).default;
    const user = await User.findById(req.userId);
    const review = await Review.findOneAndUpdate(
      { user: req.userId, bookId },
      { userName: user.name, title, rating: score, comment: comment.trim() },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json({ review });
  } catch (error) {
    res.status(500).json({ message: "Could not save review.", error: error.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  const review = await Review.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!review) return res.status(404).json({ message: "Review not found or not yours." });
  res.json({ message: "Review deleted." });
});

export default router;
