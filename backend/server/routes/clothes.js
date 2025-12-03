
require("dotenv").config();

const express = require("express"); 
const router = express.Router(); 
const controller = require("../controllers/clothesController"); 

router.get("/", controller.getAllClothes); 

module.exports = router; 