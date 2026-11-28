const express = require('express');
const cors = require('cors');

const router = require('./routers');
const {
    errorHandlers: { multerErrorHandler, validationErrorHandlerYup, errorHandler },
} = require('./middlewares');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', router);
app.use(multerErrorHandler, validationErrorHandlerYup, errorHandler);

module.exports = app;
