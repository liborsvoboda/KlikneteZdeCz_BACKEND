module.exports = {
    apps: [{
        name: "KlikneteZde.Cz API",
        script: "./server.js",
        args: "",
        error_file: "./logs/err.log",
        out_file: "./logs/out.log",
        watch: ["routes", "models", "controllers", "config", "sslcert"],
        watch_delay: 1000,
        ignore_watch: ["public", "static", "node_modules", "logs", "*.log"],
    }]
}