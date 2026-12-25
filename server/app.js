const cors = require('cors');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/swagger.json');
const errorHandler = require('./middlewares/error-handler');
const notFound = require('./middlewares/not-found');
const authRouter = require('./routes/auth');
const caloriesRouter = require('./routes/calories');
const productsRouter = require('./routes/products');
const diaryRouter = require('./routes/diary');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/auth', authRouter);
app.use('/api/calories', caloriesRouter);
app.use('/api/products', productsRouter);
app.use('/api/diary', diaryRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
