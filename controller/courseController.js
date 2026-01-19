import Course from "../models/Course.js";

export const createCourse=async(req,res)=>{
 const course=new Course(req.body);
 await course.save();
 res.json(course);
};

export const getAllCourses=async(req,res)=>{
 const data=await Course.find();
 res.json(data);
};

export const getCourseById=async(req,res)=>{
 const data=await Course.findById(req.params.id);
 res.json(data);
};

export const updateCourse=async(req,res)=>{
 const data=await Course.findByIdAndUpdate(
  req.params.id,
  req.body,
  {new:true}
 );
 res.json(data);
};

export const deleteCourse=async(req,res)=>{
 await Course.findByIdAndDelete(req.params.id);
 res.json({message:"Deleted"});
};
