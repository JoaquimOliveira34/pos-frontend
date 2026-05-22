import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import './App.css';

export default function App() {
  const [products, setProducts] = useState([]);
  const [basket, setBasket] = useState([]);

  // 1. Load Data from CSV
  useEffect(() => {
    fetch('/products.csv')
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            setProducts(results.data);
          },
        });
      })
      .catch((err) => console.error('Error loading CSV:', err));
  }, []);

  // 2. Basket Logic
  const addToBasket = (product) => {
    setBasket((prevBasket) => {
      const existingItem = prevBasket.find((item) => item.id === product.id);
      if (existingItem) {
        return prevBasket.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevBasket, { ...product, quantity: 1 }];
    });
  };

  const removeFromBasket = (productId) => {
    setBasket((prevBasket) => {
      const existingItem = prevBasket.find((item) => item.id === productId);
      if (existingItem.quantity === 1) {
        return prevBasket.filter((item) => item.id !== productId);
      }
      return prevBasket.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const clearBasket = () => setBasket([]);

  // 3. Payment API Call
  const handlePayment = async () => {
    if (basket.length === 0) return;

    try {
      const response = await fetch('http://localhost:8080/print', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: basket,
          total: basketTotal
        }),
      });

      if (response.ok) {
        alert('Payment successful! Receipt sent to printer.');
        clearBasket();
      } else {
        alert('Payment processed, but the print server returned an error.');
      }
    } catch (error) {
      console.error('Print API Error:', error);
      alert('Could not connect to the print server at localhost:8080.');
    }
  };

  const basketTotal = basket.reduce(
    (total, item) => total + (item.price || 0) * item.quantity,
    0
  );

  return (
    <div className="pos-container">
      <header className="pos-header">
        <h1>Cafe POS System</h1>
      </header>

      <div className="pos-main">
        {/* Product List */}
        <section className="product-section">
          <h2>All Products</h2>
          <div className="product-grid">
            {products.map((product) => (
              <div
                key={product.id}
                className={`product-card ${product.category}`}
              >
                <h3>{product.name}</h3>
                <p className="category-tag">{product.category}</p>
                <p>${product.price?.toFixed(2)}</p>
                <button onClick={() => addToBasket(product)}>
                  Add to Basket
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Basket UI */}
        <section className="basket-section">
          <h2>Basket</h2>
          {basket.length === 0 ? (
            <p className="empty-basket">Your basket is empty.</p>
          ) : (
            <div className="basket-items">
              {basket.map((item) => (
                <div key={item.id} className="basket-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">
                      ${((item.price || 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <div className="item-controls">
                    <button onClick={() => removeFromBasket(item.id)}>-</button>
                    <span className="item-quantity">{item.quantity}</span>
                    <button onClick={() => addToBasket(item)}>+</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="basket-total">
            <h3>Total:</h3>
            <h3>${basketTotal.toFixed(2)}</h3>
          </div>

          <div className="basket-actions">
            <button
              className="clear-btn"
              onClick={clearBasket}
              disabled={basket.length === 0}
            >
              Clear
            </button>
            <button
              className="pay-btn"
              onClick={handlePayment}
              disabled={basket.length === 0}
            >
              Pay Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}