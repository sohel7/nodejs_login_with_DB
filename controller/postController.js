const Post = require('../models/Post');
const User = require('../models/User');



// Create new Post

let CreateNewPost = async (req, res) => {
    let post = new Post({
        body: req.body.body,
        userId: req.body.userId
    });

    try {
        await post.save();
        res.status(201).json({ message: "Post created successfully", post });
    } catch (err) {
        console.error("Error creating user:", err);
        res.status(500).json({ message: "Failed to create post", error: err.message });
    }
};

// Get All Post

let getAllPost = async (req, res) => {
    try {
        const posts = await Post.find();
        console.log(posts)
        res.json({
            status: true,
            posts
        })
    }
    catch (err) {
        console.log(err);
    }

}

// Get single Post 
// Get: localhost:3000/api/post/6894920b80d26817f3021c33
let getSinglePost = async (req, res) => {
    try {
        const { id } = req.params;
        let post = await Post.findById(id).populate('userId');
        if (!post) {
            return res.status(404).json({
                status: false,
                message: "post not found"
            });
        }

        return res.json({
            status: true,
            post
        });
    } catch (err) {
        // Handle any errors
        console.error("Error fetching post:", err);
        return res.status(500).json({
            status: false,
            message: "Failed to get the post",
            error: err.message
        });
    }
};


// Get Posts by User ID
// localhost:3000/api/posts/user/68a1bde6c692b73c5ace19fd
let getPostsByUserId = async (req, res) => {
    try {
        const { userId } = req.params;  // Get userId from request params
        let posts = await Post.find({ userId }).populate('userId');  // Find posts by userId

        if (posts.length === 0) {
            return res.status(404).json({
                status: false,
                message: "No posts found for this user"
            });
        }

        return res.json({
            status: true,
            posts
        });
    } catch (err) {
        // Handle any errors
        console.error("Error fetching posts:", err);
        return res.status(500).json({
            status: false,
            message: "Failed to get the posts",
            error: err.message
        });
    }
};




//update Post

let updatePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findByIdAndUpdate(id, req.body, { new: true });

        if (!post) {
            return res.status(404).json({
                status: false,
                message: "Post not found"
            });
        }

        console.log("Updated user:", post);

        res.json({
            status: true,
            post
        });
    } catch (err) {
        console.error("Error updating post:", err);
        res.status(500).json({
            status: false,
            message: "Error updating post",
            error: err.message
        });
    }
};

// Delete Post

let deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        // Attempt to find and delete the post by ID
        const post = await Post.findByIdAndDelete(id);

        // Check if the post was found and deleted
        if (!post) {
            return res.status(404).json({
                status: false,
                message: "Post not found"
            });
        }

        // Log the deleted post to the console for confirmation
        console.log("Deleted post:", post);

        // Return the response only once
        return res.json({
            status: true,
            message: "Post deleted successfully",
            post
        });

    } catch (err) {
        // Handle errors and log the error message
        console.error("Error deleting post:", err);
        return res.status(500).json({
            status: false,
            message: "Failed to delete the post",
            error: err.message
        });
    }
};



// // Delete Post

// let deletePost = async (req, res) => {
//     try {
//         const { id } = req.params;

//         // Attempt to find and delete the post by ID
//         const post = await Post.findByIdAndDelete(id);

//         // Check if the post was found and deleted
//         if (!post) {
//             return res.status(404).json({
//                 status: false,
//                 message: "Post not found"
//             });
//         }

//         // Log the deleted post to the console for confirmation
//         console.log("Deleted post:", post);

//         return res.json({
//             status: true,
//             message: "Post deleted successfully",
//             post
//         });
//     } catch (err) {
//         // Handle errors and log the error message
//         console.error("Error deleting post:", err);
//         return res.status(500).json({
//             status: false,
//             message: "Failed to delete the post",
//             error: err.message
//         });
//     }
// };






// Delete Post

// let deletePost = async (req, res) => {
//     const { id } = req.params;
//     const post = await Post.findByIdAndDelete(id);
//     console.log(post)
//     res.json({
//         status: true,
//         post
//     })
// }


module.exports = {
    getSinglePost,
    getPostsByUserId,
    getAllPost,
    CreateNewPost,
    updatePost,
    deletePost
}