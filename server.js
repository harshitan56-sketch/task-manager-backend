const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("HOME WORKING");
});

app.get("/api/tasks", (req, res) => {
  res.send("API WORKING HARSHITA");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});

setInterval(() => {
  console.log("Server Alive...");
}, 5000);