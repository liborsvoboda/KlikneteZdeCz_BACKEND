'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class SettingList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    SettingList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        InheritedServerParamType: DataTypes.STRING(50),
        InheritedDataType: DataTypes.STRING(50),
        Sequence: DataTypes.INTEGER,
        Key: DataTypes.STRING(150),
        Value: DataTypes.STRING,
        Description: DataTypes.STRING,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'settinglist',
    });
    return SettingList;
};
