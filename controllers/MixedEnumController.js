const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const MixedEnumList = db.MixedEnumList


const addMixedEnum = async (req, res) => {
    const err = {
        ItemsGroup: req.body.ItemsGroup,
        Name: req.body.Name,
        Description: req.body.Description != undefined ? req.body.Description : null,
        MdContent: req.body.MdContent != undefined ? req.body.MdContent : null,
        Active: req.body.Active != undefined ? req.body.Active : 1,
        UserId: 1
    }
    const mixedEnum = await MixedEnumList.create(err)
    res.status(200).send(mixedEnum)
}


const getMixedEnum = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const mixedEnums = await MixedEnumList.findAndCountAll({ limit, offset })
    res.status(200).send(mixedEnums)
}


const getOneMixedEnum = async (req, res) => {
    const mixedEnum = await MixedEnumList.findOne({ where: {Id: req.query.Id } })
    if (!mixedEnum) {
        res.status(400).send('MixedEnum not present')
    }
    res.status(200).send(mixedEnum)
}


const updateMixedEnum = async (req, res) => {
    const mixedEnum = await MixedEnumList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(mixedEnum)
}


const deleteMixedEnum = async (req, res) => {
    const mixedEnum = await MixedEnumList.destroy({ where: { Id: req.params.Id } })
    //if (mixedEnum == 0) { res.status(400).send('Error not present') }
    res.status(200).send('MixedEnum is deleted')
}



module.exports = {
    addMixedEnum,
    getMixedEnum,
    getOneMixedEnum,
    updateMixedEnum,
    deleteMixedEnum
}
