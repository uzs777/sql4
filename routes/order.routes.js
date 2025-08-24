const {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
} = require("../controllers/orders.controller");

const router = require("express").Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.patch("/:id", updateOrder);
router.delete("/:id", deleteOrder);

module.exports = router 