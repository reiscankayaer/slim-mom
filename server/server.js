require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const app = require('./app');

const { DB_URI, PORT = 3001 } = process.env;

const start = async () => {
  if (!DB_URI) throw new Error('DB_URI is missing. Copy .env.template to .env and fill it in.');
  await mongoose.connect(DB_URI);
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
};

start().catch(error => {
  console.error(error.message);
  process.exit(1);
});
