/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable("business", function(table) {

    table.increments("id").primary();                   // ID auto-increment
    table.string("email").unique().nullable();          // email unica
    table.string("phone").unique().nullable();          // telefono unico
    table.string("password_hash").notNullable();        // password hashata
    table.string("business_name").nullable();           // nome attività
    table.timestamp("created_at").defaultTo(knex.fn.now()); // data creazione

  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable("business");
};
