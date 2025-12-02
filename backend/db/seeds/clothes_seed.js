/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('clothes').del();

  await knex('clothes').insert([
    { id: 1, name: "tshirt", price: 19.99, image: "/assets/tshirt.png" },
    { id: 2, name: "shirt", price: 29.99, image: "/assets/shirt.png" },
    { id: 3, name: "trousers", price: 39.99, image: "/assets/trousers.png" },
    { id: 4, name: "denim", price: 44.99, image: "/assets/denim.png" },
    { id: 5, name: "jacket", price: 59.99, image: "/assets/jacket.png" },
    { id: 6, name: "hoodie", price: 34.99, image: "/assets/hoodie.png" },
    { id: 7, name: "shoes", price: 69.99, image: "/assets/shoes.png" },
    { id: 8, name: "sccessories", price: 14.99, image: "/assets/accessories.png" }
  ]);
};


// ## npx knex seed:run
// questo file mi permette di inserire i dati nella tabella del database 