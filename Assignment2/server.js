const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname)); // serve HTML

// MongoDB connection (offline/local)
mongoose.connect('mongodb://127.0.0.1:27017/eventDB');

// Schema
const Participant = mongoose.model('Participant', {
  name: String,
  email: String,
  event: String
});

// ADD participant
app.post('/register', async (req, res) => {
  const p = new Participant(req.body);
  await p.save();
  res.send("Registered Successfully");
});

// GET participants
app.get('/participants', async (req, res) => {
  const data = await Participant.find();
  res.json(data);
});

app.listen(3000, () => console.log("Server running on 3000"));