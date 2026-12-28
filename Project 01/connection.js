const mongoose = require("mongoose");

// Asynchronous helper function to establish MongoDB connection
async function connectMongoDB(url) {
    return mongoose.connect(url);
}

module.exports = {
    connectMongoDB,
};