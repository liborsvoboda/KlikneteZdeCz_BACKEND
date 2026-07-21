const questionController = require('../controllers/QuestionController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/questionAuth/addQuestion:
 *  post:
 *      summary: Creates a question
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          Question:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addQuestion', questionController.addQuestion)


/**
 * @swagger
 * /api/questionAuth/setQuestionResponse:
 *  post:
 *      summary: Response a question
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          Id:
 *                              type: integer
 *                          Response:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Response
 * 
*/
router.post('/setQuestionResponse', questionController.setQuestionResponse)


/**
 * @swagger
 * /api/questionAuth/{Id}:
 *  put:
 *      summary: Update an question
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
 *                          Question:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', questionController.updateQuestion)

/**
 * @swagger
 * /api/questionAuth/{Id}:
 *  delete:
 *      summary: Use to delete an question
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


router.delete('/:Id', questionController.deleteQuestion)

/**
 * @swagger
 * /api/questionAuth/getOneQuestion/{Id}:
 *  get:
 *     summary: Use to fetch one question by id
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

router.get('/getOneQuestion/:Id', questionController.getOneQuestion)

/**
 * @swagger
 * /api/questionAuth/getQuestion:
 *  get:
 *    summary: Use to request all question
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

router.get('/getQuestion', questionController.getQuestion)


/**
 * @swagger
 * /api/questionAuth/getQuestionForResponse:
 *  get:
 *    summary: Use to request all getQuestionForResponse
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

router.get('/getQuestionForResponse', questionController.getQuestionForResponse)




module.exports = router
