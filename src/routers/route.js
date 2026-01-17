const express = require("express");
const router = express.Router();

const userController = require("../controller/authcontroller");
const { auth } = require("../middlewares/authMiddleware");

router.post("/signup", userController.signup);
router.post("/login", userController.login);

router.get("/seatavailability", auth, userController.getSeatAvailability);

module.exports = router;
