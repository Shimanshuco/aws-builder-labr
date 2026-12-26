// Builds nodejs-app.zip with files at the ZIP root (works on Windows, macOS, Linux).
const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("nodejs-app.zip");
const zip = archiver("zip");
zip.on("error", (err) => { throw err; });
output.on("close", () => console.log(`nodejs-app.zip ready (${zip.pointer()} bytes)`));
zip.pipe(output);
["app.js", "package.json", "package-lock.json"].forEach((file) => zip.file(file, { name: file }));
["src", "public", ".ebextensions"].forEach((dir) => zip.directory(dir, dir));
zip.finalize();
