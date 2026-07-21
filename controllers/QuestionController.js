const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const QuestionList = db.QuestionList
const UserList = db.UserList;

const addQuestion = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const record = {
        MenuName: req.body.MenuName,
        Question: req.body.Question,
        Response: null,
        UserId: user.Id
    }
    const result = await QuestionList.create(record)
    res.status(200).send(result)
}


const setQuestionResponse = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    let result = [];
    if (user.RoleName == "admin") {
        let record = {
            Response: req.body.Response
        }
        result = await QuestionList.update(record, { where: { Id: req.body.Id } });
    }
    res.status(200).send(result);
}

const getQuestion = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    const result = await QuestionList.findAll({ where: { UserId: user.Id } })
    res.status(200).send(result)
}


const getQuestionForResponse = async (req, res) => {
    const token = req.header('Authorization');
    const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });

    let result = [];
    if (user.RoleName == 'admin') {
        result = await QuestionList.findAll({ where: { Response: null } });
    }
    
    res.status(200).send(result);
}


const getOneQuestion = async (req, res) => {
    const result = await QuestionList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Question not present')
    } else {
        res.status(200).send(result)
    }
}


const updateQuestion = async (req, res) => {
    const result = await QuestionList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteQuestion = async (req, res) => {
    const result = await QuestionList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Role not present') }
    res.status(200).send('Question is deleted')
}


module.exports = {
    addQuestion,
    setQuestionResponse,
    getQuestion,
    getQuestionForResponse,
    getOneQuestion,
    updateQuestion,
    deleteQuestion
}
