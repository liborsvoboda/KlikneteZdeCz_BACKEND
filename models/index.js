const dbconfig = require('../config/config');
const { Sequelize, DataTypes } = require('sequelize');


const sequelize = new Sequelize(
    dbconfig.DB,
    dbconfig.USER,
    dbconfig.PASSWORD,
    {
        host: dbconfig.HOST,
        dialect: dbconfig.dialect,
        operatorsAliases: false,
        logging: (...msg) => console.log(msg),
        //logging: true,
        pool: {
            max: dbconfig.pool.max,
            min: dbconfig.pool.min,
            acquire: dbconfig.pool.acquire,
            idle: dbconfig.pool.idle
        },
        dialectOptions: {
            socketPath: "/var/run/mysqld/mysqld.sock"
        },
        define: {
            timestamps: false,
            paranoid: false
        }
    }
);

try {
    sequelize.authenticate().then(function () {
        console.log('Database Connection has been established successfully');
    })
} catch (e) {
    console.error('Unable to connect to the database', e);
}

const db = {};

db.Sequelize = sequelize;
db.sequelize = sequelize;


db.UserList = require('./UserList')(sequelize, DataTypes);
db.RoleList = require('./RoleList')(sequelize, DataTypes);
db.ErrorList = require('./ErrorList')(sequelize, DataTypes);
db.PortalMenuList = require('./PortalMenuList')(sequelize, DataTypes);
db.EmailerList = require('./EmailerList')(sequelize, DataTypes);
db.MixedEnumList = require('./MixedEnumList')(sequelize, DataTypes);
db.MonacoSuggestionList = require('./MonacoSuggestionList')(sequelize, DataTypes);
db.SettingList = require('./SettingList')(sequelize, DataTypes);
db.OnlineToolList = require('./OnlineToolList')(sequelize, DataTypes);
db.FavoriteList = require('./FavoriteList')(sequelize, DataTypes);
db.UserSettingList = require('./UserSettingList')(sequelize, DataTypes);
db.BlogList = require('./BlogList')(sequelize, DataTypes);
db.QuestionList = require('./QuestionList')(sequelize, DataTypes);


//Migration 
//db.sequelize.sync({ force: false })
//.then(() => {
//    console.log('Yes re-sync done')
//})

module.exports = db;
