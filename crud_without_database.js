
/*
এখানে CRUD অপারেশান দেখান হয়েছে, কিন্তু কন দাতাবাসে use করা হএ নাই , 
users  নামে একটা ভারিয়াব্লে নিয়ে সেখানে user create, ভিউ, আপডেট , ডিলিট দেখান hoese   
*/

const express = require('express')

const app = express()
app.use(express.json());


let users = [];


// create User  
app.post('/user', (req, res) => {
    console.log(req.body);
    const { name, email } = req.body;
    const id = users.length + 1;

    let newUser = { id, name, email }
    users.push(newUser)
    res.json({
        status: true,
        users
    })
})

// All Users
app.get('/user', (req, res) => {
    res.json({
        status: true,
        users
    })
})

// Get data as single user with id
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    let user;
    for (let i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            user = users[i];
            break;
        }
    }
    res.json({
        status: true,
        user
    })
})


// Update user
app.patch('/user/:id', (req, res) => {
    const { id } = req.params;
    for (i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            users[i].email = req.body.email;
        }
    }
    res.json({
        status: true,
        users
    })
})


// delete user
app.delete('/user/:id', (req, res) => {
    const { id } = req.params;
    users = users.filter(user => user.id != id);

    res.json({
        status: true,
        users
    })

})



// "সার্ভার থেকে ক্লায়েন্টের কাছে ফাইল শেয়ার করতে চাইলে এভাবে API হবে।"এবং উপরে পাথ যোগ করতে হবে।
// to browse from browser:  http://localhost:3000/getFile
// to browse from post man GET : http://localhost:3000/getFile
app.get('/getFile', (req, res) => {
    res.sendFile(path.join(__dirname, 'upload', 'image.jpg'))
})


// //http://localhost:3000/user/100
// app.get('/user/:id', (req, res) => {
//     console.log(req.params);  // এখানে প্যারামিটারটি দেখতে পাবেন
//     const { id } = req.params;
//     console.log(typeof id);
//     res.json({ message: 'This is for Id', id })
// })




// // create 
// app.post('/user', (req, res) => {
//     console.log(req.body);
//     res.json({ message: 'TUser Is created' })
// })


app.listen(3000, () => {
    console.log('Server is running..')

}) 
