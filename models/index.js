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


//WARNING WRITE require lowerCase file name
db.UserList = require('./userlist')(sequelize, DataTypes);
db.RoleList = require('./rolelist')(sequelize, DataTypes);
db.ErrorList = require('./errorlist')(sequelize, DataTypes);
db.PortalMenuList = require('./portalmenulist')(sequelize, DataTypes);
db.EmailerList = require('./emailerlist')(sequelize, DataTypes);
db.MixedEnumList = require('./mixedenumlist')(sequelize, DataTypes);
db.MonacoSuggestionList = require('./monacosuggestionlist')(sequelize, DataTypes);


//Migration 
//db.sequelize.sync({ force: false })
//.then(() => {
//    console.log('Yes re-sync done')
//})

module.exports = db;
