const mongoose = require('mongoose')

const QuestionSchema=new mongoose.Schema({
    title: String,
    question:  String,
    answers:  [String],
    values: [Number],
    id: String,
    intervals: [
        {
          min: Number,
          max: Number,
          diagnosis: String,
        },
      ],
})

const QuestionModel=mongoose.model("questions", QuestionSchema)
module.exports = QuestionModel;
