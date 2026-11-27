const mongoose = require('mongoose');

const { Schema } = mongoose;

const typeSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true,
        },
    },
    { timestamps: true, versionKey: false },
);

const Type = mongoose.model('Type', typeSchema);

module.exports = Type;
