const portalMenuController = require('../controllers/PortalMenuController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/portalMenuAuth/addOrUpdatePortalMenu:
 *  post:
 *      summary: Creates a portalMenu
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - Icon
 *                          - MenuType
 *                          - Sequence
 *                          - Name
 *                          - AllowedRolesWrite
 *                          - AllowedRolesRead
 *                          - UserId
 *                      properties:
 *                          ParentGuid:
 *                              type: string
 *                          Icon:
 *                              type: string
 *                          MenuType:
 *                              type: string
 *                          Sequence:
 *                              type: int
 *                          Name:
 *                              type: string
 *                          Description:
 *                              type: string
 *                          HtmlContent:
 *                              type: string
 *                          JsContent:
 *                              type: string
 *                          CssContent:
 *                              type: string
 *                          AccessRoleWrite:
 *                              type: string
 *                          AccessRoleRead:
 *                              type: string
 *                          UserId:
 *                              type: int
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addOrUpdatePortalMenu', portalMenuController.addOrUpdatePortalMenu)

/**
 * @swagger
 * /api/portalMenuAuth/updatePortalMenuMd:
 *  post:
 *      summary: Creates a portalMenu
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          ParentGuid:
 *                          Guid:
 *                              type: string
 *                          MdContent:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/updatePortalMenuMd', portalMenuController.updatePortalMenuMd)

/**
 * @swagger
 * /api/portalMenuAuth/{Guid}:
 *  put:
 *      summary: Update an portalMenu
 *      parameters:
 *          - in: query
 *            name: Guid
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

router.put('/:Guid', portalMenuController.updatePortalMenu)

/**
 * @swagger
 * /api/portalMenuAuth/{Guid}:
 *  delete:
 *      summary: Use to delete an portalMenu
 *      parameters:
 *           - in: path
 *             name: Guid
 *             schema:
 *               type: string
 *               required: true
 *      content: application/json
 *      responses:
 *              '200':
 *                  desciption: A successful response
 */


router.delete('/:Guid', portalMenuController.deletePortalMenu)


module.exports = router
