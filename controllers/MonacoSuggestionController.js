const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const MonacoSuggestionList = db.MonacoSuggestionList
const UserList = db.UserList;

const addMonacoSuggestion = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        ItemsGroup: req.body.ItemsGroup,
        Name: req.body.Name,
        Description: req.body.Description != undefined ? req.body.Description : null,
        UserId: user.Id
    }
    const result = await MonacoSuggestionList.create(record)
    res.status(200).send(result)
}


const getMonacoSuggestion = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await MonacoSuggestionList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneMonacoSuggestion = async (req, res) => {
    const result = await MonacoSuggestionList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('MonacoSuggestion not present')
    } else {
        res.status(200).send(result)
    }
}


const updateMonacoSuggestion = async (req, res) => {
    const result = await MonacoSuggestionList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteMonacoSuggestion = async (req, res) => {
    const result = await MonacoSuggestionList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Error not present') }
    res.status(200).send('MonacoSuggestion is deleted')
}



module.exports = {
    addMonacoSuggestion,
    getMonacoSuggestion,
    getOneMonacoSuggestion,
    updateMonacoSuggestion,
    deleteMonacoSuggestion
}
