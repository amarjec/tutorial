import userModel from "../models/userModel.js";

export const registerUser = async (req, res) => {
    // step1
    const {name, email, password} = req.body;

    // step2 
    if (!name || !email || !password) {
      return res.send({ success: false, message: "Please fill all details" });
    }

    //step3
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.send({ success: false, message: "User already exist!" });
    }

    //step4
    const user = new userModel({ name, email, password });
    await user.save(); 

    return res.json({
      success: true,
      message: "User registered successfully",
      user: { name: user.name, email: user.email },
    });

};