const express = require("express")
const app = express();
const mongoose = require("mongoose")
require("dotenv").config();
const bodyParser = require('body-parser')
const database = require('./lib/db')

// - Purpose: Parses incoming requests with URL-encoded payloads (like form submissions)
app.use(express.urlencoded({ extended: true }));
// - Purpose: Parses incoming requests with JSON payloads.
app.use(express.json());

const PORT = process.env.PORT || 3000

app.get("/", (req, res) => {
    res.send("Welcome to new world")
})

// connect to database
database.connectDB();

app.listen(PORT, async () => {
    console.log(`Server running on PORT ${PORT}`);
})