const express = require("express");
const cookies = require("cookie-parser")
const app = express()
const authRouter = require('./routes/auth.route')
app.use(express.json());
app.use(cookies());

app.use("/api/auth" , authRouter)


module.exports = app;