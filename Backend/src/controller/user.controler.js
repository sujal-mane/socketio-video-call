import { User } from "../Models/userModel.js";
import httpStatus from "http-status";
import bcrypt ,{hash} from "bcrypt";
import crypto from "crypto";

const login =async(req ,res)=>{
    const{username ,password}=req.body;
    if(!username || !password){
        return res.status(httpStatus.BAD_REQUEST).json({message:"username and password are required"});
    }
    try{
      const user= await User.findOne({username});
      if(!user){
        return res.status(httpStatus.Not_FOUND).json({message:"user not found"});
      }
            if(await bcrypt.compare(password,user.password)){
        let token=crypto.randomBytes(20).toString("hex");
        user.token=token;
        await user.save();
        return res.status(httpStatus.OK).json({message:"login successful",token:token});
      }else{
        return res.status(httpStatus.UNAUTHORIZED).json({message:"invalid password"});
      }
    }catch(e){
        return res.status(500).json({message :"something went wrong"});

    }
}
const register = async (req ,res) =>{
    const {name , username ,password} =req.body;
try{
    const exist= await User.findOne({username});
    if(exist){
        return res.status(httpStatus.FOUND).json({message:"user already exists"});
    }
    const hashpass=await bcrypt.hash(password,10);
    const newUser=new User({
        name : name,
        username : username,
        password : hashpass,
});
await newUser.save();
return res.status(httpStatus.CREATED).json({message:"user created successfully"});

}catch(e){
    return res.status(500).json({message :" something went wrong"});
   
}
}
export {login ,register};