const http = require('http');
const path = require('path');

const app = require(path.resolve('src', 'app.js'));
const { Type, Car } = require('./src/models');
const { types, cars } = require('./src/constants/data');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const createType = async () => {
    await Type.create(types);
};

// createType();

const createCar = async () => {
    const types = await Type.find({}, { _id: 1, type: 1 }).sort({ _id: 1 });
    let count = 0;
    const carsWithTypeId = cars.map((car) => {
        return { ...car, typeId: types[count++]._id };
    });
    await Car.create(carsWithTypeId);
};


// createCar();

server.listen(PORT, () => console.log(`Server has been started on port ${PORT}`));
