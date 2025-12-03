
const knex = require('knex')(require("../../knexfile").development)
const bcrypt = require("bcrypt"); 
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
    const { email, phone, password, business_name } = req.body;

    try {
        // 1) controllo duplicati
        const existingUser = await knex("business")
            .where("email", email)
            .orWhere("phone", phone)
            .first();

        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        // 2) hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3) salva nel database
        await knex("business").insert({
            email,
            phone,
            password_hash: hashedPassword,
            business_name
        });

        return res.json({ message: "User created successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: "Server error",
            details: error
        });
    }
};

//LOGIN BUSINESS 

exports.login = async (req, res) => {
    const {email, password} = req.body; 

    try {
        // 1 controllo se l utente esiste 
        const user = await knex("business")
            .where("email", email)
            .first(); 

            if(!user){
                return res.status(400).json({error: "Invalid credentials"})
            }

            //2 confronto password
            const isMatch = await bcrypt.compare(password, user.password_hash); 

            if(!isMatch){
                return res.status(400).json({error: "Invalid credentials"}); 
            }

            console.log(process.env.JWT_SECRET)
            //3 GENERIAMO IL TOKEN

            const token = jwt.sign(
                {id: user.id, email: user.email}, 
                process.env.JWT_SECRET, 
                {expiresIn: "7d"}
            ); 


            return res.json({
                message: "Login successful", 
                token, 
                user: {
                    id: user.id, 
                    email: user.email, 
                    business_name: user.business_name
                }
            }); 

    } catch (error) {
        console.log(error); 
        return res.status(500).json({error: "Server error"}); 
    }
}

