import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

export const createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.meal");
    const order = await Order.create({
      user: req.user.id,
      items: cart.items,
      total: cart.items.reduce(
        (sum, item) => sum + item.quantity * item.meal.price,
        0
      ),
      status: "Pending",
    });
    await Cart.deleteOne({ user: req.user.id });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.meal");
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
