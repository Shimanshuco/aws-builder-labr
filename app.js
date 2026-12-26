const app = require("./src/server");
const config = require("./src/config");

app.listen(config.port, "0.0.0.0", () => {
    console.log(`Server running on port ${config.port}`);
});
