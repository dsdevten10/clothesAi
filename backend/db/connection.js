const knex = require("knex"); // importo libreria - comuncazione con DB 
const config = require("../knexfile"); // carica file , dove ci sono tutte le configurazioni dei DB . dev , production

const db = knex(config.development); // connessione col database 

module.exports = db; // CREA CONNESSIONE AL DATABASE 

