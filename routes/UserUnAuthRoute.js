const userController = require('../controllers/UserController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/userUnAuth/addUser:
 *  post:
 *      summary: Creates a user
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - RoleName
 *                          - UserName
 *                          - Email
 *                          - Password
 *                      properties:
 *                          RoleName:
 *                              type: string
 *                          UserName:
 *                              type: string
 *                          Email:
 *                              type: string
 *                          Password:
 *                              type: string
 *                          FirstName:
 *                              type: string
 *                          SurName:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addUser', userController.addUser)

/**
 * @swagger
 * /api/userUnAuth/login:
 *  post:
 *      summary: User login
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - Email
 *                          - Password
 *                      properties:
 *                          Email:
 *                              type: string
 *                          Password:
 *                              type: string
 *      responses:
 *          '200':
 *              description: successful
 */

router.post('/login', userController.login)


module.exports = router
