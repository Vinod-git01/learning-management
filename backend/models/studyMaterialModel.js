const db = require("../config/db");

exports.uploadMaterial = async (lessonId, fileName, filePath) => {

    const [result] = await db.promise().query(

        `INSERT INTO study_materials
        (lesson_id,file_name,file_path)
        VALUES(?,?,?)`,

        [lessonId, fileName, filePath]

    );

    return result;
};

exports.getMaterial = async (lessonId) => {

    const [rows] = await db.promise().query(

        `SELECT *
         FROM study_materials
         WHERE lesson_id=?`,

        [lessonId]

    );

    return rows;
};