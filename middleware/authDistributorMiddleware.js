const dbconfig = require('../config/config');
const db = require('../models');


const UserList = db.UserList;


module.exports = authDistributorMiddleware = async (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });

    try {
        const user = await UserList.findOne({ where: { Token: token.split(" ")[1] } });
        if (user && (user.RoleName == "admin" || user.RoleName == "distributor")) { req.user = user; }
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




