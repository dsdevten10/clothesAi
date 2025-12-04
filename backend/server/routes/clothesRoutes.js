

const express = require("express"); 
const router = express.Router(); 
const controller = require("../controllers/clothesController"); 

router.get("/", controller.getAllClothes); 
router.put("/:id", controller.updateClothesItems); 

module.exports = router; 