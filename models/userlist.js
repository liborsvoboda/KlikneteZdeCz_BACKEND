'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class UserList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    UserList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        RoleName: DataTypes.STRING(50),
        UserName: DataTypes.STRING(50),
        FirstName: DataTypes.STRING(150),
        SurName: DataTypes.STRING(150),
        Email: DataTypes.STRING(512),
        Verified: DataTypes.BOOLEAN,
        Password: DataTypes.STRING(512),
        Token: DataTypes.STRING(1024),
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'userlist',
    });
    return UserList;
};
