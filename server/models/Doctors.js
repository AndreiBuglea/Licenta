const mongoose = require('mongoose')

const DoctorsSchema=new mongoose.Schema({
    name: String,
    email:String,
    password: String,
    profilePicture: String,  

})

const DoctorsModel=mongoose.model("doctors", DoctorsSchema)
module.exports = DoctorsModel;
