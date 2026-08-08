const express = require("express");
const app = express();
const db = require("./utils/db-connection")
const userRoutes = require("./routes/userRoutes")
app.use(express.json());

app.use('/users',userRoutes);



app.listen(3000,(err)=>{
    console.log("Server is running");
})