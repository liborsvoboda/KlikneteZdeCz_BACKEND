'use strict';
const {
    Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {
    class PortalMenuList extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    PortalMenuList.init({
        Guid: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, allowNull: false, primaryKey: true },
        ParentGuid: DataTypes.UUID,
        Icon: DataTypes.STRING(50),
        MenuType: DataTypes.STRING(50),
        Sequence: DataTypes.INTEGER,
        Name: DataTypes.STRING(50),
        Description: DataTypes.STRING,
        HtmlContent: DataTypes.STRING,
        JsContent: DataTypes.STRING,
        CssContent: DataTypes.STRING,
        AllowedRoles: DataTypes.STRING(1024),
        AllowedUsers: DataTypes.STRING(4096),
        UserId: DataTypes.INTEGER,
        TimeStamp: 'TIMESTAMP'
    }, {
        sequelize,
        modelName: 'portalmenulist',
    });
    return PortalMenuList;
};
