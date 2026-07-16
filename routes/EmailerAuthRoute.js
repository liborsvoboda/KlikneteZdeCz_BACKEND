const emailerController = require('../controllers/EmailerController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/emailerAuth/{Id}:
 *  get:
 *     summary: Use to fetch one email by id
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

router.get('/:Id', emailerController.getOneEmailer)

/**
 * @swagger
 * /api/emailerAuth/{Id}:
 *  put:
 *      summary: Update an email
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
 *                          To:
 *                              type: string
 *                          Subject:
 *                              type: string
 *                          HtmlContent:
 *                              type: string
 *                          
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', emailerController.updateEmailer)

/**
 * @swagger
 * /api/emailerAuth/{Id}:
 *  delete:
 *      summary: Use to delete an email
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


router.delete('/:Id', emailerController.deleteEmailer)


module.exports = router
