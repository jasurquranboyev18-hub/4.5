const fs = require("fs");

function read_file(filename) {
  return JSON.parse(fs.readFileSync(filename, "utf-8"));
}

function write_file(filename, data) {
  fs.writeFileSync(filename, JSON.stringify(data, null, 2), "utf-8");
}

module.exports = { read_file, write_file };


 