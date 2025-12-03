
npm run dev

node -v

npm install -g create-vite
npm create vite@latest my-react-app -- --template react
npm install
npm i react@latest react-dom@latest 

npm install react-router-dom





-------
backend installing node.js
installing express 

---------
## npx knex migrate:make create_clothes_table
Questo creerà automaticamente un file dentro db/migrations/.

## npx knex migrate:latest
comando che crea fisicamente le tabelle dentro il DB >> La tabella clothes con le colonne che hai definito.

## npx knex seed:run
Questo popolerà la tabella con i dati che abbiamo definito. >> si puo vedere su SQLiteStudio 

## npx knex seed:make clothes_seed
modifico i dati all interno del file clothes_seeds - perche voglio che siano quelli ad essere inseriti nella table clothes del tabased sqlite3

## npx knex seed:run
comando che inserisce i dati dentro la tabella 

i can see the DB set in SQLiteStudio

## git commit set up backend database migration , seeding 

------------------------------------

npm i cors express 
1) creazione del file server.js dove all interno ci faccio partire il framework express.js 
documentazione ufficiale 

2) creazione del file clothes.js , router interagisce con la 




---------------
fronend fetching data 
npm install axios 

putting the images in a static syle in the back end 
http://localhost:8080/api/clothes
>> show the json with all the data took from the database 


problem fetching pictures solved - the browser was blocking fetching the datas

------------ 3 December 2025 
creazione pagina signin form 
## provo a fare l autenticazione 



## What I have done so far? --------------------------STAND UP 3 DECEMBER 2025 
## frontend 
vite react for the frontend , axios for the API 

## backend 
node.js backend , express cors 

## backend logic 
server express json, Api interact api frontend , routes 
express router routes > controller > knex > database 
datas return to the front end 

# database 
database sqlite 
migration and seed using knex 


## blockers? 
 Chrome's Opaque Response Blocking (ORB) mechanism 
 >> header setting static image like .png saying to the fronend what he is receiving 

 ## next? 
 for now so good so far 
 next step JTW authentication process 
 business signin page > loginpage > dashboard 

 -------------------
 today JWT authentication >> creation page dashboard >> crud to the database add , delete , update 

1) creazione nuova tabella database business 
 npx knex migrate:make userBusiness
npx knex migrate:latest --env development
# result > tabella business creata 


## LEZIONE 2 — Endpoint di Registrazione (SignUp Business)
installed bcrypt , jsonwebtoken
controllo duplicati knex DB user pass 

server.js creation use rpute to routes >> 
routes: authRoutes.js POST 
tested on POSTMAN it work !! 

🟣 LEZIONE 3 — Endpoint di Login (SignIn Business)

npm i dotenv

salvo nel database la password criptata grazie a bcrypt, mai si salva la pass originale del DB 

-------------
test postman 
post 
## router.post("http://localhost:8080/auth/signup", authController.signup); 

{
    "email": "test@example.com",
    "phone": "+393401112233",
    "password": "Password123!",
    "business_name": "My Shop"
}
## is working saving the hash properly
{
    "message": "User created successfully"
}

## 

to do 
🟡 LEZIONE 4 — Middleware di Protezione JWT

creazione del middleware 



🟩 LEZIONE 5 — Connessione Frontend → Backend
🟨 LEZIONE 6 — Creazione Pagina Protetta in React
🟩 LEZIONE 7 — Test + Debug come un vero Developer


ERRORI 
obj blocker immagini static >> solved passando un header e dicendogli che tipo di file png 

non riuscivo a usare post postaman , devi riavviare il server ogni volta 


