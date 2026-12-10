const express = require('express');
const mongoose = require('mongoose');
const app = express();
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/StudentData';
// read html form data
app.use(express.urlencoded({ extended: true }));
//create student schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: String,
    branch: String
});
//create student model
const Student = mongoose.model('Student', studentSchema);
//display html form
const path = require('path');
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
//store student data in mongoDb
app.post('/addstudent', async(req, res) => {
    const student = new Student({
        name: req.body.name,
        email: req.body.email,
        rollno: req.body.rollno,
        branch: req.body.branch
    });await student.save();
    res.send('Student data saved successfully');
});
//start server
async function startServer() {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
    app.listen(3000, () => {
        console.log('Server started on port 3000');
    });
}

startServer().catch(err => {
    console.error('Failed to connect to MongoDB:', err);
    process.exitCode = 1;
});