import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  userName: { type: String, required: true },
  bookId: { type: String, required: true },
  title: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true });

reviewSchema.index({ user: 1, bookId: 1 }, { unique: true });
export default mongoose.model("Review", reviewSchema);
