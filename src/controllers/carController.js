const path = require('path');

const createHttpError = require('http-errors');

const { Car, mongoose } = require('../models');
const { staticPath } = require('../config/staticConfig');
const deleteFile = require('../utils/deleteFile');

class CarController {
    async createCar(req, res, next) {
        try {
            const {
                file: { filename },
                body,
            } = req;

            const uploadedFilePath = path.resolve(staticPath, 'images', 'cars', filename);

            if (!mongoose.Types.ObjectId.isValid(body.typeId)) {
                await deleteFile(uploadedFilePath);
                return next(createHttpError(400, 'Invalid typeId'));
            }

            const createdCar = await Car.create({ logo: filename, ...body });

            if (createdCar) {
                res.status(201).send(createdCar);
            } else {
                next(createHttpError(404, 'Can not create car'));
            }
        } catch (error) {
            next(error);
        }
    }

    async getAllCars(req, res, next) {
        try {
            const { limit, offset } = req.pagination;
            const foundCars = await Car.aggregate([
                { $sort: { _id: 1 } },
                { $skip: offset },
                { $limit: limit },
                {
                    $lookup: {
                        from: 'types',
                        localField: 'typeId',
                        foreignField: '_id',
                        as: 'type',
                    },
                },
                {
                    $project: { typeId: 0, createdAt: 0, updatedAt: 0 },
                },
            ]);

            if (foundCars.length === 0) {
                return next(createHttpError(404, 'Any cars have not been found'));
            }

            const cars = foundCars.map((car) => {
                const { type, ...carData } = car;
                return {
                    ...carData,
                    type: type[0].title,
                };
            });

            res.status(200).send(cars);
        } catch (error) {
            next(error);
        }
    }

    async getCarById(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            const car = await Car.findById(id, { createdAt: 0, updatedAt: 0 });

            if (car) {
                res.status(200).send(car);
            } else {
                next(createHttpError(404, 'Car has not been found'));
            }
        } catch (error) {
            next(error);
        }
    }

    async getCarsByBrand(req, res, next) {
        try {
            const { brand } = req.params;

            const cars = await Car.find({ brand }, { createdAt: 0, updatedAt: 0 });

            if (cars.length > 0) {
                res.status(200).send(cars);
            } else {
                next(createHttpError(404, 'No vehicles of this brand were found'));
            }
        } catch (error) {
            next(error);
        }
    }

    async getCarsByColor(req, res, next) {
        try {
            const { color } = req.params;

            const cars = await Car.find({ color }, { createdAt: 0, updatedAt: 0 });

            if (cars.length > 0) {
                res.status(200).send(cars);
            } else {
                next(createHttpError(404, 'No vehicles of this color were found'));
            }
        } catch (error) {
            next(error);
        }
    }

    async updateCar(req, res, next) {
        try {
            const {
                params: { id },
                file: { filename },
                body,
            } = req;

            const uploadedFilePath = path.resolve(staticPath, 'images', 'cars', filename);

            if (!mongoose.Types.ObjectId.isValid(id)) {
                await deleteFile(uploadedFilePath);
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            if (!mongoose.Types.ObjectId.isValid(body.typeId)) {
                await deleteFile(uploadedFilePath);
                return next(createHttpError(400, 'Invalid typeId'));
            }

            const carById = await Car.findById(id);

            if (!carById) {
                await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'Car not found'));
            }

            const oldLogo = carById.logo;

            const updatedCar = await Car.findByIdAndUpdate(
                id,
                { $set: { ...body, logo: filename } },
                { returnDocument: 'after', runValidators: true },
            );

            if (!updatedCar) {
                await deleteFile(uploadedFilePath);
                return next(createHttpError(404, 'Can not update car'));
            }

            if (oldLogo && oldLogo !== filename) {
                const oldLogoPath = path.resolve(staticPath, 'images', 'cars', oldLogo);
                await deleteFile(oldLogoPath);
            }

            res.status(200).send(updatedCar);
        } catch (error) {
            next(error);
        }
    }

    async deleteCar(req, res, next) {
        try {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return next(createHttpError(400, 'Invalid ObjectId'));
            }

            const car = await Car.findById(id);

            if (car) {
                const logoPath = path.resolve(staticPath, 'images', 'cars', car.logo);
                await deleteFile(logoPath);
            } else {
                return next(createHttpError(404, 'Car not found'));
            }

            const { deletedCount } = await Car.deleteOne({ _id: id });

            if (deletedCount > 0) {
                res.status(204).send();
            } else {
                next(createHttpError(404, 'Can not delete car'));
            }
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CarController();
