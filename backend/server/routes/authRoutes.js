
require("dotenv").config();

const express = require("express"); 
const router = express.Router(); 
const authController = require("../controllers/authController"); 
const authMiddleware = require("../middleware/middleware"); 

router.post("/signup", authController.signup); 

router.post("/login", authController.login); 

router.get("/me", authMiddleware, (req, res) => { // solo dopo il login 
  res.json({ user: req.user });
});


module.exports = router; 