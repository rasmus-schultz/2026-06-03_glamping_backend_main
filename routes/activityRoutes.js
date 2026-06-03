const express = require("express");

// FORKLAR: Hvad er en express.Router(), og hvorfor laver vi en?
/*
express.router tillader dig at eksportere dine routes fra forskellige filer, ifølge geeksforgeeks.org
*/
const router = express.Router();

// FORKLAR: Hvad sker der her? Hvor kommer disse funktioner fra?
/* Funktionerne importeres fra activityHandler.js */
const {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
} = require("../handlers/activityHandler");

// FORKLAR: Hvad er forskellen på get, post, put og delete?
/* get henter et data objekt, post opretter et ny objekt, put ændre et objekt, delete fjerner et objekt*/
router.get("/activities", getAllActivities);
// FORKLAR: Hvad betyder ":id" i adressen herunder?
/* kan ikke finde info på det online, men jeg tænker at det måske kan svare til at være en placeholder der bare fortæller routeren, at der kræves et id for at køre funktionen*/
router.get("/activity/:id", getActivityById);
router.post("/activity", createActivity);
router.put("/activity/:id", updateActivity);
router.delete("/activity/:id", deleteActivity);

// Vi eksporterer routeren, så server.js kan bruge den.
module.exports = router;
