const userController = require('../controllers/UserController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();


/**
 * @swagger
 * /api/userAuth/getUser:
 *  get:
 *    summary: Use to request all users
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

router.get('/getUser', userController.getUser)

/**
 * @swagger
 * /api/userAuth/{Id}:
 *  get:
 *     summary: Use to fetch one user by id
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

router.get('/:Id', userController.getOneUser)

/**
 * @swagger
 * /api/userAuth/{Id}:
 *  put:
 *      summary: Update an user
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
 *                          FirstName:
 *                              type: string
 *                          SurName:
 *                              type: string
 *                          Password:
 *                              type: string
 *                          Email:
 *                              type: string
 *                          
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', userController.updateUser)

/**
 * @swagger
 * /api/userAuth/{Id}:
 *  delete:
 *      summary: Use to delete an user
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


router.delete('/:Id', userController.deleteUser)


module.exports = router
