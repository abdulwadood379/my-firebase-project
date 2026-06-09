// Home.jsx
import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import { AuthContext } from "./AuthContext";

const foods = [
  {
    id: 1,
    name: "Cheese Blast",
    price: 950,
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    id: 2,
    name: "Spicy Ranch",
    price: 1350,
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
  },
  {
    id: 3,
    name: "Chicken Delight",
    price: 1450,
    img: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143",
  },
  {
    id: 4,
    name: "Veggie Feast",
    price: 1100,
    img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e",
  },
];

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <div className="home-page">
      <h1 className="main-heading">
        Welcome, {displayName} 👋
      </h1>
      <p className="main-subheading">Today's Special Deals</p>
      <div className="food-grid">
        {foods.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div className="food-info">
              <h3>{item.name}</h3>
              <p>Rs. {item.price}</p>
              <button onClick={() => addToCart(item)}>Add Item</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;