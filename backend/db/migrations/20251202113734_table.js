/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

exports.up = function(knex) {
    return knex.schema.createTable("clothes", (table)=> { //✔️ Dentro la migration hai definito la tabella
        table.increments("id").primary(); // Id autoincrementante
        table.string("name").primary(); // nome del vestito
        table.float("price").notNullable(); // prezzo 
        table.string("image").notNullable(); // percorso o URL dell immagine 
    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema.dropTable("clothes"); 
  
};

//SCHEMA BUILDER 
// questo file crea la tabella sul database 
//npx knex migrate:make create_clothes_table
//La migration è un file che crea la struttura del database.


//❓ Cosa fa il comando knex migrate:latest?
//👉 Crea fisicamente le tabelle dentro il database.