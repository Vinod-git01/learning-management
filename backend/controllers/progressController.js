const progressModel = require("../models/progressModel");

exports.completeLesson = async (req, res) => {

    try {

        await progressModel.markCompleted(

            req.user.id,
            req.body.lesson_id

        );

        res.json({
            success: true,
            message: "Lesson Completed"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getProgress = async (req, res) => {

    try {

        const progress = await progressModel.getProgress(req.user.id);

        res.json({
            success: true,
            progress
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};