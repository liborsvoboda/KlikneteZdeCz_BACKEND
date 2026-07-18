const req = require('express/lib/request')
const db = require('../models')
const Op = require('sequelize').Op
const  commonHelper  = require('../helper/common')


// create main Model
const PortalMenuList = db.PortalMenuList
const UserList = db.UserList;

const addOrUpdatePortalMenu = async (req, res) => {
    const token = req.header('Authorization'); let result = "Unauthorized";
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    if (user.RoleName == "admin") {
        let record = {
            ParentGuid: req.body.ParentGuid != undefined ? req.body.ParentGuid : null,
            Icon: req.body.Icon,
            MenuType: req.body.MenuType,
            Sequence: req.body.Sequence,
            Name: req.body.Name,
            Description: req.body.Description != undefined ? req.body.Description : null,
            HtmlContent: req.body.HtmlContent,
            JsContent: req.body.JsContent,
            CssContent: req.body.CssContent,
            MdContent: req.body.MdContent,
            AccessRoleWrite: req.body.AccessRoleWrite,
            AccessUserWrite: req.body.AccessUserWrite,
            AccessRoleRead: req.body.AccessRoleRead,
            AccessUserRead: req.body.AccessUserRead,
            Active: req.body.Active,
            UserId: user.Id
        }
        
        if (req.body.Guid != undefined) { result = await PortalMenuList.update(record, { where: { Guid: req.body.Guid } }); }
        else { result = await PortalMenuList.create(record); }
    }
    res.status(200).send(result);
}


const updatePortalMenuMd = async (req, res) => {
    const token = req.header('Authorization'); let result = "Unauthorized";
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    if (user.RoleName == "admin") {
        let record = { MdContent: req.body.MdContent }
        result = await PortalMenuList.update(record, { where: { Guid: req.body.Guid } }); 
    }
    res.status(200).send(result);
}


const getPortalMenu = async (req, res) => {
    const token = req.header('Authorization'); let userRole = "none";
    if (token != undefined) { userRole = await UserList.findOne({ where: { Token: token.split(" ")[1] } }); }

    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await PortalMenuList.findAll({
        where: {
            [Op.or]: [
                db.sequelize.where( db.sequelize.col('AccessRoleRead'), Op.like, '%everyone%' ),
                db.sequelize.where( db.sequelize.col('AccessRoleRead'), Op.like, `%${userRole.RoleName}%` )
            ]
        },
        order: [
            ['Sequence', 'ASC'],
            ['Name', 'ASC'],
        ]
    })
    res.status(200).send(result)
}


const getOnePortalMenu = async (req, res) => {
    const result = await PortalMenuList.findOne({ where: { Guid: req.query.Guid } })
    if (!result) {
        res.status(400).send('PortalMenu not present')
    } else {
        res.status(200).send(result)
    }
}


const updatePortalMenu = async (req, res) => {
    const result = await PortalMenuList.update(req.body, { where: { Guid: req.query.Guid }})
    res.status(200).send(result)
}


const deletePortalMenu = async (req, res) => {
    const result = await PortalMenuList.destroy({ where: { Guid: req.params.Guid } })
    //if (result == 0) { res.status(400).send('PortalMenu not present') }
    res.status(200).send([])
}



module.exports = {
    addOrUpdatePortalMenu,
    updatePortalMenuMd,
    getPortalMenu,
    getOnePortalMenu,
    updatePortalMenu,
    deletePortalMenu
}
