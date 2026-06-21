const Order = require("../models/Order");

// Place Order
const placeOrder = async (req, res) => {
    try {

        const { user, products, totalPrice } = req.body;

        const order = await Order.create({
            user: req.user.id,
            products,
            totalPrice
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Orders
const getOrders = async (req, res) => {

    try {

        const orders = await Order.find({
    user: req.user.id
}).populate("user", "name email");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    placeOrder,
    getOrders
};