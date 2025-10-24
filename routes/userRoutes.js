const express = require("express");
const router = express.Router();
const validate = require("../middlewares/authTokenHandler");
const controllers = require("../controllers/userControllers");

router.post("/register", controllers.registerUser);
router.post("/login", controllers.loginUser);
router.get("/current", validate, controllers.currentUser);

module.exports = router;
