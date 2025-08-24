const { response } = require("express")
const db = require("../config/db.config")


const createShop = (req, res) => {
    const { name, owner_id, phone_number, district_id, address, location } = req.body;
    const sql = `
        INSERT INTO shop (name, owner_id, phone_number, district_id, address, location)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [name, owner_id, phone_number, district_id, address, location],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating shop",
                    error: err
                });
            }
            res.status(201).json({
                message: "Shop created",
                id: results.insertId
            });
        });
};


const getShops = (req, res) => {
    db.query("SELECT * FROM shop", (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching shops",
                error: err
            });
        }
        res.json(results);
    });
};


const updateShop = (req, res) => {
    const { id } = req.params;
    const { name, owner_id, phone_number, district_id, address, location } = req.body;
    const sql = `
        UPDATE shop SET name=?, owner_id=?, phone_number=?, district_id=?, address=?, location=? WHERE id=?
    `;
    db.query(
        sql,
        [name, owner_id, phone_number, district_id, address, location, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating shop",
                    error: err
                });
            }
            res.json({ message: "Shop updated successfully" });
        });
};


const deleteShop = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM shop WHERE id=?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Error deleting shop",
                    error: err
                });
            }
            res.json({ message: "Shop deleted successfully" });
        });
};

module.exports = {
    createShop,
    getShops,
    updateShop,
    deleteShop
};
