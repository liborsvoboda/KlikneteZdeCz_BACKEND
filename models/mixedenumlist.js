'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MixedEnumList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    MixedEnumList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        ItemsGroup: DataTypes.STRING(50),
        Name: DataTypes.STRING(50),
        Description: DataTypes.STRING,
        MdContent: DataTypes.STRING,
        Active: DataTypes.BOOLEAN,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'mixedenumlist',
    });
    return MixedEnumList;
};
