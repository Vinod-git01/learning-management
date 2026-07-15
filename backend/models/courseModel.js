const db = require("../config/db");

exports.createCourse = async (title, description, price, thumbnail, instructorId) => {

    const [result] = await db.promise().query(

        `INSERT INTO courses
        (title,description ,price,thumbnail,instructor_id)
        VALUES(?,?,?,?,?)`,

        [title, description,price, thumbnail, instructorId]

    );

    return result;
};

exports.getCoursesByInstructor = async (instructorId) => {

    const [rows] = await db.promise().query(

        `SELECT *
         FROM courses
         WHERE instructor_id=?`,

        [instructorId]

    );

    return rows;
};

exports.updateCourse = async (id,title,description,thumbnail,instructorId)=>{

    const [result]=await db.promise().query(

        `UPDATE courses
         SET title=?,description=?,thumbnail=?
         WHERE id=? AND instructor_id=?`,

         [title,description,thumbnail,id,instructorId]

    );

    return result;

};

exports.deleteCourse = async(id,instructorId)=>{

    const [result]=await db.promise().query(

        `DELETE FROM courses
         WHERE id=? AND instructor_id=?`,

         [id,instructorId]

    );

    return result;

};
exports.getAllCourses = async () => {

    const [rows] = await db.promise().query(
        `SELECT
            c.id,
            c.title,
            c.description,
            c.thumbnail,
            u.name AS instructor
        FROM courses c
        JOIN users u
            ON c.instructor_id = u.id
        ORDER BY c.created_at DESC`
    );

    return rows;
};

exports.getCourseById = async (id) => {

    const [rows] = await db.promise().query(
        `SELECT
            c.*,
            u.name AS instructor
        FROM courses c
        JOIN users u
            ON c.instructor_id = u.id
        WHERE c.id = ?`,
        [id]
    );

    return rows[0];
};
exports.getCourseCount = async () => {

    const [rows] = await db.promise().query(

        "SELECT COUNT(*) AS total FROM courses"

    );

    return rows[0].total;

};