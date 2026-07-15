const db = require("../config/db");

exports.enrollCourse = async (studentId, courseId) => {

    const [result] = await db.promise().query(

        `INSERT INTO enrollments
        (student_id,course_id)
        VALUES(?,?)`,

        [studentId, courseId]

    );

    return result;

};

exports.getMyCourses = async (studentId) => {

    const [rows] = await db.promise().query(

        `SELECT

        courses.id,
        courses.title,
        courses.description,
        courses.thumbnail

        FROM enrollments

        JOIN courses

        ON enrollments.course_id=courses.id

        WHERE enrollments.student_id=?`,

        [studentId]

    );

    return rows;

};

exports.isEnrolled = async (studentId, courseId) => {

    const [rows] = await db.promise().query(

        `SELECT *

         FROM enrollments

         WHERE student_id=?

         AND course_id=?`,

        [studentId, courseId]

    );

    return rows.length > 0;

};