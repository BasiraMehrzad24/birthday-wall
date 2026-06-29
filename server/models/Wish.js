const mongoose = require("mongoose");

const wishSchema = new mongoose.Schema({
  wishId: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    default: "Anonymous",
  },

  avatar: {
    type: String,
    default: "🥰",
  },

  message: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Wish", wishSchema);