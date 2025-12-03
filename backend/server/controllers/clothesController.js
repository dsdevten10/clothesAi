const knex = require("knex")(require("../../knexfile").development); 
require("dotenv").config();


exports.getAllClothes = async (req , res) => {
    try {
        const data = await knex("clothes").select("*"); 
        res.json(data); 
    } catch (error) {
        res.status(500).json({error: "Database error", details: error}); 
    }
}; 

// savedata 
// on table business >> dati non devono essere uguali >> res json back << controller << route << server << frontend 