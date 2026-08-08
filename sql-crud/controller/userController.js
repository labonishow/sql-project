
const db = require("../utils/db-connection");
const addData = (req,res)=>{

    const{email,name} = req.body;
    const insertQuery = 'INSERT INTO Users(email,name) VALUES (?,?)';

    db.execute(insertQuery,[email,name],(err)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            //connection.end();
            return;
        }
        console.log("value hasbeen inserted");
        res.status(200).send(`users with name ${name} successfully added`);
    })
}

const updateData = (req,res)=>{
    const {id} = req.params;
    const {email,name} = req.body;
    const updateQuery = "UPDATE Users SET name=?,email=? WHERE id = ?";

    db.execute(updateQuery,[email,name,id],(err,result)=>{
        if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        //db.end();
        return;
        }

        if(result.affectedRows===0){
            res.status(404).send("student Not Found");
            return;
        }
        res.status(200).send("User has been updated");
    })
}

const deleteData = (req,res)=>{
    const {id} = req.params;
    const deleteQuery = "DELETE FROM Users WHERE id = ?";

    db.execute(deleteQuery,[id],(err,result)=>{
        if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        }

        if(result.affectedRows===0){
            res.status(404).send("student Not Found");
            return;
        }
        res.status(200).send(`User with ${id} is deleted`);
    })
}












module.exports = {
    addData,
    updateData,
    deleteData
}