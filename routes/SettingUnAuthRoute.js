const settingController = require('../controllers/SettingController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/settingUnAuth/getOneSetting/{Id}:
 *  get:
 *     summary: Use to fetch one setting by id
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

router.get('/getOneSetting/:Id', settingController.getOneSetting)

/**
 * @swagger
 * /api/settingUnAuth/getOneKeySetting/{Key}:
 *  get:
 *     summary: Use to fetch one setting by key
 *     parameters:
 *          - in: query
 *            name: Key
 *            schema:
 *              type: string
 *              required: true
 *     content: application/json
 *     responses:
 *          'default':
 *               description: A successful response
 */

router.get('/getOneKeySetting/:Key', settingController.getOneKeySetting)

/**
 * @swagger
 * /api/settingUnAuth/getSetting:
 *  get:
 *    summary: Use to request all setting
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

router.get('/getSetting', settingController.getSetting)


module.exports = router
