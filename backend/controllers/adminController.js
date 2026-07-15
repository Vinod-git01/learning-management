const userModel = require("../models/userModel");
const courseModel = require("../models/courseModel");

exports.getStudents = async(req,res)=>{

    try{

        const students = await userModel.getUsersByRole("student");

        res.json({

            success:true,

            students

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

exports.getInstructors = async(req,res)=>{

    try{

        const instructors = await userModel.getUsersByRole("instructor");

        res.json({

            success:true,

            instructors

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
exports.getDashboard = async (req, res) => {

    try {

        const students = await userModel.getStudentCount();

        const instructors = await userModel.getInstructorCount();

        const courses = await courseModel.getCourseCount();

        res.json({

            success: true,

            data: {

                students,

                instructors,

                courses

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};