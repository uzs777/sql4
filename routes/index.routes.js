const router = require("express").Router();

const usersRouters = require("./user.routes");
const DistrictRouters = require("./district.routes");
const orderRouters = require("./order.routes");
const shopRouters = require("./shop.routes");
const shopToopRouters = require("./shopToop.routes");
const toolRouters = require("./tool.routes");

router.use("/users", usersRouters);
router.use("/district", DistrictRouters);
router.use("order", orderRouters);
router.use("shop", shopRouters);
router.use("shopToop", shopToopRouters);
router.use("tool", toolRouters);

module.exports = router