const mongoose = require('mongoose');
const Schema = mongoose.Schema; // Correct the casing here
const bcrypt = require("bcryptjs")

const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Enter a name'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Enter Email '],
        trim: true,
        unique: [true, ' Email Already Exist'],
        validate: {
            validator: function (value) {
                console.log("Eamil Validation");
                return /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(value);
            },
            message: "Enter a Valid Email"
        }
    },

    password: {
        type: String,
        required: [true, 'Enter A Password'],
        trim: true,

    },

    confirmPassword: {
        type: String,
        required: [true, 'Enter A Confirm Password'],
        trim: true,
        validate: {
            validator: function () {
                // console.log("Password Match:");
                // console.log(this.password === this.confirmPassword)
                return this.password === this.confirmPassword
            },
            message: "Password Does not match"
        }

    },

    role: {
        type: String,
        enum: ['admin', 'manager', 'accountant', 'stuff', 'user'],
        default: 'user'
    }

});

// Password hash kora hobe ebong SAVE er purbe eti  Call hoe 
UserSchema.pre('save', async function (next) {
    try {
        console.log("this: " + this)
        const hashPassword = await bcrypt.hash(this.password, 10);
        this.password = hashPassword;
        this.confirmPassword = '';
    } catch (err) {
        console.log(err)
    }
    next();
});

UserSchema.methods.comparePassword = async function (userPassword, hashPassword) {
    const result = await bcrypt.compare(userPassword, hashPassword);
    return result;
}

// Save er pore jodi find er dorkar hoe ebong sakhane kono va=elidation lage tahole post use hoe 
// UserSchema.post('save', (next) => {
//     console.log('In Post..')
// })

const User = mongoose.model('User', UserSchema);
module.exports = User; 