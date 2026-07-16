const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const MonacoSuggestionList = db.MonacoSuggestionList


const addMonacoSuggestion = async (req, res) => {
    const err = {
        ItemsGroup: req.body.ItemsGroup,
        Name: req.body.Name,
        Description: req.body.Description != undefined ? req.body.Description : null,
        UserId: 1
    }
    const monacoSuggestion = await MonacoSuggestionList.create(err)
    res.status(200).send(monacoSuggestion)
}


const getMonacoSuggestion = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const monacoSuggestion = await MonacoSuggestionList.findAndCountAll({ limit, offset })
    res.status(200).send(monacoSuggestion)
}


const getOneMonacoSuggestion = async (req, res) => {
    const monacoSuggestion = await MonacoSuggestionList.findOne({ where: {Id: req.query.Id } })
    if (!monacoSuggestion) {
        res.status(400).send('MonacoSuggestion not present')
    }
    res.status(200).send(monacoSuggestion)
}


const updateMonacoSuggestion = async (req, res) => {
    const monacoSuggestion = await MonacoSuggestionList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(monacoSuggestion)
}


const deleteMonacoSuggestion = async (req, res) => {
    const monacoSuggestion = await MonacoSuggestionList.destroy({ where: { Id: req.params.Id } })
    //if (monacoSuggestion == 0) { res.status(400).send('Error not present') }
    res.status(200).send('MonacoSuggestion is deleted')
}



module.exports = {
    addMonacoSuggestion,
    getMonacoSuggestion,
    getOneMonacoSuggestion,
    updateMonacoSuggestion,
    deleteMonacoSuggestion
}
