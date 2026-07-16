const errorController = require('../controllers/ErrorController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/errorUnAuth/addError:
 *  post:
 *      summary: Creates a error
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - Route
 *                      properties:
 *                          Route:
 *                              type: string
 *                          ErrorMessage:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addError', errorController.addError)

/**
 * @swagger
 * /api/errorUnAuth/getError:
 *  get:
 *    summary: Use to request all errors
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

router.get('/getError', errorController.getError)


module.exports = router
