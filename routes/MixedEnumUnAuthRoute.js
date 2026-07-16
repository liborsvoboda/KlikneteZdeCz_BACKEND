const mixedEnumController = require('../controllers/MixedEnumController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/mixedEnumUnAuth/getOneMixedEnum/{Id}:
 *  get:
 *     summary: Use to fetch one mixedEnum by id
 *     parameters:
 *          - in: query
 *            name: Id
 *            schema:
 *              type: integer
 *              required: true
 *     content: application/json
 *     responses:
 *          'default':
 *               description: A successful response
 */

router.get('/getOneMixedEnum/:Id', mixedEnumController.getOneMixedEnum)

/**
 * @swagger
 * /api/mixedEnumUnAuth/getMixedEnum:
 *  get:
 *    summary: Use to request all mixedEnums
 *    content: 
 *          - application/json
 *    responses:
 *      '200':
 *          description: A successful response
 *          content: 
 *              application/json:
 *                  schema:
 *                      type: array
 */

router.get('/getMixedEnum', mixedEnumController.getMixedEnum)


module.exports = router
