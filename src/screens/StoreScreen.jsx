import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StoreScreen.css';

const StoreScreen = () => {
  const navigate = useNavigate();
  
  const products = [
    {
      id: 1,
      name: 'Flower Bundle',
      price: '₹1',
      description: '10 fresh flowers',
      icon: '🌺',
      color: '#FF6B9D',
    },
    {
      id: 2,
      name: 'Fruit Pack',
      price: '₹2',
      description: '5 seasonal fruits',
      icon: '🍎',
      color: '#4CAF50',
    },
    {
      id: 3,
      name: 'Abhishekam Kit',
      price: '₹5',
      description: 'Water, milk, curd, honey, ghee',
      icon: '🥛',
      color: '#2196F3',
    },
    {
      id: 4,
      name: 'Festival Package',
      price: '₹10',
      description: 'Complete set for special days',
      icon: '🎁',
      color: '#FF9800',
    },
    {
      id: 5,
      name: 'Premium Theme',
      price: '₹49',
      description: 'Golden pooja room theme',
      icon: '🎨',
      color: '#9C27B0',
    },
  ];

  const handleBuy = (product) => {
    console.log(`Buy ${product.name}`);
  };

  return (
    <div className="store-container">
      <div className="store-content">
        <h1 className="store-title">Pooja Store</h1>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-inner">
                <div
                  className="product-icon"
                  style={{ backgroundColor: product.color + '20', color: product.color }}
                >
                  {product.icon}
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-price">{product.price}</div>
                <button
                  className="buy-button"
                  onClick={() => handleBuy(product)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreScreen;