const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    title: String,
    description: String,
    date: String,
    time: String,
    image: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Review", schema);
