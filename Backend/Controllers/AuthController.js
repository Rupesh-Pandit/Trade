const User = require("../schemas/UserSchema.js");
const { createSecretToken } = require("../utils/SecretToken.js");
require("dotenv").config();
const bcrypt = require("bcryptjs");
const {verifyToken} = require("../Middleware/AuthMiddleware.js");

module.exports.Signup = async (req, res, next) => {
  try {
    console.log(req.body);
    const { email, password, username, createdAt } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser)
      return res
        .status(409)
        .json({ message: "User already exists", success: false });

    const user = await User.create({ username, email, password, createdAt });
    const token = createSecretToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "User signed in successfully",
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.log(err);
  }
};

// for login

module.exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.josn({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    console.log(password)
    const auth = await bcrypt.compare(password, user.password);
    console.log(auth);
    if (!auth) {
      return res.status(401).json({
        message: "Incorrect email or password",
      });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: true,
    });

    res.status(201).json({ message: "Usere logged in successfully" });
  } catch (err) {
    console.log(err);
  }
};
