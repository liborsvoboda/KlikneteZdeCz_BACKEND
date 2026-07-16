const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const RoleList = db.RoleList


const addRole = async (req, res) => {
    const addrole = {
        Name: req.body.Name,
        Description: req.body.Description,
        UserId: 1
    }
    const role = await RoleList.create(addrole)
    res.status(200).send(role)
}


const getRole = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const roles = await RoleList.findAndCountAll({ limit, offset })
    res.status(200).send(roles)
}


const getOneRole = async (req, res) => {
    const role = await RoleList.findOne({ where: {Id: req.query.Id } })
    if (!role) {
        res.status(400).send('Role not present')
    }
    res.status(200).send(role)
}


const updateRole = async (req, res) => {
    const role = await RoleList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(role)
}


const deleteRole = async (req, res) => {
    const role = await RoleList.destroy({ where: { Id: req.params.Id } })
    //if (role == 0) { res.status(400).send('Role not present') }
    res.status(200).send('Role is deleted')
}


module.exports = {
    addRole,
    getRole,
    getOneRole,
    updateRole,
    deleteRole
}
