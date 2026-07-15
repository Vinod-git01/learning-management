const lessonModel=require("../models/lessonModel");

exports.createLesson=async(req,res)=>{

    try{

        const{

            course_id,
            title,
            video_type,
            video_url

        }=req.body;

        const video_file=req.file?.filename || null;

        const result=await lessonModel.createLesson(

            course_id,
            title,
            video_url,
             video_type,
            video_file

        );

        res.status(201).json({

            success:true,
            lessonId:result.insertId,
            message:"Lesson Created"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};

exports.getLessons=async(req,res)=>{

    try{

        const lessons=await lessonModel.getLessonsByCourse(

            req.params.courseId

        );

        res.json({

            success:true,

            lessons

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

exports.deleteLesson=async(req,res)=>{

    try{

        await lessonModel.deleteLesson(

            req.params.id

        );

        res.json({

            success:true,

            message:"Lesson Deleted"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};