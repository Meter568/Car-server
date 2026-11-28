const { Router } = require('express');

const {
    getAllCars,
    getCarById,
    getCarsByBrand,
    getCarsByColor,
    createCar,
    updateCar,
    deleteCar,
} = require('../controllers/carController');

const {
    paginate: { paginationCar },
    uplaod: { uploadCarImages },
    validate,
    resolveLogos: { resolveCarLogo },
} = require('../middlewares');

const { CAR_SCHEMA } = require('../utils/schemas');

const carRouter = new Router();

carRouter
    .route('/')
    .get(paginationCar, getAllCars)
    .post(validate(CAR_SCHEMA), uploadCarImages.single('logo'), resolveCarLogo, createCar);

carRouter
    .route('/:id')
    .get(getCarById)
    .put(validate(CAR_SCHEMA), uploadCarImages.single('logo'), resolveCarLogo, updateCar)
    .delete(deleteCar);

carRouter.route('/brand/:brand').get(getCarsByBrand);

carRouter.route('/color/:color').get(getCarsByColor);

module.exports = carRouter;
