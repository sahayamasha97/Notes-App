const express = require("express");
const app= express();
const cors = require("cors");
require ("dotenv").config();
app.use(cors());
app.use(express.json());
const {dbConnection} = require('./config/dbconnection.config');
const authrouter = require("./router/router");
app.use(authrouter);



dbConnection();
app.listen(process.env.port, ()=>{

    console.log("server is running on port:", process.env.port);

})