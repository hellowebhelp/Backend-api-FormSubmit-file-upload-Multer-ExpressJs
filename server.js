const mongoose = require('mongoose');
const express = require("express");
const ConnectDB = require("./src/config/db");
const app = express();
require('dotenv').config(); // npm install dotenv
const cors = require('cors'); 
const path = require('path');

ConnectDB();

 
app.use(cors()); // add this — before routes: npm install cors

// Middleware
app.use(express.json()); // then Express will not automatically read JSON request bodies

// Routes
const submitRoutes = require('./routes/submit');
app.use('/api', submitRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get("/", (req, res) => {
  res.send("Hello from Express.js!");
});

// start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
});


