const courseModel = require("../models/courseModel");

exports.createCourse = async (req, res) => {
      



    try {

        const { title, description, thumbnail,price } = req.body;
        


        const result = await courseModel.createCourse(

            title,

            description,
            price,

            thumbnail,

            req.user.id

        );

        res.status(201).json({

            success: true,

            message: "Course Created",

            courseId: result.insertId

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.getMyCourses = async(req,res)=>{

    try{

        const courses=await courseModel.getCoursesByInstructor(req.user.id);

        res.json({

            success:true,

            courses

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

exports.updateCourse = async(req,res)=>{

    try{

        const {title,description,thumbnail}=req.body;

        await courseModel.updateCourse(

            req.params.id,

            title,

            description,

            thumbnail,

            req.user.id

        );

        res.json({

            success:true,

            message:"Course Updated"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

exports.deleteCourse=async(req,res)=>{

    try{

        await courseModel.deleteCourse(

            req.params.id,

            req.user.id

        );

        res.json({

            success:true,

            message:"Course Deleted"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
exports.getAllCourses = async (req, res) => {

    try {

        const courses = await courseModel.getAllCourses();

        res.json({
            success: true,
            courses
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getCourse = async (req, res) => {

    try {

        const course = await courseModel.getCourseById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.json({
            success: true,
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};