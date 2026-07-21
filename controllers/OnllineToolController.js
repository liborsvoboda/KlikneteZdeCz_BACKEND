const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const OnlineToolList = db.OnlineToolList
const UserList = db.UserList;

const addOnlineTool = async (req, res) => {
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
    const result = await OnlineToolList.create(record)
    res.status(200).send(result)
}


const getOnlineTool = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await OnlineToolList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneOnlineTool = async (req, res) => {
    const result = await OnlineToolList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('OnlineTool not present')
    } else {
        res.status(200).send(result)
    }
}


const updateOnlineTool = async (req, res) => {
    const result = await OnlineToolList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteOnlineTool = async (req, res) => {
    const result = await OnlineToolList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('OnlineTool is deleted')
}



module.exports = {
    addOnlineTool,
    getOnlineTool,
    getOneOnlineTool,
    updateOnlineTool,
    deleteOnlineTool
}
