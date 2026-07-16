const portalMenuController = require('../controllers/PortalMenuController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/portalMenuUnAuth/getPortalMenu:
 *  get:
 *    summary: Use to request all portalMenu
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

router.get('/getPortalMenu', portalMenuController.getPortalMenu)

/**
 * @swagger
 * /api/portalMenuUnAuth/{Guid}:
 *  get:
 *     summary: Use to fetch one portalMenu by id
 *     parameters:
 *          - in: query
 *            name: Guid
 *            schema:
 *              type: integer
 *              required: true
 *     content: application/json
 *     responses:
 *          'default':
 *               description: A successful response
 */

router.get('/:Id', portalMenuController.getOnePortalMenu)


module.exports = router
