const fs = require("fs");

// Sync 
// fs.writeFileSync("./test.txt" , "Hello World Sync");

// Async 
// fs.writeFile("./test.txt" , "Hello World Async",(err)=>{});

// Sync Reading  
// const result = fs.readFileSync("./contacts.txt","utf-8");
// console.log(result);

// Async Reading 
// fs.readFile("./contacts.txt" , "utf-8" , (err , result) => {
//     if(err){
//         console.log("Error : " , err);
//     }else{
//         console.log(result);
//     }
// });

// Append File Sync 
// fs.appendFileSync("./test.txt","\nNikhil Puri Goswami ");

// Copy File 
// fs.cpSync("./test.txt","./copy.txt");

// Delete File
// fs.unlinkSync("./copy.txt");

// Statistics
console.log(fs.statSync("./test.txt"));