const Review = require("../models/Review");

const error_404 = "Anmeldelse blev ikke fundet";

async function getAllDocs(req, res) {
  const docs = await Review.find();

  res.json(docs);
}

async function getDocById(req, res) {
  const id = req.params.id;

  try {
    const doc = await Review.findById(id);

    if (!doc) {
      return res.status(404).json({ error: error_404 });
    }

    res.json(doc);
  } catch (error) {
    res.status(400).json({ error: "Ugyldigt id" });
  }
}

async function createDoc(req, res) {
  const newDoc = await Review.create({
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    time: req.body.time,
    image: req.body.image,
  });

  res.status(201).json(newDoc);
}

async function updateDoc(req, res) {
  const id = req.params.id;

  try {
    const updatedDoc = await Review.findByIdAndUpdate(
      id,
      {
        title: req.body.title,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        image: req.body.image,
      },
      { new: true },
    );

    if (!updatedDoc) {
      return res.status(404).json({ error: error_404 });
    }

    res.json(updatedDoc);
  } catch (error) {
    res.status(400).json({ error: "Ugyldigt id" });
  }
}

async function deleteDoc(req, res) {
  const id = req.params.id;

  try {
    const deletedDoc = await Review.findByIdAndDelete(id);

    if (!deletedDoc) {
      return res.status(404).json({ error: error_404 });
    }

    res.json(deletedDoc);
  } catch (error) {
    res.status(400).json({ error: "Ugyldigt id" });
  }
}

module.exports = {
  getAllDocs,
  getDocById,
  createDoc,
  updateDoc,
  deleteDoc,
};
