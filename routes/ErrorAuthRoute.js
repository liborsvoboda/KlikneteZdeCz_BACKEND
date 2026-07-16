const errorController = require('../controllers/ErrorController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/errorAuth/{Id}:
 *  get:
 *     summary: Use to fetch one error by id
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

router.get('/:Id', errorController.getOneError)

/**
 * @swagger
 * /api/errorAuth/{Id}:
 *  put:
 *      summary: Update an error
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
 *                          Route:
 *                              type: string
 *                          ErrorMessage:
 *                              type: string
 *                          SolvedMessage:
 *                              type: string
 *                          
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', errorController.updateError)

/**
 * @swagger
 * /api/errorAuth/{Id}:
 *  delete:
 *      summary: Use to delete an error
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


router.delete('/:Id', errorController.deleteError)


module.exports = router
