const { MulterError } = require('multer');
const { ValidationError: ValidationErrorYup } = require('yup');
const mongoose = require('mongoose');
const { MongoServerError } = require('mongodb');

module.exports.multerErrorHandler = (err, req, res, next) => {
    if (err instanceof MulterError) {
        return res.status(400).send({
            error: err.message,
        });
    }
    next(err);
};

module.exports.validationErrorHandlerYup = (err, req, res, next) => {
    if (err instanceof ValidationErrorYup) {
        return res.status(422).send({
            errors: [{ title: 'Validation yup error', details: err.errors }],
        });
    }
    next(err);
};

module.exports.dbErrorHandler = (err, req, res, next) => {
    if (err instanceof mongoose.Error.ValidationError) {
        const messages = Object.values(err.errors).map((error) => error.message);
        return res.status(422).send({
            errors: [{ title: 'Validation mongoose error', details: messages }],
        });
    }
    if (err instanceof mongoose.MongooseError) {
        return res.status(500).send({
            errors: [{ title: 'Mongoose error', details: [err.message] }],
        });
    }
    if (err instanceof MongoServerError) {
        return res.status(500).send({
            errors: [{ title: 'Database error', details: [err.message] }],
        });
    }
    next(err);
};

module.exports.errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return;
    }

    const status = err.status || 500;
    const message = err.message || 'Server Error';

    res.status(status).send([{ status, message }]);
};
