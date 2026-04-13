//sets up and run backend server 
//connects to mongo and defines api and handles req from frontend
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/notesDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// IMPORT ROUTES (ADD THIS)
const noteRoutes = require("./routes/noteRoutes");

// Test route
app.get("/", (req, res) => {
  res.send("API Working ");
});

// USE ROUTES (ADD THIS)
app.use("/api/notes", noteRoutes);

// Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});