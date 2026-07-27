const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());

// 🔥 serve HTML files
app.use(express.static(__dirname));

// MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB');

// schema
const Student = mongoose.model('Student', {
  name: String,
  roll: Number,
  branch: String
});

// routes
app.post('/add', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Saved");
});

app.get('/students', async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

app.listen(3000, () => console.log("Server running"));