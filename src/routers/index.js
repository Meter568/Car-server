const { Router } = require('express');

const carRouter = require('./carRouter');
const typeRouter = require('./typeRouter');

const router = new Router();

router.use('/cars', carRouter);
router.use('/types', typeRouter);

module.exports = router;
