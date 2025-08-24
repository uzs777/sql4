const { response } = require("express");
const db = require("../config/db.config");
const { error } = require("console");

const createDistrict = (req, res) => {
    const { name } = req.body;
    const sql = `INSERT INTO district (name) VALUES(?)`;
    db.query(
        sql,
        [name],
        (error, results) => {
            if (error) {
                console.log("Yangi district qo'shishda xatolik", error);
                return res.status(500).json({
                    message: "Error Adding new district",
                    error: "Internal Server Error"
                });
            }
            res.status(201).json({
                message: "New District added",
                id: results.insertId
            });
        }
    );
}


const getDistrict = (req, res) => {
    db.query(`SELECT * FROM district`, (error, results) => {
        if (error) {
            return res.status(500).json({
                message: "Error getting District",
                error: "Interlan Server Error"
            });
        }
        res.status(201).json({
            message: "Success",
            data: results
        });
    });
}

const updateDistrict = (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const sql = `UPDATE district set name=? WHERE id=?`;
    db.query(
        sql,
        [name],
        (error, results) => {
            if (error) {
                return res.status(500).json({
                    message: "Error updating district",
                    error: "Internal Server Error"
                });
            }
            res.status(201).json({
                message: "District updated successfully",
                id: id
            });
        }
    );
}

const deleteDistrict = (req, res) => {
    const { id } = req.params;
    const sql =
        `
    DELETE FROM district WHERE id=?
    `;
    db.query(
        sql,
        [id],
        (error, results) => {
            if (error) {
                return res.status(500).json({
                    message: "Error district users",
                    error: "Internal Server Error"
                });
            }
            res.status(201).json({
                message: "District delete Successfully",
                id
            });
        }
    );
}

module.exports = {
    createDistrict,
    getDistrict,
    updateDistrict,
    deleteDistrict
}