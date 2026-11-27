const mongoose = require('mongoose');

const { Schema } = mongoose;

const carSchema = new Schema(
    {
        brand: {
            type: String,
            required: true,
        },
        model: {
            type: String,
            required: true,
        },
        year: {
            type: Number,
            required: true,
        },
        color: {
            type: String,
            default: 'white',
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
        },
        logo: {
            type: String,
            default: 'unknown_car.png',
        },
        typeId: Schema.Types.ObjectId,
    },
    { timestamps: true, versionKey: false },
);

const Car = mongoose.model('Car', carSchema);

module.exports = Car;
