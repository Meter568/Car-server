const createHttpError = require('http-errors');
const { Type, mongoose } = require('../models');

class TypeController {
    async createType(req, res, next) {
        try {
            const { body } = req;
            const createdType = await Type.create({ ...body });
            if (createdType) {
                res.status(201).send(createdType);
            } else {
                next(createHttpError(404, 'Can not create type'));
            }
        } catch (error) {
            next(error);
        }
    }

    async getAllTypes(req, res, next) {
        try {
            const types = await Type.find({}, { createdAt: 0, updatedAt: 0 });
            if (types.length > 0) {
                res.status(200).send(types);
            } else {
                next(createHttpError(404, 'Any types have not been found'));
            }
        } catch (error) {
            next(error);
        }
    }

    async getTypeById(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            const type = await Type.findById(id, { createdAt: 0, updatedAt: 0 });

            if (type) {
                res.status(200).send(type);
            } else {
                next(createHttpError(404, 'Type has not been found'));
            }
        } catch (error) {
            next(error);
        }
    }

    async patchTypeById(req, res, next) {
        try {
            const {
                params: { id },
                body,
            } = req;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            const updatedType = await Type.findByIdAndUpdate(
                id,
                { $set: { ...body } },
                { returnDocument: 'after', runValidators: true },
            );

            if (updatedType) {
                res.status(200).send(updatedType);
            } else {
                next(createHttpError(404, 'Can not update type'));
            }
        } catch (error) {
            next(error);
        }
    }

    async deleteTypeById(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            const { deletedCount } = await Type.deleteOne({ _id: id });
            if (deletedCount > 0) {
                res.status(204).send();
            } else {
                next(createHttpError(404, 'Can not delete type'));
            }
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TypeController();
