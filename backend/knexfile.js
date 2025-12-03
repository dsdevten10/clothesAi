// serve per configurare il database che il tuo backend usera tramite knex 
// tutte le info del dabase 
// CREA IL DATABASE IN AUTOMATICO DOPO CHE >> 
require("dotenv").config();

const path = require("path"); 

module.exports = {
    development: {
        client: "sqlite3", // usa questo DB 
        connection: {
            filename: path.join(__dirname, "db", "dev.sqlite3")
        },
        useNullAsDefault: true,
        migrations:{
            directory: path.join(__dirname, "db", "migrations")
        },
        seeds:{
            directory: path.join(__dirname, "db", "seeds")
        }
    }
}; 
//👉 È il file di configurazione che dice a Knex come e dove lavorare.