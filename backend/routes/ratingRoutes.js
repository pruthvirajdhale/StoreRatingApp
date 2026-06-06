const express = require("express");
const router = express.Router();

const {
  addRating,
  updateRating
} = require("../controllers/ratingController");

router.post("/", addRating);
router.put("/:id", updateRating);

module.exports = router;