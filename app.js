const express = require("express");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Middleware to parse JSON
app.use(express.json());


app.use("/tasks", taskRoutes);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong"
  });
});

module.exports = app;
