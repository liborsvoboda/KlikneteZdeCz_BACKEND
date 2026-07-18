'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class OnlineToolList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    OnlineToolList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        MenuGroup: DataTypes.STRING(50),
        MenuName: DataTypes.STRING(50),
        Description: DataTypes.STRING,
        MenuIcon: DataTypes.STRING(50),
        MenuUrl: DataTypes.STRING(1024),
        MenuNewWindow: DataTypes.BOOLEAN,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'onlinetoollist',
    });
    return OnlineToolList;
};
