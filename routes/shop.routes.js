const {
    createShop,
    getShops,
    updateShop,
    deleteShop
} = require("../controllers/shop.controller");

const router = require("express").Router();

router.post("/", createShop);
router.get("/", getShops);
router.patch("/:id", updateShop);
router.delete("/:id", deleteShop);

module.exports = router 