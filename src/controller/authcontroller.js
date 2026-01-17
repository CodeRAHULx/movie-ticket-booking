const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. basic validation
    if (!name || !email || !password) {
      return res.status(400).json({
        status: "fail",
        message: "All fields are required",
      });
    }

    // 2. check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        status: "fail",
        message: "User already exists",
      });
    }

    // 3. create user
    const user = await User.create({
      name,
      email,
      password,
    });

    // 4. response
    res.status(201).json({
      status: "success",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
// login part
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1.basic validation
    if (!email || !password) {
      return res.status(400).json({
        status: "fail",
        message: "ALl fields are required",
      });
    }
    //  2. check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "user not found",
      });
    }
    // 3. check- password
    // const ispasswordCorrect = await user.correctPassword(
    //   password,
    //   user.password
    // );
    const ispasswordCorrect = await bcrypt.compare(password, user.password);
    if (!ispasswordCorrect) {
      return res.status(401).json({
        status: "fail",
        message: "incorrect password",
      });
    }
    // create jwt token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    // 4. response
    res.status(200).json({
      status: "success",
      message: "login successful",
      token,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

exports.getSeatAvailability = async (req, res) => {
  try {
    // Dummy seat availability data for demonstration
    const seatAvailability = {
      totalSeats: 100,
      bookedSeats: 45,
      availableSeats: 55,
    };
    res.status(200).json({
      status: "success",
      data: seatAvailability,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
