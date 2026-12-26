const router = require("express").Router();
const home = require("../controllers/homeController");
const health = require("../controllers/healthController");

router.get("/", home.home);
router.get("/status", home.status);
router.get("/health", health.check);

module.exports = router;
