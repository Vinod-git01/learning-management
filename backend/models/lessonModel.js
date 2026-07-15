const db = require("../config/db");

// Create Lesson
exports.createLesson = async (
    courseId,
    title,
    videoUrl,
    videoType,
    videoFile
) => {

    const [result] = await db.promise().query(

        `INSERT INTO lessons
        (course_id, title, video_url, video_type, video_file)
        VALUES (?, ?, ?, ?, ?)`,

        [
            courseId,
            title,
            videoUrl,
            videoType,
            videoFile
        ]

    );

    return result;
};

// Get Lessons by Course
exports.getLessonsByCourse = async (courseId) => {

    const [rows] = await db.promise().query(

        `SELECT *
         FROM lessons
         WHERE course_id = ?
         ORDER BY created_at ASC`,

        [courseId]

    );

    return rows;
};

// Delete Lesson
exports.deleteLesson = async (lessonId) => {

    const [result] = await db.promise().query(

        `DELETE FROM lessons
         WHERE id = ?`,

        [lessonId]

    );

    return result;
};