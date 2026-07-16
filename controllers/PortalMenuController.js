const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const PortalMenuList = db.PortalMenuList


const addPortalMenu = async (req, res) => {
    const portal = {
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
        UserId: 1,
        ErrorMessage: req.body.ErrorMessage
    }
    const portalMenu = await PortalMenuList.create(portal)
    res.status(200).send(portalMenu)
}


const getPortalMenu = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const portalMenus = await PortalMenuList.findAndCountAll({ limit, offset })
    res.status(200).send(portalMenus)
}


const getOnePortalMenu = async (req, res) => {
    const portalMenu = await PortalMenuList.findOne({ where: { Guid: req.query.Guid } })
    if (!portalMenu) {
        res.status(400).send('Error not present')
    }
    res.status(200).send(portalMenu)
}


const updatePortalMenu = async (req, res) => {
    const portalMenu = await PortalMenuList.update(req.body, { where: { Guid: req.query.Guid }})
    res.status(200).send(portalMenu)
}


const deletePortalMenu = async (req, res) => {
    const portalMenu = await PortalMenuList.destroy({ where: { Guid: req.params.Guid } })
    //if (portalMenu == 0) { res.status(400).send('PortalMenu not present') }
    res.status(200).send('Error is deleted')
}



module.exports = {
    addPortalMenu,
    getPortalMenu,
    getOnePortalMenu,
    updatePortalMenu,
    deletePortalMenu
}
