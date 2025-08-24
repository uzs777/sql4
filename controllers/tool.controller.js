const { response } = require("express")
const db = require("../config/db.config")

const createTool = (req, res) => {
    const { name, brand, description, tool_price } = req.body;
    db.query("INSERT INTO tool (name, brand, description, tool_price) VALUES (?, ?, ?, ?)",
        [name, brand, description, tool_price],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating tool",
                    error: err
                });
            }
            res.status(201).json({ message: "Tool created", id: results.insertId });
        });
};


const getTools = (req, res) => {
    db.query("SELECT * FROM tool", (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching tools",
                error: err
            });
        }
        res.json(results);
    });
};


const updateTool = (req, res) => {
    const { id } = req.params;
    const { name, brand, description, tool_price } = req.body;

    db.query("UPDATE tool SET name=?, brand=?, description=?, tool_price=? WHERE id=?",
        [name, brand, description, tool_price, id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating tool",
                    error: err
                });
            }
            res.json({ message: "Tool updated successfully" });
        });
};


const deleteTool = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM tool WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Error deleting tool",
                    error: err
                });
            }
            res.json({ message: "Tool deleted successfully" });
        });
};

module.exports = {
    createTool,
    getTools,
    updateTool,
    deleteTool
};
