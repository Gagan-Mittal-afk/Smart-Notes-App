//handles api's for crud operation on notes 
//connects frontend to data base 

const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// CREATE
router.post("/add", async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.json(note);
});

// READ
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updatedNote = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedNote);
});

module.exports = router;