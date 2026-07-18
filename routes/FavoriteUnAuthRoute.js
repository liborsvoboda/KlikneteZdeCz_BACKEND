const favoriteController = require('../controllers/FavoriteController');
const Joi = require('joi');
const { route } = require('express/lib/application');
const router = require('express').Router();

/**
 * @swagger
 * /api/favoriteUnAuth/getOneFavorite/{Id}:
 *  get:
 *     summary: Use to fetch one favorite by id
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

router.get('/getOneFavorite/:Id', favoriteController.getOneFavorite)

/**
 * @swagger
 * /api/favoriteUnAuth/getFavorite:
 *  get:
 *    summary: Use to request all favorites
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

router.get('/getFavorite', favoriteController.getFavorite)


module.exports = router
