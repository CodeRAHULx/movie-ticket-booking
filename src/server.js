// require the dotenv module to load environment variables first
require("dotenv").config();
// require the app module
const app = require("./app");
// require the database connection module
const connectDB = require("./config/db");

// define the port from environment variables or default to 3000
const PORT = process.env.PORT || 3000;

// start the server and listen on the defined port

(async () => {
  // connect to the database before starting the server
  try {
    await connectDB();
    // start the server
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT} 🚀`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
})();
