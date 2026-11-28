const mongoose = require('mongoose');

const { Schema } = mongoose;

const carSchema = new Schema(
    {
        brand: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 64,
        },
        model: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 64,
        },
        year: {
            type: Number,
            required: true,
            min: 1886,
            max: new Date().getFullYear(),
            validate: {
                validator: Number.isInteger,
                message: 'Year must be an integer',
            },
        },
        color: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 64,
        },
        engine_type: {
            type: String,
            required: true,
        },
        bodywork_type: {
            type: String,
            required: true,
        },
        gear_type: {
            type: String,
            required: true,
        },
        new: {
            type: Boolean,
            default: true,
        },
        logo: {
            type: String,
        },
        typeId: {
            type: Schema.Types.ObjectId,
            ref: 'Type',
            required: true,
        },
    },
    { timestamps: true, versionKey: false },
);

const Car = mongoose.model('Car', carSchema);

module.exports = Car;
