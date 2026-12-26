module.exports = {
    port: process.env.PORT || 8080,
    appName: process.env.APP_NAME || "AWS Builder Lab",
    message: process.env.WELCOME_MESSAGE || "Successfully deployed on AWS!",
    version: process.env.APP_VERSION || require("../../package.json").version,
    region: process.env.AWS_REGION || "ap-south-1"
};
