const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const RoleList = db.RoleList;
const UserList = db.UserList;

const addRole = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        Name: req.body.Name,
        Description: req.body.Description,
        UserId: user.Id
    }
    const result = await RoleList.create(record)
    res.status(200).send(result)
}


const getRole = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await RoleList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneRole = async (req, res) => {
    const result = await RoleList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Role not present')
    } else {
        res.status(200).send(result)
    }
}


const updateRole = async (req, res) => {
    const result = await RoleList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteRole = async (req, res) => {
    const result = await RoleList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Role not present') }
    res.status(200).send('Role is deleted')
}


module.exports = {
    addRole,
    getRole,
    getOneRole,
    updateRole,
    deleteRole
}
