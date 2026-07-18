const roleController = require('../controllers/RoleController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();


/**
 * @swagger
 * /api/roleUnAuth/getRole:
 *  get:
 *    security: 
 *      - basicAuth: []
 *      - bearerAuth: []
 *    summary: Use to request all roles
 *    content: 
 *          - application/json
 *    responses:
 *      '200':
 *          description: A successful response
 *          content: 
 *              application/json:
 *                  schema:
 *                      type: array
 *      '401': 
 *          description: Unauthorized
 *          content: 
 *              application/json:
 *                 schema: 
 *                   type: array
 */

router.get('/getRole', roleController.getRole)

/**
 * @swagger
 * /api/roleUnAuth/{Id}:
 *  get:
 *     summary: Use to fetch one role by id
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

router.get('/:Id', roleController.getOneRole)

module.exports = router
