import mongoose from "mongoose";

const mealpost = new mongoose.Schema({
  foodName: {
    type: String,
    required: true,
    trim: true,
  },
  quantity: {
    type: String,
    required: true,
  },
  // location: {
  //   type: {
  //     type: String,
  //     enum: ["Point"],
  //     required: true,
  //   },
  //   coordinates: {
  //     type: [Number],
  //     required: true,
  //   },
  // },
  expiryTime: {
    type: Date,
    required: true,
  },
  photoUrl: {
    type: String,
    required: true,
  },
  contactInfo: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["available", "claimed", "expired"],
    default: "available",
  },
  postedBy: {
    type: String,
    default: "angio",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//mealpost.index({ location: "2dsphere" });

export default mongoose.model("meal", mealpost);
