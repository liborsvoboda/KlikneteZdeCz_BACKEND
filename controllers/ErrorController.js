const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const ErrorList = db.ErrorList


const addError = async (req, res) => {
    const err = {
        Route: req.originalUrl,
        ErrorMessage: req.body.ErrorMessage
    }
    const error = await ErrorList.create(err)
    res.status(200).send(error)
}


const getError = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const errors = await ErrorList.findAndCountAll({ limit, offset })
    res.status(200).send(errors)
}


const getOneError = async (req, res) => {
    const error = await ErrorList.findOne({ where: {Id: req.query.Id } })
    if (!error) {
        res.status(400).send('Error not present')
    }
    res.status(200).send(error)
}


const updateError = async (req, res) => {
    const error = await ErrorList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(error)
}


const deleteError = async (req, res) => {
    const error = await ErrorList.destroy({ where: { Id: req.params.Id } })
    //if (error == 0) { res.status(400).send('Error not present') }
    res.status(200).send('Error is deleted')
}



module.exports = {
    addError,
    getError,
    getOneError,
    updateError,
    deleteError
}
