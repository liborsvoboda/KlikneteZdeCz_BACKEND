const dbconfig = require('./config');

module.exports = swaggerOptions = {
    failOnErrors: true,
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'KlikneteZde.Cz API',
            summary: "KlikneteZde.Cz API Manager",
            version: '1.0.0',
            description: 'NodeJS Api Web Server KlikneteZde.Cz',
            termsOfService: "https://example.com/terms/",
            contact: {
                name: 'Libor Svoboda',
                url: 'https://kliknetezde.cz',
                email: 'sales@kliknetezde.cz'
            },
            servers: [`http://localhost:${dbconfig.httpsPort}`]
        },
        host: `localhost:${dbconfig.httpsPort}`,
        basePath: '/',
        components: {
            securitySchemes: {
                basicAuth: {
                    type: 'http',
                    scheme: 'basic',
                },
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: [
        './routes/RoleAuthRoute.js',
        './routes/RoleUnAuthRoute.js',

        './routes/UserAuthRoute.js',
        './routes/UserUnAuthRoute.js',

        './routes/ErrorAuthRoute.js',
        './routes/ErrorUnAuthRoute.js',

        './routes/PortalMenuAuthRoute.js',
        './routes/PortalMenuUnAuthRoute.js',

        './routes/EmailerAuthRoute.js',
        './routes/EmailerUnAuthRoute.js',

        './routes/MixedEnumAuthRoute.js',
        './routes/MixedEnumUnAuthRoute.js',

        './routes/MonacoSuggestionAuthRoute.js',
        './routes/MonacoSuggestionUnAuthRoute.js',

        './routes/SettingAuthRoute.js',
        './routes/SettingUnAuthRoute.js',

        './routes/OnlineToolAuthRoute.js',
        './routes/OnlineToolUnAuthRoute.js',

        './routes/FavoriteAuthRoute.js',
        './routes/FavoriteUnAuthRoute.js',

        './routes/UserSettingAuthRoute.js',
        './routes/BlogUnAuthRoute.js',

        './routes/QuestionAuthRoute.js',
    ]
}