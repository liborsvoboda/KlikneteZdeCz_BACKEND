const emailerController = require('../controllers/EmailerController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/emailerUnAuth/addEmailer:
 *  post:
 *      summary: Creates a email
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - To
 *                          - Subject
 *                          - HtmlContent
 *                      properties:
 *                          To:
 *                              type: string
 *                          Subject:
 *                              type: string
 *                          HtmlContent:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addEmailer', emailerController.addEmailer)

/**
 * @swagger
 * /api/emailerUnAuth/getEmailer:
 *  get:
 *    summary: Use to request all emails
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

router.get('/getEmailer', emailerController.getEmailer)

module.exports = router
