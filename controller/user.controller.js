const user = require('../model/userModel');
const userModel =  require('../model/userModel');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerApi = async (req, res)=>{

    const{userName, userEmail, userPassword} = req.body;

    try{

        if( !userName || !userEmail || !userPassword ){
            return res.status(400).json({message: "All fields are required"});
        }

        const emailCheck = await userModel.findOne({userEmail});

        if(emailCheck){
             return res.status(400).json({message: "User account already exists"});
        }

        const hashedPassword = await  bcrypt.hash(userPassword, 10);

        const newUser = new userModel({userName, userEmail, userPassword:hashedPassword, userRole: "user"});
        await newUser.save();
        res.status(201).json({message: "User Account Created Successfully"});

    }
    catch(err){
        res.status(500).json({message: "Registration Failed"});
    }
};

const loginApi =async(req, res)=>{

    const {userEmail, userPassword}= req.body;
    const user = await userModel.findOne({userEmail});
    if(!user){
         return res.status(404).json({message: "User account not found, please register first"});
    }

    const checkPassword= await bcrypt.compare(userPassword, user.userPassword);
    if(!checkPassword){
         return res.status(401).json({message: "Password Mismatch"});
    }

    const token =jwt.sign(
        {
            userId:user._id,
            name:user.userName,
            email:user.userEmail,
            role:user.userRole

        }, process.env.key, {expiresIn:'24h'}
    )
       res.status(200).json({message: "Login Successful", token: token});

}


module.exports= {registerApi,loginApi};