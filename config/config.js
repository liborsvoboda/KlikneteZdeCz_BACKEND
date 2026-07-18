module.exports = {
    HOST: '127.0.0.1',
    USER: 'root',
    PASSWORD: 'LSvobodA1980/*-+',
    DB: 'c1kliknetezde',
    dialect: 'mysql',

    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    secret: "cf27063640a3f1aa067eecd3ae2025ae377bd2cf",
    httpPort: 3000,
    httpsPort: 3003,
    email: {
        host: "mail.kliknetezde.cz",
        port: 465,
        secure: true,
        auth: {
            user: "backend@kliknetezde.cz",
            pass: "Password2026"
        },
        tls: {
            rejectUnauthorized: false
        },
        pool: true,
        rateLimit: true,
        maxConnections: 5,
        maxMessages: 100
    },
    emailSender:"Portal@KlikneteZde.Cz"
}
