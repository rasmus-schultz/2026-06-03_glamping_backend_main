const mongoose = require("mongoose");

// FORKLAR: Hvad er et "schema", og hvad bruger vi det til?
/*
Et skema er noget i mongoose som der kan bruges i MongoDB.
Du bruger den til at oprette keys med fastlåste navne, og beskrive hvilken type data hver value skal have.
*/
const activitySchema = new mongoose.Schema(
    {
        // FORKLAR: Hvad betyder det, at hvert felt har en type (fx String)?
        /*
        Typen høre til den value hver key har.
        Det er den type data som value'en skal være.
        String betyder, at den skal gemme en string value.
        Det er for at man ikke har 2 objekter hvor den ene opbevare en string under en key, og den anden opbevare et nummer under samme key.
        */
        title: String,
        description: String,
        date: String,
        time: String,
        image: String,
    },
    {
        // FORKLAR: Hvad gør "timestamps: true"?
        /* Opretter automatisk en "createdAt" og "updatedAt" key til dine objekter. */
        timestamps: true,
    }
);

// FORKLAR: Hvad laver mongoose.model(), og hvorfor eksporterer vi den?
/*
Det har noget at gøre med at omdanne vores skema til et MongoDB dokument.
Men jeg er ikke sikker på hvordan MongoDB virker.
*/
module.exports = mongoose.model("Activity", activitySchema);
