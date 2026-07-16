const mixedEnumController = require('../controllers/MixedEnumController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/mixedEnumAuth/addMixedEnum:
 *  post:
 *      summary: Creates a mixedEnum
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - ItemsGroup
 *                      properties:
 *                          ItemsGroup:
 *                              type: string
 *                          Name:
 *                              type: string
 *                          Active:
 *                              type: boolean
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addMixedEnum', mixedEnumController.addMixedEnum)

/**
 * @swagger
 * /api/mixedEnumAuth/{Id}:
 *  put:
 *      summary: Update an mixedEnum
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
 *                          ItemsGroup:
 *                              type: string
 *                          Name:
 *                              type: string
 *                          Active:
 *                              type: boolean
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', mixedEnumController.updateMixedEnum)

/**
 * @swagger
 * /api/mixedEnumAuth/{Id}:
 *  delete:
 *      summary: Use to delete an mixedEnum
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


router.delete('/:Id', mixedEnumController.deleteMixedEnum)


module.exports = router
