const express = require("express");
const router = express.Router();

let tasks = [
  {
    id: 1,
    title: "Complete Internship Task",
    description: "Finish Task Manager Project",
    status: "Pending"
  }
];

router.get("/", (req, res) => {
  res.json(tasks);
});

router.post("/", (req, res) => {
  tasks.push(req.body);
  res.json({ message: "Task Added" });
});

module.exports = router;