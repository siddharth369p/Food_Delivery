import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Veg from "./pages/Veg";
import NonVegMeals from "./pages/NonVegMeals";
import TopChefs from "./pages/TopChefs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TodaysMeals from "./components/TodaysMeals";
import Cart from "./pages/Cart";
import ChefDashboard from "./pages/ChefDashboard";
import OrderConfirmation from "./pages/OrderConfirmation";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

import "./App.css";

function App() {
  // ✅ Cart state with localStorage support
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // ✅ Save to localStorage on cart change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Add to cart with quantity logic
  const handleAddToCart = (meal) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.title === meal.title);
      if (existingItem) {
        return prevCart.map((item) =>
          item.title === meal.title
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...meal, quantity: 1 }];
      }
    });

    toast.success(`${meal.title} added to cart!`);
  };

  // ✅ Remove item by index
  const handleRemoveFromCart = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
    toast.info("Item removed from cart.");
  };

  // ✅ Clear cart
  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      setCart([]);
      toast.warn("Cart cleared!");
    }
  };

  // ✅ Update item quantity
  const updateQuantity = (index, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(index);
    } else {
      setCart((prevCart) =>
        prevCart.map((item, i) =>
          i === index ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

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
          <Route path="/chef-dashboard" element={<ChefDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/meals" element={<TodaysMeals handleAddToCart={handleAddToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cart}
                removeFromCart={handleRemoveFromCart}
                clearCart={handleClearCart}
                updateQuantity={updateQuantity}
              />
            }
          />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
        </Routes>
      </main>

      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
