const monacoSuggestionController = require('../controllers/MonacoSuggestionController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/monacoSuggestionAuth/addMonacoSuggestion:
 *  post:
 *      summary: Creates a monacoSuggestion
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - ItemsGroup
 *                      properties:
 *                          InheritedMonacoLanguageType:
 *                              type: string
 *                          label:
 *                              type: string
 *                          insertText:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addMonacoSuggestion', monacoSuggestionController.addMonacoSuggestion)

/**
 * @swagger
 * /api/monacoSuggestionAuth/{Id}:
 *  put:
 *      summary: Update an monacoSuggestion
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
 *                          InheritedMonacoLanguageType:
 *                              type: string
 *                          label:
 *                              type: string
 *                          insertText:
 *                              type: string
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', monacoSuggestionController.updateMonacoSuggestion)

/**
 * @swagger
 * /api/monacoSuggestionAuth/{Id}:
 *  delete:
 *      summary: Use to delete an monacoSuggestion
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


router.delete('/:Id', monacoSuggestionController.deleteMonacoSuggestion)


module.exports = router
