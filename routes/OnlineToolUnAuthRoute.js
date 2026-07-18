const onlineToolController = require('../controllers/OnlineToolController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/onlineToolUnAuth/getOneOnlineTool/{Id}:
 *  get:
 *     summary: Use to fetch one onlineTool by id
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

router.get('/getOneOnlineTool/:Id', onlineToolController.getOneOnlineTool)

/**
 * @swagger
 * /api/onlineToolUnAuth/getOnlineTool:
 *  get:
 *    summary: Use to request all onlineTools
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

router.get('/getOnlineTool', onlineToolController.getOnlineTool)


module.exports = router
