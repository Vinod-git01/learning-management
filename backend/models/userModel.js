const db = require("../config/db");

exports.getUsersByRole = async (role) => {

    const [rows] = await db.promise().query(
        "SELECT id,name,email,role,created_at FROM users WHERE role=?",
        [role]
    );

    return rows;
};

exports.createUser = async (name,email,password,role)=>{

    const [result]=await db.promise().query(

        `INSERT INTO users(name,email,password,role)
         VALUES(?,?,?,?)`,

        [name,email,password,role]

    );

    return result;

};
exports.getStudentCount = async () => {

    const [rows] = await db.promise().query(

        "SELECT COUNT(*) AS total FROM users WHERE role='student'"

    );

    return rows[0].total;

};

exports.getInstructorCount = async () => {

    const [rows] = await db.promise().query(

        "SELECT COUNT(*) AS total FROM users WHERE role='instructor'"

    );

    return rows[0].total;

};