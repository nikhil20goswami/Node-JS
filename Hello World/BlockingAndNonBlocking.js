const fs = require("fs");
// const os = require("os");

// console.log(os.cpus().length);


// Blocking that means Synchronous 

// let result = fs.readFileSync("./contacts.txt" , 'utf8');
// console.log(result);

// Non-Blocking that means asynchronous 

fs.readFile("./contacts.txt" , 'utf8' , (err , result ) => {
    console.log(result);
});

// Default Thread Pool size = 4
// Max - core cpu 