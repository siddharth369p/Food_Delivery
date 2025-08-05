import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = ({ cartItems, removeFromCart, clearCart, updateQuantity }) => {
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    clearCart();
    navigate("/order-confirmation");
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-image"
                />
                <div className="cart-details">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>₹{item.price} × {item.quantity}</span>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="remove" onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h3>Total: ₹{totalPrice}</h3>
          </div>

          <button className="order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
