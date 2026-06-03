const path = require("path");
// FORKLAR: Hvad gør dotenv, og hvorfor skal det stå allerøverst i filen?
/*
Som jeg forstår, er dotenv en npm pakke som indlæser variabler fra en ".env" fil i roden af projektet.
I dette tilfælde bruger vi .env filen til at opbevare vores MongoDB server link.
Jeg tænker at vi bruger .env filer istedet for variabler, for at folk kan ændre dem uden at redigere i JavaScript filer.
Et bonus er også, at variablerne kan bruges af flere scripts, så længe de importeres fra .env filen.

Man skal referere til .env filen før man kan gøre brug af den.
Derfor er det bedst at lave referencen så tidligt som muligt.
*/
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");

// FORKLAR: Hvad er "server" her, og hvad bruger vi "port" til?
/* 
"express" er også en node.js npm installation.
expressjs.com siden gør ikke et godt arbejde i at beskrive hvad express er; bare at det er flexibelt og giver mange features.
geeksforgeeks.org beskriver at Express.js giver dig en API til routing.
Jeg tænker at det måske bare er en mere moderne og lettere måde at bruge en node.js server.

Så vi benytter "express()" som vores server (hvilket også bliver kaldt en app, men vi benytter den som en server).
En server har altid en port.
Nu er vi jo helt nye til at arbejde med servere, så jeg er ikke en ekspert i hvordan de virker, men en port ser ud til at fungere som et ID til en bestemt server.
Det er et unikt nummer som sikre sig at din enhed kan skelne mellem forskellige servere.
*/
const server = express();
const port = 3042;

// FORKLAR: Hvorfor kalder vi connectDatabase()?
/* 
"connectDatabase" const variablet svare til at være "connectDatabase" funktionen der eksporteres fra database.js i roden.
Funktionen "connectDatabase" fra database.js køres, fordi det er den der opretter forbindelse til MongoDB.
 */
const connectDatabase = require("./database");
connectDatabase();

// FORKLAR: Hvad er cors, og hvorfor har vi brug for det?
/* 
CORS (Cross-Origin Resource Sharing) bliver brugt til at tillade os at dele ressourcer mellem flere applikationer.
I nogle tilfælde kan denne deling blive blokeret af sikkerhedsgrunde, så CORS kan hjælpe med at tillade det.
Vi bruger CORS på vores server for at give den tilladelser til at dele ressourcer, så vi er sikre på at vi ikke mister data når vi sender mellem MongoDB, backend, og frontend.
*/
const cors = require("cors");
server.use(cors());

// FORKLAR: Hvad gør express.json()?
/*
express.json er en indbygget funktion i ExpressJS, hvilket tillader express at forstå json data.
Vi fortæller vores express server at det data vi vil sende, er i json format.
Uden dette (som jeg fandt ud af sidste gang) vil vores server ikke kunne læse json input.
*/
server.use(express.json());

let activityRoutes = require("./routes/activityRoutes");

// FORKLAR: Hvad betyder det, at vi "bruger" (server.use) vores activityRoutes?
/*
Mit bedste bud er, at serveren skal køre den funktionalitet, som activityRouter.js indeholder.
*/
server.use(activityRoutes);

/* ROUTES */

let stayRoutes = require(`./routes/stayRoutes`);
server.use(stayRoutes);

let reviewRoutes = require(`./routes/reviewRoutes`);
server.use(reviewRoutes);

// OPGAVE: stays og reviews ligger stadig her i server.js.
// Det er DEM, I skal flytte ud i models/, handlers/ og routes/ —
// præcis som activities er gjort. Slet dem herfra, når I er færdige.

server.listen(port, () => {
  console.log(`Serveren kører på http://localhost:${port}`);
});
