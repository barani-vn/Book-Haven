import express from "express";

const router = express.Router();

// Backend proxy: frontend does not need to call Open Library directly.

router.get("/details", async (req, res) => {
  try {
    const id = String(req.query.id || "");
    if (!id.startsWith("/works/")) return res.status(400).json({ message: "Invalid book ID." });
    const response = await fetch(`https://openlibrary.org${id}.json`);
    if (!response.ok) return res.status(404).json({ message: "Book details not found." });
    const book = await response.json();
    const coverId = book.covers?.find((value) => value > 0);
    res.json({ book: { bookId: id, title: book.title || "Untitled", authors: [], totalPages: 0, coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : "", description: typeof book.description === "string" ? book.description : book.description?.value || "" } });
  } catch (error) {
    res.status(502).json({ message: "Could not load book details." });
  }
});
router.get("/search", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    if (!q) return res.json({ books: [] });
    const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=24`);
    if (!response.ok) throw new Error("Open Library search failed");
    const data = await response.json();
    const books = (data.docs || []).map((book) => ({
      bookId: book.key,
      title: book.title || "Untitled",
      authors: book.author_name || [],
      year: book.first_publish_year || null,
      totalPages: book.number_of_pages_median || 0,
      coverUrl: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : ""
    }));
    res.json({ books });
  } catch (error) {
    res.status(502).json({ message: "Book search is temporarily unavailable.", error: error.message });
  }
});

router.get("/recommendations", async (_req, res) => {
  try {
    const searches = ["fiction classics", "fantasy novels", "psychological thriller"];
    const results = await Promise.all(searches.map(async (q) => {
      const r = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=8`);
      if (!r.ok) return [];
      const d = await r.json();
      return (d.docs || []).map((b) => ({
        bookId: b.key, title: b.title || "Untitled", authors: b.author_name || [],
        year: b.first_publish_year || null, totalPages: b.number_of_pages_median || 0,
        coverUrl: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : ""
      }));
    }));
    const unique = new Map(results.flat().map((b) => [b.bookId, b]));
    res.json({ books: [...unique.values()].slice(0, 18) });
  } catch (error) {
    res.status(502).json({ message: "Recommendations are temporarily unavailable." });
  }
});

export default router;
