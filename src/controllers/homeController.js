const model = require("../models/workshopModel");

exports.home = (req, res) => res.render("home", { title: "Home", ...model.getHome() });
exports.status = (req, res) => res.render("status", { title: "Status", status: model.getStatus() });
