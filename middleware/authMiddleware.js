const jwt=require("jsonwebtoken");
const auth=async(req,res,next)=>{
      const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.json({message:"Access denied, token missing"});
    try{
     const decoded=jwt.verify(token,process.env.JWT_SECRET);
req.userId=decoded.id;
next();
    }catch(err){
return res.json({message:"invalid token"});
    }

}
module.exports=auth;