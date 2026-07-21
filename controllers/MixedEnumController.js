const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const MixedEnumList = db.MixedEnumList
const UserList = db.UserList;

const addMixedEnum = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        ItemsGroup: req.body.ItemsGroup,
        Name: req.body.Name,
        Description: req.body.Description != undefined ? req.body.Description : null,
        MdContent: req.body.MdContent != undefined ? req.body.MdContent : null,
        Active: req.body.Active != undefined ? req.body.Active : 1,
        UserId: user.Id
    }
    const result = await MixedEnumList.create(record)
    res.status(200).send(result)
}


const getMixedEnum = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await MixedEnumList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneMixedEnum = async (req, res) => {
    const result = await MixedEnumList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('MixedEnum not present')
    } else {
        res.status(200).send(result)
    }
}


const updateMixedEnum = async (req, res) => {
    const result = await MixedEnumList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteMixedEnum = async (req, res) => {
    const result = await MixedEnumList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('MixedEnum is deleted')
}



module.exports = {
    addMixedEnum,
    getMixedEnum,
    getOneMixedEnum,
    updateMixedEnum,
    deleteMixedEnum
}
