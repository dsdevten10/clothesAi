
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