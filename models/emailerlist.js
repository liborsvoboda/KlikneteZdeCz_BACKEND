'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class EmailerList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    EmailerList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        From: DataTypes.STRING(512),
        To: DataTypes.STRING(512),
        ReplyTo: DataTypes.STRING(512),
        Subject: DataTypes.STRING(512),
        HtmlContent: DataTypes.STRING,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'emailerlist',
    });
    return EmailerList;
};
