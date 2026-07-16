const dbconfig = require('../config/config')
const req = require('express/lib/request')
const db = require('../models')
const  commonHelper  = require('../helper/common')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')


// create main Model
const UserList = db.UserList


const addUser = async (req, res) => {
    const salt = await bcrypt.genSalt(10);
    const usr = {
        RoleName: req.body.RoleName,
        UserName: req.body.UserName,
        FirstName: req.body.FirstName,
        SurName: req.body.SurName,
        Email: req.body.Email,
        Verified: false,
        Password: await bcrypt.hash(req.body.Password, salt)
    }
    const user = await UserList.create(usr);
    res.status(200).send(user);
}


const getUser = async (req, res) => {
    const { page, size } = req.query;
    const { limit, offset } = commonHelper.getPagination(page, size);
    const users = await UserList.findAndCountAll({ limit, offset });
    res.status(200).send(users);
}


const getOneUser = async (req, res) => {
    const user = await UserList.findOne({ where: {Id: req.query.Id } })
    if(!user) {
        res.status(400).send('User not present')
    }
    res.status(200).send(user)
}


const updateUser = async (req, res) => {
    const user = await UserList.update(req.body, { where: { Id: req.query.Id }})
    res.status(200).send(user)
}


const deleteUser = async (req, res) => {
    const user = await UserList.destroy({ where: { Id: req.params.Id } });
    //if (user == 0) { res.status(400).send('User not present') }
    res.status(200).send('User is deleted')
}


const login = async (req, res) => {
    const { Email, Password } = req.body
    const user = await UserList.findOne({ where: { Email }})
    if (user) {
        const password_valid = await bcrypt.compare(Password, user.Password)
        if (password_valid) {
            const usrData = { "Id": user.Id, "RoleName": user.RoleName, "UserName": user.UserName, "FirstName": user.FirstName, "SurName": user.SurName, "Email": user.Email }
            token = jwt.sign(usrData, dbconfig.secret);
            const userData = JSON.parse(JSON.stringify(usrData));

            //Update User Token
            usrData.Password = user.Password; usrData.Verified = user.Verified; usrData.Token = token;
            await UserList.update(usrData, { where: { Id: user.Id } });

            userData.Token = token;
            res.status(200).send({ userData });
        } else {
            res.status(400).send('Invalid password')
        }
    } else {
        res.status(400).send('User not present')
    }
}

module.exports = {
    addUser,
    getUser,
    getOneUser,
    updateUser,
    deleteUser,
    login
}
