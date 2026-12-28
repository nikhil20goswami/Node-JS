const express = require("express");
const { connectMongoDB } = require("./connection");
const { logReqRes } = require("./middlewares");
const userRouter = require("./routes/user");

const app = express();
const PORT = 8000;

// Database Connection
connectMongoDB("mongodb://127.0.0.1:27017/youtube-app-1")
    .then(() => console.log("MongoDB Connected!"))
    .catch((err) => console.log("Mongo Error", err));

// Plugin Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

// Mount User Router on base path '/api/users'
app.use("/api/users", userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));