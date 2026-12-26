const model = require("../models/workshopModel");

exports.check = (req, res) => res.status(200).json(model.getHealth());
