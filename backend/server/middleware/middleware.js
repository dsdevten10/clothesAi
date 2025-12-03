const jwt = require('jsonwebtoken');

// req arriva dal fronend >> server >> middleware >> route >> controller >> knex >> database  (prima di arrivare al controller) 
//req, res , next 
module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) { // se non ce l hai non sei autenticato bearer
    return res.status(401).json({ error: "Token mancante o malformato" });
  }

  const token = authHeader.split(" ")[1]; // header bearer - e poi il token , scarta il bearer
  // che tipo di autenticazione fai 

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // decoficca 
    req.user = decoded;          // <- user.id e user.email ora disponibili user.id user.email
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token non valido" });
  }
};
