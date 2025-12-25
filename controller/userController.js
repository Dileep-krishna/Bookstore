const users = require("../model/userModel");
const jwt = require("jsonwebtoken");

// register
exports.registerController = async (req, res) => {
  console.log("inside register controller");
  const { username, password, email } = req.body;
  console.log(username, password, email);

  // logic
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      res.status(404).json("User Already Exists.....Please login!!!");
    } else {
      const newUser = new users({
        username,
        email,
        password,
      });
      await newUser.save();
      res.status(200).json(newUser);
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

// login
exports.loginController = async (req, res) => {
  console.log("inside login controller");

  const { email, password } = req.body || {};
  console.log("EMAIL:", email, "PASSWORD:", password);

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  try {
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res
        .status(404)
        .json("User Not Found... Please Register!!!");
    }

    if (existingUser.password !== password) {
      return res.status(401).json("Invalid Credentials");
    }

    const token = jwt.sign(
      {
        userMail: existingUser.email,
        role: existingUser.role,
      },
      process.env.JWTSecretKey,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      user: existingUser,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};


// get all users

exports.getAllUserAdminController = async (req, res) => {
  console.log("inside getAllUserAdminController");
  const userMail = req.payload;
  try {
    const allUsers = await users.find({ email: { $ne: userMail } });
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(500).json(error);
  }
};

// update admin profile
exports.updateAdminProfileController = async (req, res) => {
  console.log("Inside updateAdminProfileController");

  const { username, password, profile } = req.body
  

  const updateProfile = req.file ? req.file.filename : profile;

  const email = req.payload;
  const role = req.role

  try {
    const updateAdmin = await users.findOneAndUpdate({email},{username, password, role, profile:updateProfile,email},{new:true})
    res.status(200).json(updateAdmin)
  } catch (error) {
    res.status(500).json(error);
  }
};
