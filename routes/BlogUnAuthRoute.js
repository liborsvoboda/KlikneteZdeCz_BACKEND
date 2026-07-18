const blogController = require('../controllers/BlogController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();



/**
 * @swagger
 * /api/blogUnAuth/addBlog:
 *  post:
 *      summary: Creates a blog
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          HtmlContent:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *      responses:
 *          '201':
 *              desription: Created
 * 
*/
router.post('/addBlog', blogController.addBlog)

/**
 * @swagger
 * /api/blogUnAuth/{Id}:
 *  put:
 *      summary: Update an blog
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
 *                          HtmlContent:
 *                              type: string
 *                          MenuName:
 *                              type: string
 *      responses:
 *          '200':
 *              description: Successfully updated
 */

router.put('/:Id', blogController.updateBlog)

/**
 * @swagger
 * /api/blogUnAuth/{Id}:
 *  delete:
 *      summary: Use to delete an blog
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


router.delete('/:Id', blogController.deleteBlog)

/**
 * @swagger
 * /api/blogUnAuth/getOneBlog/{Id}:
 *  get:
 *     summary: Use to fetch one blog by id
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

router.get('/getOneBlog/:Id', blogController.getOneBlog)

/**
 * @swagger
 * /api/blogUnAuth/getBlog:
 *  get:
 *    summary: Use to request all blog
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

router.get('/getBlog', blogController.getBlog)

module.exports = router
