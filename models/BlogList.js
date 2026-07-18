'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class BlogList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    BlogList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        MenuName: DataTypes.STRING(50),
        HtmlContent: DataTypes.STRING,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'bloglist',
    });
    return BlogList;
};
