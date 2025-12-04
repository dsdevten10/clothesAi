/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.alterTable("clothes", (table) => {
        table.integer("items").notNullable().defaultTo(0); 
    }); 
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema.alterTable("clothes", (table)=> {
        table.dropColumn("items"); 
    })
  
};
