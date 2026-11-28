const { Router } = require('express');

const {
    createType,
    getAllTypes,
    getTypeById,
    patchTypeById,
    deleteTypeById,
} = require('../controllers/typeController');

const { validate } = require('../middlewares');
const { TYPE_SCHEMA } = require('../utils/schemas');

const typeRouter = new Router();

typeRouter.route('/').get(getAllTypes).post(validate(TYPE_SCHEMA), createType);

typeRouter.route('/:id').get(getTypeById).patch(validate(TYPE_SCHEMA), patchTypeById).delete(deleteTypeById);

module.exports = typeRouter;
