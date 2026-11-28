const yup = require('yup');

module.exports = yup
    .object()
    .shape({
        brand: yup
            .string('The brand field must be a string!')
            .trim()
            .min(2, 'The brand field must contain at least 2 characters!')
            .max(64, 'The brand field must contain at most 64 characters!')
            .required('The brand field is required!'),
        model: yup
            .string('The model field must be a string!')
            .trim()
            .min(2, 'The model field must contain at least 2 characters!')
            .max(64, 'The model field must contain at most 64 characters!')
            .required('The model field is required!'),
        year: yup
            .number('The year field must be a number!')
            .integer('The year field must be an integer!')
            .min(1886, 'The year field must be at least 1886!')
            .required('The year field is required!'),
        color: yup
            .string('The color field must be a string!')
            .trim()
            .min(3, 'The color field must contain at least 3 characters!')
            .max(64, 'The color field must contain at most 64 characters!')
            .required('The color field is required!'),
        engine_type: yup
            .string('The engine_type field must be a string!')
            .trim()
            .required('The engine_type field is required!'),
        bodywork_type: yup
            .string('The bodywork_type field must be a string!')
            .trim()
            .required('The bodywork_type field is required!'),
        gear_type: yup
            .string('The gear_type field must be a string!')
            .trim()
            .required('The gear_type field is required!'),
        new: yup.boolean('The new field must be a boolean!'),
        logo: yup.string('The logo field must be a string!'),
        typeId: yup
            .string('The typeId field must be a string!')
            .trim()
            .required('The typeId field is required!'),
    })
    .strict(true);
