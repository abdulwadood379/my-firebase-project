// OrderHistory.jsx
import React, { useEffect, useState, useContext } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { AuthContext } from "./AuthContext";

const OrderHistory = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      setLoading(true);
      setError("");
      try {
        // Removed orderBy() — it requires a Firestore composite index
        // which silently breaks the query if not created. Sort client-side instead.
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );
        const snap = await getDocs(q);
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Sort newest first on the client
        data.sort((a, b) => {
          const timeA = a.placedAt?.toMillis ? a.placedAt.toMillis() : 0;
          const timeB = b.placedAt?.toMillis ? b.placedAt.toMillis() : 0;
          return timeB - timeA;
        });

        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        setError("Could not load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  if (loading) {
    return (
      <div className="cart-page">
        <h1>Order History</h1>
        <h2 style={{ color: "#00d9ff" }}>Loading your orders...</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Order History</h1>
      <h2 style={{ color: "#00d9ff", marginBottom: "30px" }}>
        Hi, {displayName} 👋
      </h2>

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

      {orders.length === 0 ? (
        <h2>No orders yet. Place your first order!</h2>
      ) : (
        orders.map((order) => {
          const date = order.placedAt?.toDate
            ? order.placedAt.toDate().toLocaleString()
            : "Just now";

          return (
            <div className="order-history-card" key={order.id}>
              <div className="order-history-header">
                <span>
                  Order ID:{" "}
                  <strong style={{ color: "#00d9ff" }}>
                    #{order.id.slice(0, 8).toUpperCase()}
                  </strong>
                </span>
                <span style={{ color: "#aaa", fontSize: "14px" }}>{date}</span>
              </div>

              <table className="order-table">
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Item Name</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.quantity}</td>
                      <td>{item.name}</td>
                      <td>Rs. {item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 className="order-total">Total — Rs. {order.totalPrice}</h3>
            </div>
          );
        })
      )}
    </div>
  );
};

export default OrderHistory;