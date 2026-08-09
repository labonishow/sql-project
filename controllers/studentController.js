const db = require("../utils/db-connection");
const Student = require("../models/students")

const addStudent = async(req, res) => {
    try{
          const {name,email,age} = req.body;
          const student = await Student.create({
            name:name,
            email:email,
            age:age
          });
          res.status(201).send(`User with name:${name} is created!`)
    }catch(err){
          res.status(500).send('unable to make an entry');    
    }
};

const updateStudent = async(req, res) => {
    try{
          const {id} = req.params;     
          const {name,email,age} = req.body;
          const student = await Student.findByPk(id);
            if(!student){
                  res.status(404).send("User is Not Found");
            }
            student.name = name;
            student.email = email;
            student.age = age;
            await student.save();
          res.status(200).send(`User has been updated!`)
    }catch(err){
          res.status(500).send('unable cannot be updated!');    
    }
};

const deleteStudent = async(req, res) => {
    try{
          const {id} = req.params;
          const student = await Student.destroy({
            where:{
                  id:id
            }
          });
          if(!student){
            res.status(404).send("User is not found");
          }
          res.status(200).send(`User is deleted`)
    }catch(err){
          res.status(500).send('error encounted while deleting');    
    }
};


module.exports = {addStudent,updateStudent,deleteStudent}