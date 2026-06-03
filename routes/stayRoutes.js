const express = require("express");
const router = express.Router();

const name = "stay";

const { getAllDocs, getDocById, createDoc, updateDoc, deleteDoc } = require(
  `../handlers/${name}Handler`,
);

router.get(`/${name}s`, getAllDocs);
router.get(`/${name}/:id`, getDocById);
router.post(`/${name}`, createDoc);
router.put(`/${name}/:id`, updateDoc);
router.delete(`/${name}/:id`, deleteDoc);

module.exports = router;
