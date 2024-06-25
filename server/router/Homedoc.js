const express = require("express")
const router = express.Router()
const asyncHandler = require("express-async-handler");
const QuestionModel = require("../models/Questions")
const EmployeeModel = require("../models/Employee")
const AnswerModel = require("../models/Answers")


router.route('/form')
.post(asyncHandler(async (req, res) => {
  const  { n }  = req.body;

  try {
    const questionExists = await QuestionModel.findOne({question: n.question});

    if (questionExists) {
      return res.json({ success: false, message: 'Question already added' });
    }

    const createdQuestion = await QuestionModel.create({
      title: n.title,
      question: n.question,
      answers: n.answers,
      values: n.values,
      id: n.id,
    });

    console.log('Question created');
    res.json({ success: true, message: 'Success' });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: 'Error adding question', error: err.message });
  }
}));


router.route("/form/:question")
.get(asyncHandler(async (req, res) => {
  const { question } = req.params;

    const questionExists = await QuestionModel.findOne({ id: question });
    res.json(questionExists)

}))


router.route("/incercare/:title")
.get(asyncHandler(async (req, res) => {
  const { question } = req.params;

    const questionExists = await QuestionModel.findOne({ question: question });
    res.json(questionExists)

}))


router.route("/form/:ID")
.put(asyncHandler(async(req,res) => {
  
  const { ID } = req.params;

  const { title, question, answers, values, id } = req.body;


  const questionExists = await QuestionModel.find({id: id}); 
if (!questionExists) {
  return res.status(404).send("Question not found");
}

console.log("Title:", title);
console.log("Question:", question);
console.log("Answers:", answers);
console.log("Values:", values);
console.log("id:", id);



  const updatedQuestion = await QuestionModel.findOneAndUpdate(
    {id: ID},
    {  $set: {title: title, question: question, answers: answers, values: values, id: id} }, 
    { new: true }
    );

  if (!updatedQuestion) {
    return res.status(404).send("Question not found");
  }

  res.send(updatedQuestion);


}));








router.route("/questions")
  .get( asyncHandler(async(req, res) => {
    try {
      const uniqueTitles = await QuestionModel.distinct('title');
      res.json(uniqueTitles);
    } catch (err) {
      res.json(err);
    }
    
    
  }))


  

  router.route("/results/:email")
  .get( asyncHandler(async(req, res) => {

    const {email} = req.params

    EmployeeModel.find({doctor: email})
    .then(questions => res.json(questions))
    .catch(err => res.json(err))
    
    
  }))


  router.route("/questions/:title")
  .get( asyncHandler(async(req, res) => {
    const {title} = req.params;
    
    const q = await QuestionModel.find({ title })
    .then(q => res.json(q))
    .catch(err => res.json(err))
    

    if (!q) {
      return res.status(404).json({ success: false, message: 'Title not found' });
    }
    

    
    
  }))
  .delete(asyncHandler(async (req, res) => {
    const { question } = req.body;
    
   console.log("jbbrfj ", question)
    await QuestionModel.deleteOne({
      question:question
    })
    res.send("Success")
    
   
  }));

  router.route("/complete/:email")
  .get( asyncHandler(async(req, res) => {
    
    const { email } = req.params;

    const userAnswers = await AnswerModel.find({ email }).distinct('title');
    
    const user = await EmployeeModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ titles: userAnswers, name: user.name });
    
    
  }))

  
  router.route("/user-details/:email/:title")
  .get(asyncHandler(async(req, res) => {
    const { email, title } = req.params;

    const userAnswers = await AnswerModel.find({ email, title });

    if (!userAnswers || userAnswers.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const user = await EmployeeModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const userDetails = userAnswers.map(answer => ({
      ...answer._doc, 
      name: user.name, 
    }));

    res.json({
      name: user.name,
      userAnswers: userDetails
    });
  }));


router.route("/user-details/:email/:title/graphics")
  .get(asyncHandler(async(req, res) => {
    const { email,title } = req.params;

    const userAnswers = await AnswerModel.find({ email, title });

    if (!userAnswers) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json(userAnswers);
  }));


  router.route("/average-score/:title")
  .get(asyncHandler(async (req, res) => {
    const { title } = req.params;

    const averageScores = await AnswerModel.aggregate([
      { $match: { title } },
      { $group: { _id: "$email", averageScore: { $avg: "$sumScore" } } }
    ]);

    res.json(averageScores);
  }));


  router.route("/user-response/:email/:title")
  .get(asyncHandler(async (req, res) => {
    const { email, title } = req.params;

    try {
      const userAnswers = await AnswerModel.find({ email, title });

      if (!userAnswers || userAnswers.length === 0) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      const user = await EmployeeModel.findOne({ email });

      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      const sortedUserAnswers = userAnswers.sort((a, b) => new Date(b.currentDate) - new Date(a.currentDate));

      const latestAnswer = sortedUserAnswers[0];

      const userDetails = {
        ...latestAnswer._doc, 
        name: user.name, 
      };

      const totalSumScore = userAnswers.reduce((sum, answer) => sum + answer.sumScore, 0);

      const averageSumScore = totalSumScore / userAnswers.length;

      res.json({
        name: user.name,
        latestUser: userDetails, 
        average: averageSumScore, 
      });
    } catch (err) {
      console.error('Error fetching user answers:', err);
      res.status(500).json({ message: 'Server error' });
    }
  }));

  router.route("/update-average/:email/:title")
  .put(asyncHandler(async (req, res) => {
    const { email, title } = req.params;
    const { average } = req.body;

    try {
      await AnswerModel.updateMany(
        { email, title },
        { $set: { averageScore: average } }
      );
      res.json({ success: true, message: 'Average score updated successfully' });
    } catch (err) {
      console.error('Error updating average score:', err);
      res.status(500).json({ message: 'Server error' });
    }
  }));


//-------------------------------------------

router.route("/questions/intervals/:title")
.put(asyncHandler(
  async (req, res) => {
    const { title } = req.params;
    const { intervals } = req.body;
  
    try {
      const result = await QuestionModel.updateMany(
        { title },
        { $set: { intervals } }
      );
  
      if (result.nModified === 0) {
        return res.status(404).json({ message: 'No questions found with the specified title' });
      }
  
      res.status(200).json({ message: 'Intervals updated successfully' });
    } catch (error) {
      console.error('Error updating intervals:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
));


  module.exports=router

