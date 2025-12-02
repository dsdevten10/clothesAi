const knex = require("knex")(require("../../knexfile").development); 

exports.getAllClothes = async (req , res) => {
    try {
        const data = await knex("clothes").select("*"); 
        res.json(data); 
    } catch (error) {
        res.status(500).json({error: "Database error", details: error}); 
    }
}; 