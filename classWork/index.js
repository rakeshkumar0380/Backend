const fs = require("fs");
fs.writeFile("log.txt","bye bye", {flag:"a" }, (err) => {
    err && console.log(err);
})