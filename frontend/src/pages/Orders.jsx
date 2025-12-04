import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Orders = () => {
  const { user, orders, fetchOrders } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchOrders();
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="container py-4">
      <h3 className="mb-3">My Orders</h3>
      {orders.length === 0 ? (
        <p className="text-muted">No orders yet.</p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-2xl shadow-sm p-3">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-semibold">Order #{order._id.slice(-6)}</span>
                <span className="badge bg-secondary">{order.status}</span>
              </div>
              <ul className="mb-2 small text-muted">
                {order.items.map((i) => (
                  <li key={i._id}>
                    {i.name} × {i.quantity} – ₹ {i.price * i.quantity}
                  </li>
                ))}
              </ul>
              <div className="fw-bold">Total: ₹ {order.totalPrice}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
