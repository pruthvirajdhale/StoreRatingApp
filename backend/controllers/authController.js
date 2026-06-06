const db=require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const register =async(req,res)=>{
    try{
        const {name,email,password,address,role}=req.body;
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=await bcrypt.hash(password,10);
       await db.query(
  `INSERT INTO users(name,email,password,address,role)
   VALUES(?,?,?,?,?)`,
  [name, email, hashedPassword, address, role] 
);
        res.status(201).json({message:"User Registered success"});
    }
    catch(error){
        console.error("Error in user registration",error);
        res.status(500).json({message:"Internal Server Error"});
    }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid Email"
      });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
    message: "Login Successful",
    token,
    role: user.role,
    userId: user.id
});

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};
const changePassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid old password"
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    // UPDATE QUERY
    const [result] = await db.query(
      "UPDATE users SET password = ? WHERE email = ?",
      [hashedPassword, email]
    );

    // 👇 ADD HERE
    console.log(result);

    res.status(200).json({
      message: "Password updated successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};
module.exports = {
  register,
  login,
  changePassword
};
