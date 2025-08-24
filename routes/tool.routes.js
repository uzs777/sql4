const {
    createTool,
    getTools,
    updateTool,
    deleteTool
} = require("../controllers/tool.controller");

const router = require("express").Router();

router.post("/", createTool);
router.get("/", getTools);
router.patch("/:id", updateTool);
router.delete("/:id", deleteTool);

module.exports = router 