const express = require("express")
const mongoose = require('mongoose')
const cors = require("cors")
const EmployeeModel= require('./models/Employee')
const bcrypt = require("bcrypt")
const asyncHandler = require("express-async-handler");
const QuestionModel = require("./models/Questions")
const Doctors = require("./models/Doctors.js")
const nodemailer = require('nodemailer')
const DoctorsModel = require("./models/Doctors.js")
const multer = require('multer');
const path = require('path');

require("dotenv").config()

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb+srv://Andrei:fWY-jJbcDBK8ZbN@localhost.wz2wft0.mongodb.net/employee");




app.post('/login', asyncHandler(async(req, res) => {
    const {email, password} = req.body;
    const user = await EmployeeModel.findOne({email: email})
    const user2 = await DoctorsModel.findOne({email: email})

    const validUser = user || user2;

   
      if(validUser) {
        if(await bcrypt.compare(password, validUser.password)){
          res.json({ success: true, isDoctor: validUser.doctor });              
          }
          else{
            res.json("the password is incorrect")
        }
            
        }

      else{
          res.json("User not found")
      }

  


    
        
    
    
}))



app.use("/homedoc", require('./router/Homedoc.js'))


app.use('/home', require('./router/Home.js'))



app.post('/register', asyncHandler(async(req, res) => {
    const { passwordv, password, name, email } = req.body;

  if (passwordv !== password) {
    return res.json("The confirmation for password is incorrect");
  }
  if(!name || !email || !password || !passwordv){
    return res.json("All fields must be completed");
  }

  const emailv = await EmployeeModel.findOne({email})
  if(emailv){
    return res.json("Email aready used");
  }
  
  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: 'andrei.buglea02@e-uvt.ro',
      pass: process.env.X,
    },
  });

  const mailoptions = {
    from: {
      name:"qwe",
      address: 'andrei.buglea02@e-uvt.ro',
    }, 
    to: email,
    subject: "Register", 
    text: "Succesfull registration", 
  }
  


    const sendMail = async (transporter,mailoptions) => {
      try{
        await transporter.sendMail(mailoptions)
        console.log("Email send successfully")
      }catch(error){
        console.log(error)
      }
    }

    sendMail(transporter, mailoptions)

  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("Hashed Password: ", hashedPassword);
  let user;

    if (email.endsWith('@med.com')) {
        user = await Doctors.create({
            name,
            email,
            password: hashedPassword,
        })
        .then(() => res.json("Success"))
        .catch(err => res.json(err));
    } else {
        user = await EmployeeModel.create({
            name,
            email,
            password: hashedPassword,
        })
        .then(() => res.json("Success"))
        .catch(err => res.json(err));
      }

}))



const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); 



app.post('/uploadProfilePicture/:email', upload.single('profilePicture'), asyncHandler(async (req, res) => {
  const { email } = req.params;
  const profilePicturePath = req.file.path;

  let user;
  if (email.endsWith('@med.com')) {
    user = await DoctorsModel.findOneAndUpdate(
      { email },
      { $set: { profilePicture: profilePicturePath } },
      { new: true }
    );
  } else {
    user = await EmployeeModel.findOneAndUpdate(
      { email },
      { $set: { profilePicture: profilePicturePath } },
      { new: true }
    );
  }

  if (user) {
    res.json({ message: 'Profile picture updated successfully', user });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
}));


app.get('/user/:email', asyncHandler(async (req, res) => {
  const { email } = req.params;
  let user;
  if (email.endsWith('@med.com')) {
    user = await Doctors.findOne({ email });
  } else {
    user = await EmployeeModel.findOne({ email });
  }
  if (user) {
    res.json({ name: user.name, email: user.email, profilePicture: user.profilePicture, doctor: user.doctor  });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
}));


app.post('/send-email', asyncHandler(async(req, res) => {
  const { message, email, demail } = req.body;

const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: 'andrei.buglea02@e-uvt.ro',
    pass: process.env.X,
  },
});

const mailoptions = {
  from: {
    name:demail,
    address: demail,
  }, 
  to: email,
  subject: "STC", 
  text: message, 
}



  const sendMail = async (transporter,mailoptions) => {
    try{
      await transporter.sendMail(mailoptions)
      console.log("Email send successfully")
    }catch(error){
      console.log(error)
    }
  }

  sendMail(transporter, mailoptions)
}));

app.post('/Send-email', asyncHandler(async(req, res) => {
  const { doctor, message, email } = req.body;

const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: 'andrei.buglea02@e-uvt.ro',
    pass: process.env.X,
  },
});

const mailoptions = {
  from: {
    name:email,
    address: email,
  }, 
  to: doctor,
  subject: "STC", 
  text: message, 
}



  const sendMail = async (transporter,mailoptions) => {
    try{
      await transporter.sendMail(mailoptions)
      console.log("Email send successfully")
    }catch(error){
      console.log(error)
    }
  }

  sendMail(transporter, mailoptions)
}));

app.listen(3001, () => {
    console.log("Server is running")
})
