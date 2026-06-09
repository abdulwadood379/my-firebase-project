// Cart.jsx
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import { AuthContext } from "./AuthContext";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, placeOrder } =
    useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [ordering, setOrdering] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setOrdering(true);
    setError("");
    try {
      const ok = await placeOrder();
      if (ok) {
        navigate("/orders");
      } else {
        setError("Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {error && (
        <div style={{
          background: "rgba(220,50,50,0.15)",
          border: "1px solid rgba(220,50,50,0.4)",
          color: "#ff9090",
          padding: "12px 16px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}>
          ⚠ {error}
        </div>
      )}

      {cart.length === 0 ? (
        <h2>No Items Added</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>Rs. {item.price} x {item.quantity}</p>
              </div>
              <div className="cart-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Delete</button>
              </div>
            </div>
          ))}

          <h2 className="total-price">Total: Rs. {totalPrice}</h2>

          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={ordering || cart.length === 0}
          >
            {ordering ? "Placing Order..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;