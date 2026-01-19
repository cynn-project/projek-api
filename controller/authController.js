import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const register=async(req,res)=>{
 const {username,password}=req.body;

 const exist=await User.findOne({username});
 if(exist)
  return res.status(409).json({message:"Username sudah ada"});

 const hash=await bcrypt.hash(password,10);

 const user=new User({username,password:hash});
 await user.save();

 res.json({message:"Register berhasil"});
};

export const login=async(req,res)=>{
 const {username,password}=req.body;

 const user=await User.findOne({username});
 if(!user)
  return res.status(401).json({message:"User tidak ada"});

 const valid=await bcrypt.compare(password,user.password);
 if(!valid)
  return res.status(401).json({message:"Password salah"});

 const token=generateToken(user);

 res.json({
  message:"Login berhasil",
  accessToken:token
 });
};

export const profile=(req,res)=>{
 res.json({
  message:"Token valid",
  user:req.user
 });
};
