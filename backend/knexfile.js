// serve per configurare il database che il tuo backend usera tramite knex 
// tutte le info del dabase 

module.exports = {
    development: {
        client: "sqlite3", // usa questo DB 
        connection: {
            filename: "./db/dev.sqlite3"
        },
        useNullAsDefault: true,
        migrations:{
            directory: "./db/migrations"
        },
        seeds:{
            directory: "./db/seeds"
        }
    }
}; 
//👉 È il file di configurazione che dice a Knex come e dove lavorare.