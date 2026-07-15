const studyMaterialModel = require("../models/studyMaterialModel");

exports.uploadMaterial = async (req, res) => {

    try {

        const { lesson_id } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "PDF file is required"
            });
        }

        await studyMaterialModel.uploadMaterial(

            lesson_id,

            req.file.originalname,

            req.file.filename

        );

        res.status(201).json({

            success: true,

            message: "Study Material Uploaded"

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

exports.getMaterial = async (req, res) => {

    try {

        const material = await studyMaterialModel.getMaterial(

            req.params.lessonId

        );

        res.json({

            success: true,

            material

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};