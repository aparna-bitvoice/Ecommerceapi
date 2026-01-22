const User=require('../models/userModel');
const bcrypt=require("bcryptjs");
const jwt=require('jsonwebtoken');
exports.register=async(req,res)=>
{
    try{
        const {name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser)return res.status(400).json({message:"already existed"});
        const hashedPassword=await bcrypt.hash(password,10);
        await User.create({
   name,
   email,
   password:hashedPassword

        })
          res.status(201).json({ message: "User registered successfully" });

}catch(err){
  res.status(500).json({message:"internal server error"});
}
};

exports.login=async(req,res)=>{
  try{
   const {email,password}=req.body;
   const user=await User.findOne({email});
   if(!user)return res.json({message:"invalid credentials"});
   const validPassword=await bcrypt.compare(password,user.password);
   if(!validPassword)return res.json({message:"invalid"});
   const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
   res.status(201).json({token});

  }catch(err){

 res.json({message:"internal server error"});

  }
}