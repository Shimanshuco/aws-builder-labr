exports.notFound = (req, res) =>
    res.status(404).render("error", { title: "Page not found", detail: "Check the address or go back home." });

exports.errorHandler = (err, req, res, next) => {
    console.error(err);
    res.status(500).render("error", { title: "Server error", detail: "Check the application logs." });
};
