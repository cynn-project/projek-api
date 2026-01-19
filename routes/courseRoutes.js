import express from "express";
import {
 createCourse,
 getAllCourses,
 getCourseById,
 updateCourse,
 deleteCourse
} from "../controller/courseController.js";
import {authenticateToken} from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/",authenticateToken,createCourse);
router.get("/",authenticateToken,getAllCourses);
router.get("/:id",authenticateToken,getCourseById);
router.put("/:id",authenticateToken,updateCourse);
router.delete("/:id",authenticateToken,deleteCourse);

export default router;
