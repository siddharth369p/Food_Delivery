import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Veg from "./pages/Veg";
import NonVegMeals from "./pages/NonVegMeals";
import TopChefs from "./pages/TopChefs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TodaysMeals from "./components/TodaysMeals";
import Cart from "./pages/Cart";
import ChefDashboard from "./pages/ChefDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import BestSellingMeals from "./components/BestSellingMeals";

import "./App.css";

function App() {
  const location = useLocation();

  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem("cart");
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Error parsing cart from localStorage", error);
      return [];
    }
  });

  const [user] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error parsing user from localStorage", error);
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (meal) => {
    setCart((prevCart) => [...prevCart, meal]);
    console.log(`${meal.name} added to cart!`);
  };

  const handleRemoveFromCart = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  const handleClearCart = () => setCart([]);

  const cartItemCount = cart.length;

  const RequireAuth = ({ children }) =>
    user ? children : <Navigate to="/login" state={{ from: location.pathname }} replace />;

  const RequireChef = ({ children }) =>
    user?.role === "chef" ? children : <Navigate to="/login" replace />;

  const RequireAdmin = ({ children }) =>
    user?.role === "admin" ? children : <Navigate to="/login" replace />;

  return (
    <div className="app">
      <Navbar cartItemCount={cartItemCount} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home handleAddToCart={handleAddToCart} />} />
          <Route path="/veg" element={<Veg handleAddToCart={handleAddToCart} />} />
          <Route path="/nonveg" element={<NonVegMeals handleAddToCart={handleAddToCart} />} />
          <Route path="/chefs" element={<TopChefs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/bestselling" element={<BestSellingMeals handleAddToCart={handleAddToCart} />} />
          <Route path="/meals" element={<TodaysMeals handleAddToCart={handleAddToCart} />} />
          <Route path="/cart" element={
            <Cart
              cartItems={cart}
              removeFromCart={handleRemoveFromCart}
              clearCart={handleClearCart}
            />
          } />

          <Route path="/user-dashboard" element={<RequireAuth><UserDashboard /></RequireAuth>} />
          <Route path="/chef-dashboard" element={<RequireChef><ChefDashboard /></RequireChef>} />
          <Route path="/admin-dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;