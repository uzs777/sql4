const { response } = require("express");
const db = require("../config/db.config");

const createShopTool = (req, res) => {
    const { shop_id, tool_id, rent_price } = req.body;
    db.query("INSERT INTO shop_tool (shop_id, tool_id, rent_price) VALUES (?, ?, ?)",
        [shop_id, tool_id, rent_price],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating shop_tool",
                    error: err
                });
            }
            res.status(201).json({ message: "ShopTool created", id: results.insertId });
        });
};


const getShopTools = (req, res) => {
    db.query("SELECT * FROM shop_tool",
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error fetching shop_tools",
                    error: err
                });
            }
            res.json(results);
        });
};


const updateShopTool = (req, res) => {
    const { id } = req.params;
    const { shop_id, tool_id, rent_price } = req.body;
    db.query("UPDATE shop_tool SET shop_id=?, tool_id=?, rent_price=? WHERE id=?",
        [shop_id, tool_id, rent_price, id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating shop_tool",
                    error: err
                });
            }
            res.json({ message: "ShopTool updated successfully" });
        });
};


const deleteShopTool = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM shop_tool WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error deleting shop_tool",
                    error: err
                });
            }
            res.json({ message: "ShopTool deleted successfully" });
        });
};

module.exports = {
    createShopTool,
    getShopTools,
    updateShopTool,
    deleteShopTool
};
