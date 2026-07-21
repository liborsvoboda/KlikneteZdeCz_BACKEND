const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const SettingList = db.SettingList;
const UserList = db.UserList;

const addSetting = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        InheritedServerParamType: req.body.InheritedServerParamType,
        InheritedDataType: req.body.InheritedDataType,
        Sequence: req.body.Sequence,
        Key: req.body.Key,
        Value: req.body.Value,
        Description: req.body.Description != undefined ? req.body.Description : null,
        UserId: user.Id
    }
    const result = await SettingList.create(record)
    res.status(200).send(result)
}


const getSetting = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await SettingList.findAndCountAll({ limit, offset })
    res.status(200).send(null)
}


const getOneSetting = async (req, res) => {
    const result = await SettingList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Setting not present')
    } else {
        res.status(200).send(null)
    }
}


const getOneKeySetting = async (req, res) => {
    const result = await SettingList.findOne({ where: { Key: req.query.Key } })
    if (!result) {
        res.status(400).send('Setting not present')
    }
    res.status(200).send(result)
}


const updateSetting = async (req, res) => {
    const result = await SettingList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteSetting = async (req, res) => {
    const result = await SettingList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('Setting is deleted')
}



module.exports = {
    addSetting,
    getSetting,
    getOneSetting,
    getOneKeySetting,
    updateSetting,
    deleteSetting
}
