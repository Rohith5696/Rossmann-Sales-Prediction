const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String },
    isAvailable: { type: Boolean, default: true },
    imageUrl: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
