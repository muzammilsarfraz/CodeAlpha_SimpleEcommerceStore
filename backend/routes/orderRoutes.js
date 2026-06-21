const protect = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const {
    placeOrder,
    getOrders
} = require("../controllers/orderController");

// Place Order
router.post("/",protect, placeOrder);

// Get All Orders
router.get("/",protect, getOrders);

module.exports = router;