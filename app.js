const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const userRouter = require('./router/userRouter')
const postRouter = require('./router/postRouter')
const authRouter = require('./router/authRouter')


const app = express()
app.use(express.json());

app.use('/api/', userRouter);
app.use('/api/', postRouter);
app.use('/api/',authRouter);


// "সার্ভার থেকে ক্লায়েন্টের কাছে ফাইল শেয়ার করতে চাইলে এভাবে API হবে।"এবং উপরে পাথ যোগ করতে হবে।
// to browse from browser:  http://localhost:3000/getFile
// to browse from post man GET : http://localhost:3000/getFile
// app.get('/getFile', (req, res) => {
//     res.sendFile(path.join(__dirname, 'upload', 'image.jpg'))
// })


mongoose.connect('mongodb+srv://soheldb:Sohel%40Rana123@smcluster.gcp2ldy.mongodb.net/smDB?retryWrites=true&w=majority', {
})
    .then(() => {
        console.log('Database connected....')
        app.listen(3000, () => {
            console.log('Server is running..');
        })
    })
    .catch(err => {
        console.log(err);
    })


    //APP LOCATION IN LOCAL MECHINE: D:\2025\MERN\Practical\mern_practice

    // Auth SignUp, SignIn 
    //======================================
    // POST: localhost:3000/api/auth/signUp
    // { "name": "Rana",
    // "email": "rana10@gmail.com",
    // "password": "12345", 
    // "confirmPassword" : "12345"
    // }

    // POST: localhost:3000/api/auth/signIn
    // {
    // "email": "rana9@gmail.com",
    // "password": "12345"
    // }
    // GET: 


// ALL USER URL
//=======================================

// Atlas All postman route

// POST: localhost:3000/api/user ---> Create new User
// GET: localhost:3000/api/users  ---> Get All User
// GET: localhost:3000/api/user/68906836bed355120cc198c1  --> Get user by id
// PATCH: localhost:3000/api/user/68906836bed355120cc198c1 --> Update user by id
// DELETE: localhost:3000/api/user/68906836bed355120cc198c1 --> Delete user by id


    // ALL POST  URL 
    //=====================================
     // Create a new post
     // POST : localhost:3000/api/post
    // Data: 
    // {
    //    "body": "Hello Salman First post post",
    //  "userId": "68946feb3a11ea28b2c5fac9"
    //  }

     // Get All Posts
     // Get: localhost:3000/api/posts

    // get Single post 
    //Get: localhost:3000/api/post/6894920b80d26817f3021c33

    // Get Posts by User ID
// localhost:3000/api/posts/user/68a1bde6c692b73c5ace19fd



//====================DETAILS ===========================

// app.use(express.json());
// 👉 এখানে express এর middleware দেওয়া হয়েছে। এর কাজ হলো incoming request এর body JSON হলে সেটা parse করে req.body এর মধ্যে রাখা।
// 📌 উদাহরণ: POST request এ { "name": "Mahi" } পাঠালে তুমি req.body.name দিয়ে তা ব্যবহার করতে পারবে।


//const app = express() 
// 👉 এখানে আমরা express এর একটা অ্যাপ অবজেক্ট বানাচ্ছি। এর উপর রাউট, middleware, server ইত্যাদি attach করা হয়।


//=================Node.js er sathe   Express keno use kori? =============================================

// ধরা যাক, তোমার কাছে একটা দোকান আছে। সেই দোকানের মধ্যে বিভিন্ন সেকশন বা রুম আছে – যেমন খাবার, কাপড়, এবং জিনিসপত্রের স্টোর।
// এখন, express() হলো সেই দোকানটির মূল অফিস/কাউন্টার। এই কাউন্টার থেকেই তুমি রাউট, middleware, এবং server সব কিছু ম্যানেজ করো।
// রাউট: দোকানে কোন কোন পণ্য কোথায় রাখা হবে তা ঠিক করা।
// middleware: দোকানের ভিতরে ঢোকার সময় যে গেটপাস্ট সিকিউরিটি চেক করা হয়, যেমন তুমি কাপড়ের সেকশনে ঢুকতে চাইলে সেখানকার দরজা খুলে দেয়া।
// server: এ হলো দোকানটি সাধারণ মানুষের জন্য খোলা, যেন কেউ সেবা নিতে আসে।
// তাহলে, যখন তুমি app = express() লিখো, তখন তুমি সেই দোকানের কাউন্টার তৈরি করছো, যেখানে সবকিছু ম্যানেজ হবে।
// এই কাউন্টার থেকে তোমার কাছে আসা সব রিকোয়েস্ট ম্যানেজ করা হবে – যেমন userRouter, postRouter ইত্যাদি সংযুক্ত করা, এবং যেগুলোই তোমার ওয়েব অ্যাপের রাউট এবং কাজগুলোকে চালাবে।


// Express ফ্রেমওয়ার্কে অনেক ধরনের ফাংশন এবং মেথড আছে, যেগুলো তোমরা Node.js অ্যাপ্লিকেশনের মধ্যে ব্যবহার করতে পারো। 
// আমি এখানে কিছু মূল ফাংশনের তালিকা তৈরি করলাম:

// Function/Method	Description	Example
// express()	Express অ্যাপ তৈরি করার জন্য।	const app = express();
// app.use()	Middleware অথবা রাউট  যুক্ত করার জন্য।	app.use(express.json());
// app.get()	HTTP GET রিকোয়েস্ট হ্যান্ডল করার জন্য।	app.get('/users', (req, res) => { res.send('Users list'); });
// app.post()	HTTP POST রিকোয়েস্ট হ্যান্ডল করার জন্য।	app.post('/users', (req, res) => { res.send('User created'); });
// app.put()	HTTP PUT রিকোয়েস্ট হ্যান্ডল করার জন্য (কোনো রিসোর্স আপডেট করতে)।	app.put('/users/:id', (req, res) => { res.send('User updated'); });
// app.delete()	HTTP DELETE রিকোয়েস্ট হ্যান্ডল করার জন্য।	app.delete('/users/:id', (req, res) => { res.send('User deleted'); });
// app.all()	সমস্ত HTTP রিকোয়েস্ট মেথডের জন্য একটি রাউট হ্যান্ডলার সেট করার জন্য।	app.all('*', (req, res) => { res.send('This will catch all types of requests'); });
// app.listen()	সার্ভার চালু করার জন্য।	app.listen(3000, () => { console.log('Server is running on port 3000'); });
// res.send()	ক্লায়েন্টকে একটি রেসপন্স পাঠানোর জন্য।	res.send('Hello, World!');
// res.json()	JSON ফরম্যাটে রেসপন্স পাঠানোর জন্য।	res.json({ name: 'Mahi', age: 36 });
// res.status()	HTTP স্ট্যাটাস কোড সেট করার জন্য।	res.status(404).send('Not found');
// res.redirect()	ক্লায়েন্টকে অন্য URL এ রিডাইরেক্ট করার জন্য।	res.redirect('/home');
// req.params	URL প্যারামিটার থেকে তথ্য পাওয়ার জন্য।	req.params.id (যেমন /users/:id)
// req.query	URL এর query string থেকে ডেটা পাওয়ার জন্য।	req.query.name (যেমন /search?name=Mahi)
// req.body	POST বা PUT রিকোয়েস্টে পাঠানো ডেটা পাওয়ার জন্য।	req.body.name (যেমন { "name": "Mahi" })
// next()	Middleware চেইন চালানোর জন্য পরবর্তী function কল করতে।	next(); (middleware এর মধ্যে পরবর্তী function চালাতে)
// app.param()	URL প্যারামিটার হ্যান্ডল করার জন্য।	app.param('id', (req, res, next, id) => { console.log(id); next(); });



//====================   Node.js vs Express:  ==============================================

// 👉ধরা যাক, তুমি একটা web server তৈরি করতে চাও যা "Hello, World!" দেখাবে। তুমি যদি শুধুমাত্র Node.js ব্যবহার করতে,
//  তবে তোমাকে অনেক কোড লিখতে হতো। কিন্তু Express দিয়ে তা সহজে করা যায়।
// 1. Node.js দিয়ে ওয়েব সার্ভার তৈরি:

// const http = require('http');  // Node.js এর built-in http module
// const server = http.createServer((req, res) => {
//   res.statusCode = 200;          // 200 মানে request successful
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello, World!');     // রেসপন্সে "Hello, World!" পাঠানো
// });
// server.listen(3000, 'localhost', () => {
//   console.log('Server running at http://localhost:3000/');
// });


// এখানে:
// http.createServer(): একটা সিম্পল HTTP সার্ভার তৈরি করেছে।
// res.end(): HTTP রেসপন্স শেষ করে এবং "Hello, World!" পাঠাচ্ছে।

// 2. Express দিয়ে ওয়েব সার্ভার তৈরি:
// এবার, একই কাজ Express ব্যবহার করে আরও সহজভাবে করা যায়:
// const express = require('express');  // Express ফ্রেমওয়ার্ক ইমপোর্ট
// const app = express();               // Express অ্যাপ তৈরি
// app.get('/', (req, res) => {         // GET রিকোয়েস্টে রেসপন্স পাঠানো
//   res.send('Hello, World!');         // রেসপন্সে "Hello, World!" পাঠানো
// });

// app.listen(3000, () => {             // সার্ভার চালু করা
//   console.log('Server running at http://localhost:3000/');
// });


// এখানে:

// express(): Express অ্যাপ তৈরি করছে।
// app.get(): GET রিকোয়েস্ট হ্যান্ডল করার জন্য।
// res.send(): ক্লায়েন্টকে রেসপন্স পাঠাচ্ছে।



//======================== Full process=============
//localhost:3000/api/auth/signUp

    // { "name": "Rana",
    // "email": "rana5@gmail.com",
    // "password": "12345", 
    // "confirmPassword" : "12345"
    // }


