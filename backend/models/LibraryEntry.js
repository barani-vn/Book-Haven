import mongoose from "mongoose";

const libraryEntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bookId: { type: String, required: true },
  title: { type: String, required: true },
  authors: [{ type: String }],
  coverUrl: { type: String, default: "" },
  totalPages: { type: Number, default: 0, min: 0 },
  currentPage: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ["want-to-read", "reading", "read"], default: "want-to-read" }
}, { timestamps: true });

libraryEntrySchema.index({ user: 1, bookId: 1 }, { unique: true });
export default mongoose.model("LibraryEntry", libraryEntrySchema);
