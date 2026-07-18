const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')


// create main Model
const BlogList = db.BlogList


const addBlog = async (req, res) => {
    const record = {
        MenuName: req.body.MenuName,
        HtmlContent: req.body.HtmlContent
    }
    const result = await BlogList.create(record)
    res.status(200).send(result)
}


const getBlog = async (req, res) => {
    const { page, size } = req.query
    const { limit, offset } = commonHelper.getPagination(page, size)
    const result = await BlogList.findAndCountAll({ limit, offset })
    res.status(200).send(result)
}


const getOneBlog = async (req, res) => {
    const result = await BlogList.findOne({ where: {Id: req.query.Id } })
    if (!result) {
        res.status(400).send('Blog not present')
    } else {
        res.status(200).send(result)
    }
}


const updateBlog = async (req, res) => {
    const result = await BlogList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(result)
}


const deleteBlog = async (req, res) => {
    const result = await BlogList.destroy({ where: { Id: req.params.Id } })
    //if (result == 0) { res.status(400).send('Role not present') }
    res.status(200).send('Blog is deleted')
}


module.exports = {
    addBlog,
    getBlog,
    getOneBlog,
    updateBlog,
    deleteBlog
}
