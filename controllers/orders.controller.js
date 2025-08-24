const { response } = require("express");
const db = require("../config/db.config");

const createOrder = (req, res) => {
    const { client_id, shop_tool_id, order_date, periods, total_price } = req.body;
    db.query("INSERT INTO orders (client_id, shop_tool_id, order_date, periods, total_price) VALUES (?, ?, ?, ?, ?)",
        [client_id, shop_tool_id, order_date, periods, total_price],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating order",
                    error: err
                });
            }
            res.status(201).json({ message: "Order created", id: results.insertId });
        });
};


const getOrders = (req, res) => {
    db.query("SELECT * FROM orders", (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching orders",
                error: err
            });
        }
        res.json(results);
    });
};


const updateOrder = (req, res) => {
    const { id } = req.params;
    const { client_id, shop_tool_id, order_date, periods, total_price } = req.body;
    db.query("UPDATE orders SET client_id=?, shop_tool_id=?, order_date=?, periods=?, total_price=? WHERE id=?",
        [client_id, shop_tool_id, order_date, periods, total_price, id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating order",
                    error: err
                });
            }
            res.json({ message: "Order updated successfully" });
        });
};


const deleteOrder = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM orders WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error deleting order",
                    error: err
                });
            }
            res.json({ message: "Order deleted successfully" });
        });
};

module.exports = {
    createOrder,
    getOrders,
    updateOrder,
    deleteOrder
};
