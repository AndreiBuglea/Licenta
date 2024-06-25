const express=require("express")
const asyncHandler = require("express-async-handler");
const QuestionModel = require("../models/Questions")
const AnswerModel = require("../models/Answers")
const router = express.Router()
const nodemailer = require('nodemailer');
const EmployeeModel = require("../models/Employee");
const DoctorsModel = require("../models/Doctors")
require("dotenv").config()



router.route("/employees/:email")
.put( asyncHandler(async(req, res) => {
  const { demail } = req.body;
  const { email } = req.params;
  
  const doctorInfo = await DoctorsModel.find({email: demail}); 
  if (!doctorInfo) {
    return res.status(404).send("Doctor not found");
  }

  console.log("Email:", email);
console.log("Doctor Email:", demail);


  
  const user = await EmployeeModel.findOneAndUpdate(
    { email: email }, 
    { $set: { doctor: demail } }, 
    { new: true } 
  );
  
  
  if (!user) {
    return res.status(404).send("User not found");
  }
  res.send(user); 
}))


router.route("/employees")
.get( asyncHandler(async(req, res) => {
  DoctorsModel.find()
  .then(questions => res.json(questions))
  .catch(err => res.json(err))
  
  
}));



router.route('/:title/:email')
.get( asyncHandler(async(req, res) => {

  const {title} = req.params;
  
  const q = await  QuestionModel.find({title})
  
    .then(q => 
      res.json(q)
      )
    .catch(err => res.json(err))

    
    
    
  }))


.post(asyncHandler(async(req, res) => {
  const { loggedInEmail, answers, score, q, currentDate, sumScore, average } = req.body;
  const { email, title } = req.params;

  try {
    const question = await QuestionModel.findOne({ title });

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const intervals = question.intervals;
    if (!Array.isArray(intervals)) {
      return res.status(500).json({ message: 'Diagnosis intervals are not defined properly' });
    }

    let diagnosis = 'No diagnosis found';
    for (let interval of intervals) {
      if (sumScore >= interval.min && sumScore <= interval.max) {
        diagnosis = interval.diagnosis;
        break;
      }
    }


    const newAnswer = await AnswerModel.create({
      email: email,
      answers: answers,
      score: score,
      q: q,
      title: title,
      currentDate: currentDate,
      sumScore: sumScore,
      diagnosis: diagnosis,
    });


    res.json(newAnswer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
    
  }));

 //--------------------------------------------------------
router.route('/average/:title/:email')
.get(asyncHandler(async (req, res) => {
  const { title, email } = req.params;

  try {
    const answers = await AnswerModel.find({ title, email });

    if (!answers || answers.length === 0) {
      return res.status(404).json({ message: 'No answers found for the specified title and email' });
    }

    const totalSumScore = answers.reduce((sum, answer) => sum + answer.sumScore, 0);

    const averageSumScore = totalSumScore / answers.length;

    res.json({ averageSumScore });
  } catch (err) {
    console.error('Error calculating average score:', err);
    res.status(500).json({ message: 'Server error' });
  }
}));

//---------------------------------------------------------


  module.exports=router