const User = require('../models/User')


// let users = [
//     {
//         id: 1,
//         name: "Sohel",
//         email: "sohel@gmail.com"
//     }
// ];



// Create new User

let CreateNewUser = async (req, res) => {
    // নতুন ইউজার তৈরি
    let user = new User({
        name: req.body.name,
        email: req.body.email
    });

    try {
        // ডেটাবেসে সেভ করার জন্য await ব্যবহার করা হচ্ছে
        await user.save();

        // সফলভাবে সেভ হলে, ক্লায়েন্টকে রেসপন্স পাঠানো হচ্ছে
        res.status(201).json({ message: "User created successfully", user });
    } catch (err) {
        // কোনো ত্রুটি হলে তা কনসোলে লগ এবং রেসপন্স পাঠানো হচ্ছে
        console.error("Error creating user:", err);
        res.status(500).json({ message: "Failed to create user", error: err.message });
    }
};


// let CreateNewUser = (req, res) => {
//     let user = new User({
//         name: req.body.name,
//         email: req.body.email
//     })

//     user.save()
// }

// Get All User

let getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        console.log(users)
        res.json({
            status: true,
            users
        })
    }
    catch (err) {
        console.log(err);
    }

}

// Get single user
let getSingleUser = async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);
    console.log(user)
    res.json({
        status: true,
        user
    })
}

//update user

let updateUser = async (req, res) => {
    const { id } = req.params;

    try {
        // ইউজারের আইডি দিয়ে ডেটা আপডেট করা
        const user = await User.findByIdAndUpdate(id, req.body, { new: true });

        // যদি কোনো ইউজার না পাওয়া যায়
        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        // ইউজার আপডেট হয়ে গেলে কনসোলে লগ
        console.log("Updated user:", user);

        // সফলভাবে রেসপন্স
        res.json({
            status: true,
            user
        });
    } catch (err) {
        // কোনো ত্রুটি ঘটলে কনসোলে লগ এবং ক্লায়েন্টে ত্রুটির বার্তা পাঠানো
        console.error("Error updating user:", err);
        res.status(500).json({
            status: false,
            message: "Error updating user",
            error: err.message
        });
    }
};


// Delete User

const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ status: false, message: 'User not found' });
        }
        res.status(200).json({ status: true, message: 'User deleted successfully', user });
    } catch (err) {
        console.log(err);
        res.status(500).json({ status: false, message: 'Server Error' });
    }
};






// let deleteUser = async(req, res) => {
//     const { id } = req.params;
//     const user = await User.findByIdAndDelete(id);
//     console.log(user)
//     res.json({
//         status: true,
//         user
//     })
// }


module.exports = {
    getSingleUser,
    getAllUsers,
    CreateNewUser,
    updateUser,
    deleteUser
}