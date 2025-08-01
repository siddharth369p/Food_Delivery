import React, { useEffect, useState } from "react";
import BASE_URL from "../api/api";
import "../styles/TodaysMeals.css";

const TodaysMeals = ({ addToCart }) => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/meals`) // or use full URL if BASE_URL isn't working
      .then(res => res.json())
      .then(data => setMeals(data))
      .catch(err => console.error("Failed to fetch meals:", err));
  }, []);

  return (
    <section className="meals-section">
      <h2 className="meals-title">Today’s Meals</h2>
      <div className="meals-grid">
        {meals.map((meal, index) => (
          <div className="meal-card" key={index}>
            <img
              src={meal.image}
              alt={meal.title}
              loading="lazy"
              onError={(e) => (e.target.src = "/images/biryani.webp")}
            />
            <div className="meal-info">
              <h3>{meal.title}</h3>
              <p>{meal.description}</p>
              <span className="price">₹{meal.price}</span>
              <button
                className="order-btn"
                onClick={() => addToCart(meal)}
                aria-label={`Add ${meal.title} to cart`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TodaysMeals;
