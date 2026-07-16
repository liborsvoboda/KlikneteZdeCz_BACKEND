const req = require('express/lib/request')
const db = require('../models')
const commonHelper = require('../helper/common')
const dbconfig = require('../config/config')
const nodemailer = require("nodemailer");

//https://nodemailer.com/smtp //https://nodemailer.com/extras/smtp-server //https://github.com/andris9/n3 //https://github.com/hashmail/imap-server
//https://github.com/hashmail //https://github.com/maxvyaznikov/imapseagull
const transport = nodemailer.createTransport(dbconfig.email);

// create main Model
const EmailerList = db.EmailerList;


const addEmailer = async (req, res) => {
    const email = {
        From: dbconfig.emailSender,
        To: req.body.To,
        ReplyTo: req.body.ReplyTo == undefined ? null : req.body.ReplyTo,
        Subject: req.body.Subject,
        HtmlContent: req.body.HtmlContent,
    }

    const emailer = await EmailerList.create(email);

    var mailOptions = {
        from: dbconfig.emailSender,
        html: req.body.HtmlContent,
        replyTo: req.body.ReplyTo,
        to: req.body.To,
        subject: req.body.Subject,
        //text: data.text,
    };

    transport.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log(error);
        }
        console.log("Message sent: %s", info.messageId);
        return;
    });
    res.status(200).send(emailer);
}


const getEmailer = async (req, res) => {
    const { page, size } = req.query;
    const { limit, offset } = commonHelper.getPagination(page, size);
    const emails = await EmailerList.findAndCountAll({ limit, offset });
    res.status(200).send(emails);
}


const getOneEmailer = async (req, res) => {
    const email = await EmailerList.findOne({ where: { Id: req.query.Id } });
    if (!email) {
        res.status(400).send('Error not present');
    }
    res.status(200).send(email);
}


const updateEmailer = async (req, res) => {
    const email = await EmailerList.update(req.body, { where: { Id: req.query.Id } });
    res.status(200).send(email);
}


const deleteEmailer = async (req, res) => {
    const email = await EmailerList.destroy({ where: { Id: req.params.Id } });
    //if (email == 0) { res.status(400).send('Error not present'); }
    res.status(200).send('Error is deleted');
}



module.exports = {
    addEmailer,
    getEmailer,
    getOneEmailer,
    updateEmailer,
    deleteEmailer
}
