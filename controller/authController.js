const User = require('../models/User');
const jwt = require('jsonwebtoken');

//  Registration er jonno Ja Ja Korte hobe
//============================================
// Sign up korar jonno amra ja ja klorbo
// Get data,--> name , Email, password --> req.body
// Model 
// Email validation 
// duplicate Email

// password and confirm Password Match 

// Hash Password --> bycript
// Save data 
//=============================================


//  Login  er jonno Ja Ja Korte hobe
//============================================
// Sign In korar jonno amra ja ja klorbo
// Get data,--> Email, password --> req.body
// check  whether email and password is exist or not
// compare password
//createand send JWT token
//============================================

//  "PROTECT": Login  korar pore je token pabo sei token sara kono post korte parbe na se jonno protect name ekta method banabo
//============================================
// je je kaj korbe ei "PROTECT" a
// Get Token 
//verify Token
//set user data to request
// permission granted
//=============================================


// let Signup= async(req, res)=>{
/*
 new User({
 name:req.body.name,
 email: req,body,email,
 passwrd: req.body.password,
 confirmPassword: req.body.confirmPassword
 })

try{
await user.save();

res.status(201).json({
meggage: 'USer CReaed successfully!
})
}catch(err){

}

*/

//}

let signUp = async (req, res) => {

    // নতুন ইউজার তৈরি
    let user = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        confirmPassword: req.body.confirmPassword
    })

    //  console.log(user)
    try {
        // ডেটাবেসে সেভ করার জন্য await ব্যবহার করা হচ্ছে
        await user.save();

        // সফলভাবে সেভ হলে, ক্লায়েন্টকে রেসপন্স পাঠানো হচ্ছে
        res.status(201).json({ message: "User created successfully", user });
    } catch (err) {
        // কোনো ত্রুটি হলে তা কনসোলে লগ এবং রেসপন্স পাঠানো হচ্ছে
        console.error("Error creating user:", err);
        res.status(500).json({ message: "Failed to create user",
             error: err.message });
    }

}


let signIn = async (req, res) => {

    // Get data,--> Email, password from--> req.body
    const { email, password } = req.body;
    if (!email || !password) {
        return res.json({
            message: "Email or password is incorrect"
        })
    }

    // check  whether email and password is exist or not
    try {
        const user = await User.findOne({ email });
        console.log("User :" + user)
        if (!user) {
            return res.json({
                message: " Incorect Email"
            })
        }
        // compare password

        const result = await user.comparePassword(password, user.password)
        console.log('Result' + result)
        if (!result) {
            return res.json({
                message: "incorrect password"
            })
        }

        //  elase --> Token Create kore
        const token = jwt.sign(
            { id: user._id },
            'this is my secrate kye',
            { expiresIn: '1d' }
        )
        return res.json({
            status: "Success",
            token
        })

    } catch (err) {
        return res.json({
            message: " Email not exist"
        })
    }


}


const protect = async function (req, res, next) {
    // Get Token
    // verify token 
    // set user data to request 
    //

    // console.log(req.headers)  ---> to get the token

    // Get Token
    const token = req.headers.authorization;


    // verify token 
    jwt.verify(token, 'this is my secrate kye', async (err, data) => {
        if (err) {
            return res.json({
                status: 'Failed',
                message: 'Invalied Token Please login again'
            })
        }
        //    console.log(data)

        try {
            const user = await User.findById(data.id)

            if (!user) {
                return res.json({
                    status: 'failed',
                    message: 'User Not found'
                })
            }

            // set user data to req.user
            req.user = user;

            // PERMISSION_GRANTED;
            next()

        } catch (err) {
            return res.json({
                status: 'failed',
                message: 'User Not found'
            })
        }

    })

}


// Permitted To Middleware
const permitedTo = (roles) => {
  return  function(req, res, next) {
        if (roles.includes(req.user.role)) {
          return  next();
        }

        return res.json({
            status: 'failed',
            message: 'Pernission Denied!'
        })
    }

}


module.exports = {
    signUp,
    signIn,
    protect,
    permitedTo
}