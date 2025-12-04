import React from 'react';
import { useApp } from '../context/AppContext';

const CartSummary = () => {
  const { cart, updateCartQty, placeOrder, user } = useApp();

  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  if (!cart.length) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <h5 className="mb-0">Cart</h5>
        <p className="text-muted mt-2 mb-0">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h5>Cart</h5>
      <div className="mt-2 d-flex flex-column gap-2">
        {cart.map((c) => (
          <div
            key={c._id}
            className="d-flex justify-content-between align-items-center"
          >
            <div>
              <div className="fw-semibold">{c.name}</div>
              <div className="text-muted small">₹ {c.price}</div>
            </div>
            <div className="d-flex align-items-center gap-1">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => updateCartQty(c._id, c.quantity - 1)}
              >
                -
              </button>
              <span>{c.quantity}</span>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => updateCartQty(c._id, c.quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
      <hr />
      <div className="d-flex justify-content-between align-items-center">
        <span className="fw-bold">Total</span>
        <span className="fw-bold">₹ {total}</span>
      </div>
      <button
        className="btn btn-success w-100 mt-3"
        disabled={!user}
        onClick={placeOrder}
      >
        {user ? 'Place Order' : 'Login to Order'}
      </button>
    </div>
  );
};

export default CartSummary;
