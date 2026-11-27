const { Router } = require('express');

const { getAllCars, getCarById, getCarsByBrand, getCarsByColor, createCar } = require('../controllers/carController');
const {
    paginate: { paginationCar },
    uplaod: { uploadCarImages },
} = require('../middlewares');

const carRouter = new Router();

carRouter.route('/').get(paginationCar, getAllCars).post(uploadCarImages.single('logo'), createCar);

carRouter.route('/:id').get(getCarById);

carRouter.route('/brand/:brand').get(getCarsByBrand);

carRouter.route('/color/:color').get(getCarsByColor);

module.exports = carRouter;
