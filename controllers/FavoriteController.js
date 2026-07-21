const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const FavoriteList = db.FavoriteList
const UserList = db.UserList;

const addFavorite = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        MenuGroup: req.body.MenuGroup,
        MenuName: req.body.MenuName,
        MenuIcon: req.body.MenuIcon,
        MenuUrl: req.body.MenuUrl,
        MenuNewWindow: req.body.MenuNewWindow,
        Description: req.body.Description != undefined ? req.body.Description : null,
        UserId: user.Id
    }
    const result = await FavoriteList.create(record)
    res.status(200).send(result)
}


const getFavorite = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await FavoriteList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneFavorite = async (req, res) => {
    const result = await FavoriteList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Favorite not present')
    } else {
        res.status(200).send(result)
    }
    
}


const updateFavorite = async (req, res) => {
    const result = await FavoriteList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteFavorite = async (req, res) => {
    const result = await FavoriteList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('Favorite is deleted')
}



module.exports = {
    addFavorite,
    getFavorite,
    getOneFavorite,
    updateFavorite,
    deleteFavorite
}
