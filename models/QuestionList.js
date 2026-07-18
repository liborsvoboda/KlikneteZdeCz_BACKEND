'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class QuestionList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    QuestionList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        MenuName: DataTypes.STRING(50),
        Question: DataTypes.STRING,
        Response: DataTypes.STRING,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'questionlist',
    });
    return QuestionList;
};
