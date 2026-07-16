'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class RoleList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    RoleList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        Name: DataTypes.STRING(50),
        Description: DataTypes.STRING,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'rolelist',
    });
    return RoleList;
};
