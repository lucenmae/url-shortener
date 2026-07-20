const mongoose = require("mongoose");
const crypto = require("crypto");

const shortUrlSchema = new mongoose.Schema(
  {
    full: {
      type: String,
      required: true,
    },
    short: {
      type: String,
      required: true,
      unique: true,
      default: () => crypto.randomBytes(4).toString("hex"),
    },
    clicks: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("ShortUrl", shortUrlSchema);
