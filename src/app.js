const express = require('express');
const cors = require('cors');

const router = require('./routers');
const {
    errorHandlers: { multerErrorHandler, validationErrorHandlerYup, dbErrorHandler, errorHandler },
} = require('./middlewares');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', router);
app.use(multerErrorHandler, validationErrorHandlerYup, dbErrorHandler, errorHandler);

module.exports = app;
