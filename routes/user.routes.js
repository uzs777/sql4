const {
    createUser,
    getUser,
    updateUsersById,
    deleteUser
} = require("../controllers/users.controller");

const router = require("express").Router();

router.post("/", createUser);
router.get("/", getUser);
router.patch("/:id", updateUsersById);
router.delete("/:id", deleteUser);

module.exports = router 