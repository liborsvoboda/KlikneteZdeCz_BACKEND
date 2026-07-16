const roleController = require('../controllers/RoleController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();


//https://swagger.io/docs/specification/v3_0/describing-parameters/
/**
 * @swagger
 * /api/role/addRole:
 *  post:
 *      summary: Creates a role
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - Name
 *                      properties:
 *                          Name:
 *                              type: string
 *                          Description:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addRole', roleController.addRole)

/**
 * @swagger
 * /api/role/getRole:
 *  get:
 *    security: 
 *      - basicAuth: []
 *      - bearerAuth: []
 *    summary: Use to request all roles
 *    content: 
 *          - application/json
 *    responses:
 *      '200':
 *          description: A successful response
 *          content: 
 *              application/json:
 *                  schema:
 *                      type: array
 *      '401': 
 *          description: Unauthorized
 *          content: 
 *              application/json:
 *                 schema: 
 *                   type: array
 */

router.get('/getRole', roleController.getRole)

/**
 * @swagger
 * /api/role/{Id}:
 *  get:
 *     summary: Use to fetch one role by id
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

router.get('/:Id', roleController.getOneRole)

/**
 * @swagger
 * /api/role/{Id}:
 *  put:
 *      summary: Update an role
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
 *                          Name:
 *                              type: string
 *                          Description:
 *                              type: string
 *                          
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', roleController.updateRole)

/**
 * @swagger
 * /api/role/{Id}:
 *  delete:
 *      summary: Use to delete an role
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


router.delete('/:Id', roleController.deleteRole)

// router.use('/*', (req, res, next) => {
//     console.log('Request URL:', req.originalUrl)
//     next()
// }, (req, res, next) => {
//     console.log('Request Type:', req.method)
//     next()
// })

module.exports = router
