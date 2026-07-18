const favoriteController = require('../controllers/FavoriteController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/favoriteAuth/addFavorite:
 *  post:
 *      summary: Creates a favorite
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          MenuGroup:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *                          MenuUrl:
 *                              type: string
 *                          MenuNewWindow:
 *                              type: boolean
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addFavorite', favoriteController.addFavorite)

/**
 * @swagger
 * /api/favoriteAuth/{Id}:
 *  put:
 *      summary: Update an favorite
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
 *                          MenuGroup:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *                          MenuUrl:
 *                              type: string
 *                          MenuNewWindow:
 *                              type: boolean
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', favoriteController.updateFavorite)

/**
 * @swagger
 * /api/favoriteAuth/{Id}:
 *  delete:
 *      summary: Use to delete an favorite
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


router.delete('/:Id', favoriteController.deleteFavorite)


module.exports = router
