const dbconfig = require('../config/config');
const db = require('../models');


const UserList = db.UserList;


module.exports = authDeveloperMiddleware = async (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });

    try {
        //Source URL Domain:port: "localhost:3000" console.log(req.rawHeaders[1]);
        //Router PATH req.originalUrl = /api/user/id
        //Router METHOD req.method GET,POST,etc..

        //const decoded = jwt.verify(token.split(" ")[1], dbconfig.secret); req.user = decoded;
        const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });
        if (user && (user.RoleName == "admin" || user.RoleName == "developer")) { req.user = user; }
        else { res.status(400).json({ message: 'Invalid token' }); }
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid token' });
    }
};

// module.exports = function isAuthorizedMiddleware(req, res, next) {
//     if (!req.user) {
//         return res.status(401).send({ message: "Unauthorized" });
//     }
//     next();
// }




