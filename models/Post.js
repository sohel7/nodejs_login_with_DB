const mongoose = require('mongoose');
const Schema = mongoose.Schema; // Correct the casing here

const PostSchema = new Schema({
    body: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId ,  // Mongo DB er user id save korar jonno 
        ref : 'User'
    }
});

const Post = mongoose.model('Post', PostSchema);
module.exports = Post; 
