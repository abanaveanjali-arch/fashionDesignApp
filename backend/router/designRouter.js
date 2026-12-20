const express = require("express");
const {
  addDesign,
  showDesigns,
  showDesign,
  updateDesign,
  deleteDesign,
} = require("../controller/designController");

const router = express.Router();

router.post("/add", addDesign);
router.get("/", showDesigns);
router.get("/design/:id", showDesign);
router.put("/:id", updateDesign);
router.delete("/:id", deleteDesign);

module.exports = router;
