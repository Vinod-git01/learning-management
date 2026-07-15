const enrollmentModel = require("../models/enrollmentModel");

exports.enrollCourse = async (req, res) => {

    try {

        const { course_id } = req.body;

        await enrollmentModel.enrollCourse(
            req.user.id,
            course_id
        );

        res.status(201).json({
            success: true,
            message: "Course Enrolled Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.myCourses = async (req, res) => {

    try {

        const courses = await enrollmentModel.getMyCourses(

            req.user.id

        );

        res.json({

            success: true,

            courses

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};