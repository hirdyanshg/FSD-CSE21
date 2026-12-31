const express = require('express');
const { ObjectId } = require('mongodb');

function validate(req, res, next) {
  const { name, age } = req.body || {};
  if (typeof name !== 'string' || !name.trim() || name.length > 100 ||
      !Number.isInteger(age) || age < 1 || age > 120) {
    return res.status(400).json({ error: 'Provide a name and integer age from 1 to 120' });
  }
  res.locals.student = { name: name.trim(), age };
  next();
}

module.exports = function createApp(students) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.param('id', (req, res, next, id) => {
    if (/^fsd-workshop-08-[0-4]$/.test(id)) res.locals.id = id;
    else if (ObjectId.isValid(id)) res.locals.id = new ObjectId(id);
    else return res.status(400).json({ error: 'Invalid student ID' });
    next();
  });

  app.get('/students', async (req, res) => {
    res.json(await students.find({}).toArray());
  });
  app.post('/students', validate, async (req, res) => {
    const student = res.locals.student;
    const result = await students.insertOne(student);
    res.status(201).json({ ...student, _id: result.insertedId });
  });
  app.put('/students/:id', validate, async (req, res) => {
    const record = await students.findOneAndUpdate(
      { _id: res.locals.id }, { $set: res.locals.student }, { returnDocument: 'after' }
    );
    if (!record) return res.status(404).json({ error: 'Student not found' });
    res.json(record);
  });
  app.delete('/students/:id', async (req, res) => {
    const result = await students.deleteOne({ _id: res.locals.id });
    if (!result.deletedCount) return res.status(404).json({ error: 'Student not found' });
    res.sendStatus(204);
  });
  app.use((error, req, res, next) => {
    if (error.status === 400 || error.status === 413) {
      return res.status(error.status).json({ error: 'Invalid request body' });
    }
    console.error(error.message);
    res.status(500).json({ error: 'Database operation failed' });
  });
  return app;
};