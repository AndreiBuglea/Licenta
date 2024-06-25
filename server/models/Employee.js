const mongoose = require('mongoose')

const EmployeeSchema=new mongoose.Schema({
    name: String,
    email:String,
    password: String,
    doctor: String,
    profilePicture: String,  


})

const EmployeeModel=mongoose.model("employees", EmployeeSchema)
module.exports = EmployeeModel
