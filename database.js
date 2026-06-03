// FORKLAR: Hvad er mongoose, og hvorfor bruger vi det?
/*
mongoose er en npm installation, som gør det lettere at kommunikere med MongoDB.
*/
const mongoose = require("mongoose")

async function connectDatabase() {
    try {
        // FORKLAR: Hvad gør mongoose.connect(), og hvorfor står der "await" foran?
        /*
        mongoose skaber forbindelse til MongoDB via det URL vi har inde i .env
        await fortæller koden at den skal vente på at connect() funktionen er færdig, før koden må gå videre
        */
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Forbundet til MongoDB!")
    } catch (error) {
        // FORKLAR: Hvad er en try/catch, og hvad sker der her, hvis forbindelsen fejler?
        /*
        En try/catch prøver (try) at køre noget kode.
        Hvis der opstår en fejl i koden, så køre den det, der står inde i catch, i stedet for at stoppe hele JS filen.
        I vores catch køre vi en console error som beskriver fejlen.
        En console error er det samme som en console log, men i rød highlight tekst, på samme måde som en rigtig fejl bliver printet.
        Da en catch kun køre hvis der opstår fejl, har den en indbygget variable til "error" (kan kaldes hvad som helst), så man kan bruge fejl-beskeden til noget.
        */
        console.error("Kunne ikke oprette forbindelse til MongoDB..", error.message)
    }
}

// FORKLAR: Hvorfor skal vi "module.exports" funktionen?
/*
Det er node.js metoden for at eksportere funktioner og/eller variabler.
Denne JS fil skal tænkes som et modul, og module.exports siger hvad modulet skal eksportere.
connectDatabase funktionen eksporteres af modulet, da det er den funktion server.js skal bruge.
*/
module.exports = connectDatabase
