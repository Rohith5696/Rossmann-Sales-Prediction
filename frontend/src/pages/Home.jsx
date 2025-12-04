import React from 'react';
import { useApp } from '../context/AppContext';
import ItemCard from '../components/ItemCard';
import CartSummary from '../components/CartSummary';

const Home = () => {
  const { items } = useApp();

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-8">
          <h3 className="mb-3">Menu</h3>
          {items.length === 0 ? (
            <p className="text-muted">No items yet. Ask admin to add some!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          )}
        </div>
        <div className="col-lg-4">
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default Home;
