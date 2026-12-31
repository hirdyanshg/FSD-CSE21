const { connect } = require('../lib/database');
const createApp = require('./app');

async function start() {
  const { client, db } = await connect();
  const app = createApp(db.collection('students'));
  const server = app.listen(3009, '127.0.0.1', () => {
    console.log('Students API at http://127.0.0.1:3009/students');
  });
  const stop = () => server.close(() => client.close());
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  server.on('error', error => {
    console.error(error.message);
    process.exitCode = 1;
    client.close();
  });
}

start().catch(error => { console.error(error.message); process.exitCode = 1; });