const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const UserSettingList = db.UserSettingList;
const UserList = db.UserList;

const addOrUpdateUserSetting = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    let result; let checkRec;
    req.body.Data.forEach(async item => {
        checkRec = await UserSettingList.findOne({ where: { Key: item.Key, UserId: user.Id } });
        if (checkRec != null) {
            let usrData = { "Value": item.Value }
            result = await UserSettingList.update(usrData, { where: { Id: checkRec.Id } });
        } else {
            item.UserId = user.Id;
            result = await UserSettingList.create(item);
        }
    });

    res.status(200).send([]);
}


const getUserSetting = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    //const result = await UserSettingList.findAndCountAll({ limit, offset })
    const result = await UserSettingList.findAll({ where: { UserId: user.Id } });

    if (result == []) { //SET DEFAULT USER SETTING

    }
    res.status(200).send(result)
}


const getOneUserSetting = async (req, res) => {
    const result = await UserSettingList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('UserSetting not present')
    } else {
        res.status(200).send(result)
    }
}


const getOneKeyUserSetting = async (req, res) => {
    const result = await UserSettingList.findOne({ where: { Key: req.query.Key } })
    if (!result) {
        res.status(400).send('UserSetting not present')
    }
    res.status(200).send(result)
}


const updateUserSetting = async (req, res) => {
    const result = await UserSettingList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteUserSetting = async (req, res) => {
    const result = await UserSettingList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('UserSetting is deleted')
}



module.exports = {
    addOrUpdateUserSetting,
    getUserSetting,
    getOneUserSetting,
    getOneKeyUserSetting,
    updateUserSetting,
    deleteUserSetting
}
