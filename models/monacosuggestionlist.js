'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class MonacoSuggestionList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    MonacoSuggestionList.init({
        Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, },
        InheritedMonacoLanguageType: DataTypes.STRING(50),
        label: DataTypes.STRING(50),
        kind: DataTypes.INTEGER,
        documentation: DataTypes.STRING,
        insertText: DataTypes.STRING,
        MdContent: DataTypes.STRING,
        Version: DataTypes.INTEGER,
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'monacosuggestionlist',
    });
    return MonacoSuggestionList;
};
