const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb+srv://sukunadevilking000_db_user:3T17BGiB8biiygMU@dashboard0.fmttfon.mongodb.net/?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    sid: String,
    cls: String,
    course: String,
    time: String
});

const Student = mongoose.model('Student', studentSchema);

// ROUTES

// GET all students
app.get('/students', async (req, res) => {
    const data = await Student.find().sort({_id:-1});
    res.json(data);
});

// ADD student
app.post('/students', async (req, res) => {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json(newStudent);
});

// DELETE student
app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// UPDATE student
app.put('/students/:id', async (req, res) => {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// DELETE ALL
app.delete('/students', async (req, res) => {
    await Student.deleteMany({});
    res.json({ message: "All deleted" });
});

// Start server
app.listen(process.env.PORT || 5000, function () {
    console.log("Server running...");
});
