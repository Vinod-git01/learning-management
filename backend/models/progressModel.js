const db = require("../config/db");

exports.markCompleted = async (studentId, lessonId) => {

    const [result] = await db.promise().query(

        `INSERT INTO course_progress
        (student_id, lesson_id, completed)
        VALUES (?, ?, true)
        ON DUPLICATE KEY UPDATE completed = true`,

        [studentId, lessonId]

    );

    return result;
};

exports.getProgress = async (studentId) => {

    const [rows] = await db.promise().query(

        `SELECT
            lesson_id,
            completed
        FROM course_progress
        WHERE student_id = ?`,

        [studentId]

    );

    return rows;
};