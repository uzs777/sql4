const {
    createShopTool,
    getShopTools,
    updateShopTool,
    deleteShopTool
} = require("../controllers/shopTool.controller")


const router = require("express").Router();

router.post("/", createShopTool);
router.get("/", getShopTools);
router.patch("/:id", updateShopTool);
router.delete("/:id", deleteShopTool);

module.exports = router 