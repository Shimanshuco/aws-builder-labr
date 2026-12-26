const config = require("../config");

const steps = [
    ["Laptop", "Node.js, Express and a ZIP package"],
    ["Elastic Beanstalk", "Deploys and manages the environment"],
    ["Amazon EC2", "NGINX forwards requests to Node.js"],
    ["CloudWatch", "Logs and monitoring"],
    ["Public URL", "Anyone can open the app"]
];

exports.getHome = () => ({ ...config, steps });

exports.getHealth = () => ({ status: "healthy", application: config.appName });

exports.getStatus = () => ({
    Version: config.version,
    "Node.js": process.version,
    Region: config.region,
    Uptime: `${Math.floor(process.uptime())} seconds`
});
