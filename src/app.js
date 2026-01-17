// require the express module
const express = require("express");
// create an express application
const app = express();
// middleware to parse JSON bodies
app.use(express.json());
// import user routes
const userRoutes = require("./routers/route");
// const seatRoutes = require("./routers/route");

// define a simple route
app.use("/api/v1/users", userRoutes);

// get the seat availability route
// app.use("/api/v1/seatavailability", seatRoutes);

// export the app module for use in other files

module.exports = app;
