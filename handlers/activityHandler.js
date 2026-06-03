// FORKLAR: Hvorfor importerer vi Activity-modellen her?
/* fordi vi skal bruge skemaet, som eksistere i filen */
const Activity = require('../models/Activity')

async function getAllActivities(req, res) {
    // FORKLAR: Hvad gør Activity.find(), og hvorfor står der "await" foran?
    /*
    find() funktionen bruges til at finde den første value i et array som kan passerer den test, der er i paranteserne.
    Der er dog ikke inkluderet en test i parenteserne, så efter dokumentation og test (w3schools) burde den ikke retunere noget.
    Jeg ved ikke hvorfor en find() med await skal bruges her, og jeg ved ikke hvordan jeg kan finde den information.
    */
    const activities = await Activity.find();
    // FORKLAR: Hvad gør res.json()?
    /*
    json() retunere et resultat i JSON format
    (https://developer.mozilla.org/en-US/docs/Web/API/Response/json)
    */
    res.json(activities);
}

async function getActivityById(req, res) {
    // FORKLAR: Hvad er req.params, og hvad henter vi ud her?
    /*
    Da jeg ikke ved hvad input dataen er, er det svært at sige hvad req.params.id betyder.
    Men jeg vil gå ud fra at "params" er det data objekt vi modtager, hvor vi så har en "id" key. (JSON format)
    */
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør Activity.findById()?
        /*
        findById er en metode i Mongoose, som bruges til at finde et "dokument" (tænker at det er data-objekt) der har en "_id" key, der passer til parameterne i funktionen 
        (https://www.geeksforgeeks.org/mongodb/mongoose-findbyid-function/)
        */
        const activity = await Activity.findById(id);

        // FORKLAR: Hvad tjekker vi her, og hvad betyder status 404?
        /* Hvis "activity" er null, retuner en status med fejlkoden "404" og en fejl besked.
        Fejkoden 404 (Not Found) betyder, at den data du leder efter ikke eksistere. */
        if (!activity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage, hvis aktiviteten blev fundet?
        /*
        send aktiviteten i JSON format
        */
        res.json(activity);
    } catch (error) {
        // FORKLAR: Hvornår havner vi i catch, og hvad betyder status 400?
        /*
        Vi havner i catch, hvis der opstår en fejl i try, såsom at "req.params.id" ikke eksistere, og derfor ikke kan bruges i findById
        HTTP 400 (Bad Request) betyder at der er noget galt med din request, såsom at dataen er inkorrekt eller korrupt.
        Hvis dataen er korrekt, men du ikke modtager en response, er det en 404 fejl i stedet.
        400 = fejl i request
        404 = tom response
        */
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function createActivity(req, res) {
    // FORKLAR: Hvad gør Activity.create(), og hvor kommer req.body fra?
    /*
    create() er en Mongoose metode, som opretter et dokument til MongoDB med dine params
    */
    const newActivity = await Activity.create({
        title: req.body.title,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        image: req.body.image,
    });

    // FORKLAR: Hvad betyder status 201?
    /*
    HTTP 201 betyder, at response var succesfuld og en ny ressource er blevet skabt
    */
    res.status(201).json(newActivity);
}

async function updateActivity(req, res) {
    // FORKLAR: Hvorfor har vi brug for id'et her?
    /*
    id'et bruges i findByIdAndUpdate metoden
    */
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør findByIdAndUpdate(), og hvad betyder { new: true }?
        /*
        (https://www.geeksforgeeks.org/mongodb/mongoose-findbyidandupdate-function/)
        I stedet for bare findById, som retunere et dokument baseret på ID, så redigere denne metode et dokument som har det ID, vi bruger i parameterne.
        Metoden retunere også det dokument, den har fundet, ligesom findById gør.
        "new: true" betyder, at det dokument den retunere, er den nye version med vores ændringer, istedet for den originale version af dokumentet.
        */
        const updatedActivity = await Activity.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                description: req.body.description,
                date: req.body.date,
                time: req.body.time,
                image: req.body.image,
            },
            { new: true }
        );

        // FORKLAR: Hvad sker der her, hvis der ikke findes en aktivitet med det id?
        /*
        Hvis der ikke findes en aktivitet med id'et, retuneres en 404 fejlkode.
        */
        if (!updatedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage til sidst?
        /*
        den opdaterede aktivitet i JSON format
        */
        res.json(updatedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function deleteActivity(req, res) {
    // FORKLAR: Hvorfor har vi brug for id'et her?
    /* det bruges i findByIdAndDelte */
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør findByIdAndDelete()?
        /*
        samme metode som findbyid, bortset fra at den automatisk sletter det dokument, den finder 
        det slettede dokument retuneres som en variable; på den måde kan man tjekke om den overhovedet fandtes, eller se hvad dataen var
        */
        const deletedActivity = await Activity.findByIdAndDelete(id);

        // FORKLAR: Hvad sker der her, hvis der ikke findes en aktivitet med det id?
        /* retuner HTTP 404 */
        if (!deletedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage, når aktiviteten er slettet?
        /*
        den slettede aktivitet i JSON format
        */
        res.json(deletedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

// FORKLAR: Hvorfor eksporterer vi alle funktionerne her?
/* så de kan bruges i activityRoutes.js */
module.exports = {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity,
};
