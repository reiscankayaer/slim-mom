require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const app = require('./app');

const { DB_URI, JWT_SECRET, PORT = 3001 } = process.env;

const start = async () => {
  if (!DB_URI) throw new Error('DB_URI is missing. Copy .env.template to .env and fill it in.');
  if (!JWT_SECRET) throw new Error('JWT_SECRET is missing. See the README for how to create one.');
  await mongoose.connect(DB_URI);
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
};

start().catch(error => {
  console.error(error.message);
  process.exit(1);
});
