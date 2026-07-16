'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ErrorList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    ErrorList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        Route: DataTypes.STRING(512),
        ErrorMessage: DataTypes.STRING,
        SolvedMessage: DataTypes.STRING,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'errorlist',
    });
    return ErrorList;
};
