// framework che permette di lavorare all interno di node.js 
require("dotenv").config();


const express = require('express'); 
const cors = require("cors")
const path = require("path");
const clothesRoutes = require("./routes/clothesRoutes")
const authRoutes = require("./routes/authRoutes")

const app = express();

//CORS 
app.use(cors()); 
app.use(express.json()); 

// fix orb il browser mi sta bloccando le immagini 
app.use((req, res, next)=> {
        res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
})

// ROUTES 
app.use("/api/clothes", clothesRoutes); // ora punta al file corretto 
app.use("/auth", authRoutes); 
//app.use("/stripe", stripeRoute)

//route per le immagini statiche 
app.use(
    "/public",
    express.static(path.join(__dirname, "../public"), {
        setHeaders: (res, filePath) => {
            if (filePath.endsWith(".png")) {
                res.setHeader("Content-Type", "image/png");
            }
            if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) {
                res.setHeader("Content-Type", "image/jpeg");
            }
        }
    })
);

//START THE SERVER
const PORT = 8080; 
app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`)
})