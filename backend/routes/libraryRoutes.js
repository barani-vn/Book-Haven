import express from "express";
import LibraryEntry from "../models/LibraryEntry.js";
import auth from "../middleware/auth.js";

const router = express.Router();
router.use(auth);

router.get("/", async (req, res) => {
  const entries = await LibraryEntry.find({ user: req.userId }).sort({ updatedAt: -1 });
  res.json({ entries });
});

router.post("/", async (req, res) => {
  try {
    const { bookId, title, authors = [], coverUrl = "", totalPages = 0, status = "want-to-read" } = req.body;
    if (!bookId || !title) return res.status(400).json({ message: "Book information is missing." });
    const pages = Math.max(0, Number(totalPages) || 0);
    const entry = await LibraryEntry.findOneAndUpdate(
      { user: req.userId, bookId },
      { $set: { title, authors, coverUrl, totalPages: pages, status, ...(status === "read" && pages ? { currentPage: pages } : {}) },
        $setOnInsert: { currentPage: 0 } },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(201).json({ entry });
  } catch (error) {
    res.status(500).json({ message: "Could not add book.", error: error.message });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const entry = await LibraryEntry.findOne({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ message: "Book not found in your library." });
    const { currentPage, totalPages, status } = req.body;
    if (totalPages !== undefined) {
      const pages = Number(totalPages);
      if (!Number.isFinite(pages) || pages < 0) return res.status(400).json({ message: "Total pages must be zero or more." });
      entry.totalPages = pages;
    }
    if (currentPage !== undefined) {
      const page = Number(currentPage);
      if (!Number.isFinite(page) || page < 0) return res.status(400).json({ message: "Current page must be zero or more." });
      entry.currentPage = Math.min(page, entry.totalPages || page);
    }
    if (status !== undefined) {
      if (!["want-to-read", "reading", "read"].includes(status)) return res.status(400).json({ message: "Invalid reading status." });
      entry.status = status;
      if (status === "read" && entry.totalPages > 0) entry.currentPage = entry.totalPages;
    }
    if (entry.totalPages > 0 && entry.currentPage >= entry.totalPages && entry.status !== "want-to-read") entry.status = "read";
    await entry.save();
    res.json({ entry });
  } catch (error) {
    res.status(500).json({ message: "Could not update book.", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  const deleted = await LibraryEntry.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!deleted) return res.status(404).json({ message: "Book not found." });
  res.json({ message: "Book removed from your library." });
});

export default router;
