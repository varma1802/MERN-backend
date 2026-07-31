const User = require("../Models/user");

const signupUser = async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body;
        const newUser = new User({
            fullName,
            email,
            password,
            confirmPassword,
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            user: savedUser,
        });
    } catch (error) {
        res.status(500).json({
            message: "User registration failed",
            error: error.message,
        });
    }
};
module.exports = { signupUser };
