const monacoSuggestionController = require('../controllers/MonacoSuggestionController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/monacoSuggestionUnAuth/getOneMonacoSuggestion/{Id}:
 *  get:
 *     summary: Use to fetch one monacoSuggestion by id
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

router.get('/getOneMonacoSuggestion/:Id', monacoSuggestionController.getOneMonacoSuggestion)

/**
 * @swagger
 * /api/monacoSuggestionUnAuth/getMonacoSuggestion:
 *  get:
 *    summary: Use to request all monacoSuggestion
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

router.get('/getMonacoSuggestion', monacoSuggestionController.getMonacoSuggestion)


module.exports = router
