const userSettingController = require('../controllers/UserSettingController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/userSettingAuth/AddOrUpdateUserSetting:
 *  post:
 *      summary: Creates a setting
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: array
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/AddOrUpdateUserSetting', userSettingController.addOrUpdateUserSetting)

/**
 * @swagger
 * /api/userSettingAuth/{Id}:
 *  put:
 *      summary: Update an userSetting
 *      parameters:
 *          - in: query
 *            name: Id
 *            schema:
 *              type: integer
 *              required: true
 *      requestBody:
 *          required: false
 *          content: 
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          InheritedDataType:
 *                              type: string
 *                          Key:
 *                              type: string
 *                          Value:
 *                              type: string
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', userSettingController.updateUserSetting)

/**
 * @swagger
 * /api/userSettingAuth/{Id}:
 *  delete:
 *      summary: Use to delete an userSetting
 *      parameters:
 *           - in: path
 *             name: Id
 *             schema:
 *               type: integer
 *               required: true
 *      content: application/json
 *      responses:
 *              '200':
 *                  desciption: A successful response
 */


router.delete('/:Id', userSettingController.deleteUserSetting)

/**
 * @swagger
 * /api/userSettingAuth/getOneUserSetting/{Id}:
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

router.get('/getOneUserSetting/:Id', userSettingController.getOneUserSetting)

/**
 * @swagger
 * /api/userSettingAuth/getOneKeyUserSetting/{Key}:
 *  get:
 *     summary: Use to fetch one userSetting by key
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

router.get('/getOneKeyUserSetting/:Key', userSettingController.getOneKeyUserSetting)

/**
 * @swagger
 * /api/userSettingAuth/getUserSetting:
 *  get:
 *    summary: Use to request all userSetting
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

router.get('/getUserSetting', userSettingController.getUserSetting)

module.exports = router
