const onlineToolController = require('../controllers/OnlineToolController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/onlineToolAuth/addOnlineTool:
 *  post:
 *      summary: Creates a onlineTool
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          MenuGroup:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *                          MenuUrl:
 *                              type: string
 *                          MenuNewWindow:
 *                              type: boolean
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addOnlineTool', onlineToolController.addOnlineTool)

/**
 * @swagger
 * /api/onlineToolAuth/{Id}:
 *  put:
 *      summary: Update an onlineTool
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
 *                          MenuGroup:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *                          MenuUrl:
 *                              type: string
 *                          MenuNewWindow:
 *                              type: boolean
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', onlineToolController.updateOnlineTool)

/**
 * @swagger
 * /api/onlineToolAuth/{Id}:
 *  delete:
 *      summary: Use to delete an onlineTool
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


router.delete('/:Id', onlineToolController.deleteOnlineTool)


module.exports = router
