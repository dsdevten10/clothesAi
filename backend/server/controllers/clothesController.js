const knex = require("knex")(require("../../knexfile").development); 


exports.getAllClothes = async (req , res) => {
    try {
        const data = await knex("clothes").select("*"); 
        res.json(data); 
    } catch (error) {
        res.status(500).json({error: "Database error", details: error}); 
    }
}; 

exports.updateClothesItems = async (req, res) => {
  try {
    const { items } = req.body;
    const { id } = req.params;

    await knex("clothes").where({ id }).update({ items });

    res.json({ success: true, id, items });
  } catch (error) {
    res.status(500).json({ error: "Database update error", details: error });
  }
};


// savedata 
// on table business >> dati non devono essere uguali >> res json back << controller << route << server << frontend 