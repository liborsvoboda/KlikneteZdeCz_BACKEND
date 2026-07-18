const settingController = require('../controllers/SettingController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/settingAuth/addSetting:
 *  post:
 *      summary: Creates a setting
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          InheritedServerParamType:
 *                              type: string
 *                          InheritedDataType:
 *                              type: string
 *                          Sequence:
 *                              type: integer
 *                          Key:
 *                              type: string
 *                          Value:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addSetting', settingController.addSetting)

/**
 * @swagger
 * /api/settingAuth/{Id}:
 *  put:
 *      summary: Update an setting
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
 *                          InheritedServerParamType:
 *                              type: string
 *                          InheritedDataType:
 *                              type: string
 *                          Sequence:
 *                              type: integer
 *                          Key:
 *                              type: string
 *                          Value:
 *                              type: string
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', settingController.updateSetting)

/**
 * @swagger
 * /api/settingAuth/{Id}:
 *  delete:
 *      summary: Use to delete an setting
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


router.delete('/:Id', settingController.deleteSetting)


module.exports = router
