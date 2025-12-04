const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  name: String,
  quantity: { type: Number, default: 1 },
  price: Number
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ['placed', 'preparing', 'delivered', 'cancelled'],
      default: 'placed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
