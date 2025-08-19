

const myFile = require('fs');
// myFile.unlinkSync('coremodule.html');
// myFile.readFileSync('coremodule.pdf');
// console.log("File read successfully");





// myFile.writeFileSync("coremodule.html", '<h1>Hello, World!</h1>');
// myFile.readFileSync("coremodule.html");
const fs = require('fs');

const data = fs.readFileSync('coremodule.pdf', 'utf8');
console.log(data);

// let fs = require('fs').readFileSync;
// fs("coremodule.txt");