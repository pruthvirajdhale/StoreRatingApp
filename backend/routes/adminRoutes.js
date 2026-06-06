const express = require("express");
const router = express.Router();

const {
    getDashboard,
    getAllUsers,
    addStore
} = require("../controllers/adminController");

router.get("/dashboard", getDashboard);
router.get("/users",getAllUsers);
router.post("/stores", addStore);
module.exports = router;