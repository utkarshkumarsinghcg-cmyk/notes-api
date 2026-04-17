const express = require("express");
const router = express.Router();
const {
  createNote,
  bulkCreateNotes,
  getAllNotes,
} = require("../controllers/note.controller");

router.post("/", createNote);
router.post("/bulk", bulkCreateNotes);
router.get("/", getAllNotes);

module.exports = router;