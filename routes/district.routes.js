const {
    createDistrict,
    getDistrict,
    updateDistrict,
    deleteDistrict
} = require("../controllers/district.controller");

const router = require("express").Router();

router.post("/", createDistrict);
router.get("/", getDistrict);
router.patch("/:id", updateDistrict);
router.delete("/:id", deleteDistrict);

module.exports = router