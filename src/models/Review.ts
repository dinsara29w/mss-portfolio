import mongoose, { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "",
  },
  text: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: false,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  order: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

const Review = models.Review || model("Review", ReviewSchema);

export default Review;
