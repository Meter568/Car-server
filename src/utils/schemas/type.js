const yup = require('yup');

module.exports = yup
    .object()
    .shape({
        title: yup
            .string('The title field must be string!')
            .trim()
            .min(2, 'The title field must contain at least 2 characters!')
            .max(64, 'The title field must contain at most 64 characters!')
            .required('The title field is required!'),
    })
    .strict(true);
