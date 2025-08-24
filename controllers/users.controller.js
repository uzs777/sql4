const { response } = require("express")
const db = require("../config/db.config");
const { error } = require("console");

const createUser = (req, res) => {
    const { name, phone_number, email, password, is_active, role, address } = req.body;
    const sql = `
        INSERT INTO users (name, phone_number, email, password, is_active, role, address)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [name, phone_number, email, password, is_active ?? true, role, address],
        (error, results) => {
            if (error) {
                console.error("Yangi foydalanuvchini qo'shishda xatolik:", error);
                return res.status(500).json({
                    message: "Error adding new User",
                    error: "Internal Server Error"
                });
            }
            res.status(201).json({
                message: "New User added",
                id: results.insertId
            });
        }
    );
};


const getUser = (req, res) => {
    db.query(`SELECT * FROM users`, (error, results) => {
        if (error) {
            console.log("Barcha user larni olishda xatolik !!");
            return res.status(500).json({
                message: "Error getting Users",
                error: "Internal Server Error"
            });
        }
        res.status(201).json({
            message: "Success",
            data: results
        });
    });
}

const updateUsersById = (req, res) => {
    const { id } = req.params;
    const { name, phone_number, email, address } = req.body;
    const sql =
        `
        UPDATE users 
        SET name = ?, phone_number = ?, email = ?, password = ?, address = ? WHERE id = ?
    `;
    db.query(
        sql, [name, phone_number, email, password, address], (error, results) => {
            if (error) {
                console.error("Foydalanuvchini yangilashda xatolik:", error);
                return res.status(500).json({
                    message: "Error updating User",
                    error: "Internal Server Error"
                });
            }
            res.status(200).json({
                message: "User updated successfully",
                id: id
            });
        }
    );
}

const deleteUser = (req, res) => {
    const { id } = req.params;
    const sql =
        `
    DELETE FROM users WHERE id=?
    `;
    db.query(
        sql,
        [id],
        (error, results) => {
            if (error) {
                return res.status(500).json({
                    message: "Error delete users",
                    error: "Internal Server Error"
                });
            }
            res.status(201).json({
                message: "Users delete Successfully",
                id
            });
        }
    );
}

module.exports = {
    createUser,
    getUser,
    updateUsersById,
    deleteUser
}