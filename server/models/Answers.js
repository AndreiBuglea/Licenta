const mongoose = require('mongoose')

const AnswerSchema=new mongoose.Schema({
    email: String,
    answers: [String],
    score: [Number],
    q: [String],
    title: String,
    currentDate: String,
    sumScore: Number,
    diagnosis: String,
    averageScore: Number,
})
const AnswerModel=mongoose.model("answers", AnswerSchema)
module.exports = AnswerModel;
