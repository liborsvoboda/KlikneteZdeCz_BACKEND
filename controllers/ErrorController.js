const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const ErrorList = db.ErrorList


const addError = async (req, res) => {
    const record = {
        Route: req.originalUrl,
        ErrorMessage: req.body.ErrorMessage
    }
    const result = await ErrorList.create(record)
    res.status(200).send(result)
}


const getError = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await ErrorList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneError = async (req, res) => {
    const result = await ErrorList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Error not present')
    } else {
        res.status(200).send(result)
    }
    
}


const updateError = async (req, res) => {
    const result = await ErrorList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteError = async (req, res) => {
    const result = await ErrorList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('Error is deleted')
}



module.exports = {
    addError,
    getError,
    getOneError,
    updateError,
    deleteError
}
