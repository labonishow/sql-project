
const db = require("../utils/db-connection");
const addData = (req,res)=>{

    const{email,name} = req.body;
    const insertQuery = 'INSERT INTO Users(email,name) VALUES (?,?)';

    db.execute(insertQuery,[email,name],(err)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            db.end();
            return;
        }
        console.log("value has been inserted");
        res.status(200).send(`users with name ${name} successfully added`);
    })
}

const getData = (req,res)=>{
    
    const selectQuery = "SELECT * FROM Users";
    db.execute(selectQuery,(err,result)=>{
      if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        db.end();
        return;
      }
      console.log("values retrived successfully");
      res.status(200).json(result);
    })
}


module.exports = {
    addData,
    getData

}