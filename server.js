//'use strict';
//https://expressjs.com/en/starter/examples.html

let fs = require('fs');
let http = require('http');
let https = require('https');
var privateKey = fs.readFileSync('sslcert/kliknetezde.cz-le.key', 'utf8');
var certificate = fs.readFileSync('sslcert/kliknetezde.cz-le.crt', 'utf8');
let credentials = { key: privateKey, cert: certificate };

const dbconfig = require('./config/config');
const swaggerOptions = require('./config/swagger.js');
let nodemailer = require('nodemailer');

const bodyParser = require('body-parser');
const cors = require('cors');
const express = require('express');
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUI = require('swagger-ui-express');
const cookieParser = require('cookie-parser')


const errorController = require('./controllers/ErrorController');


const userAuthRouter = require('./routes/UserAuthRoute.js');
const userUnAuthRouter = require('./routes/UserUnAuthRoute.js');
const roleAuthRouter = require('./routes/RoleAuthRoute.js');
const roleUnAuthRouter = require('./routes/RoleUnAuthRoute.js');
const errorAuthRouter = require('./routes/ErrorAuthRoute.js');
const errorUnAuthRouter = require('./routes/ErrorUnAuthRoute.js');
const portalMenuAuthRouter = require('./routes/PortalMenuAuthRoute.js');
const portalMenuUnAuthRouter = require('./routes/PortalMenuUnAuthRoute.js');
const emailerUnAuthRouter = require('./routes/EmailerUnAuthRoute.js');
const emailerAuthRouter = require('./routes/EmailerAuthRoute.js');
const mixedEnumUnAuthRouter = require('./routes/MixedEnumUnAuthRoute.js');
const mixedEnumAuthRouter = require('./routes/MixedEnumAuthRoute.js');
const monacoSuggestionUnAuthRouter = require('./routes/MonacoSuggestionUnAuthRoute.js');
const monacoSuggestionAuthRouter = require('./routes/MonacoSuggestionAuthRoute.js');
const settingUnAuthRouter = require('./routes/SettingUnAuthRoute.js');
const settingAuthRouter = require('./routes/SettingAuthRoute.js');
const onlineToolUnAuthRouter = require('./routes/OnlineToolUnAuthRoute.js');
const onlineToolAuthRouter = require('./routes/OnlineToolAuthRoute.js');
const favoriteUnAuthRouter = require('./routes/FavoriteUnAuthRoute.js');
const favoriteAuthRouter = require('./routes/FavoriteAuthRoute.js');
const userSettingAuthRouter = require('./routes/UserSettingAuthRoute.js');
const blogUnAuthRouter = require('./routes/BlogUnAuthRoute.js');
const questionAuthRouter = require('./routes/QuestionAuthRoute.js');



const authMiddleware = require('./middleware/authMiddleware.js');
const authAdminMiddleware = require('./middleware/authAdminMiddleware.js');
const authDeveloperMiddleware = require('./middleware/authDeveloperMiddleware.js');
const authDistributorMiddleware = require('./middleware/authDistributorMiddleware.js');

const app = express();



//middleware
//https://expressjs.com/en/guide/writing-middleware.html
let corsOptions = {
    origin: [`https://portal.kliknetezde.cz`, `https://portal.kliknetezde.cz:${dbconfig.httpPort}`, `https://portal.kliknetezde.cz:${dbconfig.httpsPort}`],
    optionsSuccessStatus: 200
}

const staticOptions = { dotfiles: 'ignore', etag: false, extensions: ['htm', 'html'],
    index: false, maxAge: '1d', redirect: false,
    setHeaders(res, path, stat) { res.set('x-timestamp', Date.now()) }
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static('public', staticOptions)); //PUBLIC Directory

//Error Handler
app.use(async (err, req, res, next) => {
    console.error(err.stack);
    req.body.ErrorMessage = err.stack;
    await errorController.addError(req, res);
    res.status(500).send('Something broke!')
});



//routers
app.use('/api/userAuth', authAdminMiddleware, userAuthRouter);
app.use('/api/userUnAuth', userUnAuthRouter);

app.use('/api/roleAuth', authAdminMiddleware, roleAuthRouter);
app.use('/api/roleUnAuth', roleUnAuthRouter);

app.use('/api/errorAuth', authMiddleware, errorAuthRouter);
app.use('/api/errorUnAuth', errorUnAuthRouter);

app.use('/api/portalMenuAuth', authDeveloperMiddleware, portalMenuAuthRouter);
app.use('/api/portalMenuUnAuth', portalMenuUnAuthRouter);

app.use('/api/emailerAuth', authMiddleware, emailerAuthRouter);
app.use('/api/emailerUnAuth', emailerUnAuthRouter);

app.use('/api/mixedEnumAuth', authAdminMiddleware, mixedEnumAuthRouter);
app.use('/api/mixedEnumUnAuth', mixedEnumUnAuthRouter);

app.use('/api/monacoSuggestionAuth', authDeveloperMiddleware, monacoSuggestionAuthRouter);
app.use('/api/monacoSuggestionUnAuth', monacoSuggestionUnAuthRouter);

app.use('/api/settingAuth', authAdminMiddleware, settingAuthRouter);
app.use('/api/settingUnAuth', settingUnAuthRouter);

app.use('/api/onlineToolAuth', authDeveloperMiddleware, onlineToolAuthRouter);
app.use('/api/onlineToolUnAuth', onlineToolUnAuthRouter);

app.use('/api/favoriteAuth', authMiddleware, favoriteAuthRouter);
app.use('/api/favoriteUnAuth', favoriteUnAuthRouter);

app.use('/api/userSettingAuth', authMiddleware, userSettingAuthRouter);
app.use('/api/blogUnAuth', blogUnAuthRouter);

app.use('/api/questionAuth', authMiddleware, questionAuthRouter);

//Static Files
 app.use('/static/', function (req, res, next) {
     if (req.method.toLowerCase() !== 'get') { next(); return; }
     res.sendFile(__dirname + '/assets' + req.path);
 });




//swagger
const swaggerDocs = swaggerJSDoc(swaggerOptions);
app.use('/Docs', swaggerUI.serve, swaggerUI.setup(swaggerDocs, {
    explorer: false
}));


//RENDERING
//app.render('email', (err, html) => {
    // ...
//});



//SETTING
app.set('title', 'KlikneteZde.Cz API Server')


//FILES
//res.download('/report-12345.pdf')


//Server START
// app.listen(dbconfig.port, () => {
//     console.log(`server is running on port ${dbconfig.port}`);
// });

let httpServer = http.createServer(app);
let httpsServer = https.createServer(credentials, app);

httpServer.listen(dbconfig.httpPort);
httpsServer.listen(dbconfig.httpsPort);
console.log(`http server is running on port ${dbconfig.httpPort}`);
console.log(`https server is running on port ${dbconfig.httpsPort}`);