const express = require("express");

const router = express.Router();

const {

verifyToken

} = require("../middleware/authMiddleware");

const {

authorizeRoles

} = require("../middleware/roleMiddleware");

const {

enrollCourse,
myCourses

} = require("../controllers/enrollmentController");

router.post(

"/",

verifyToken,

authorizeRoles("student"),

enrollCourse

);

router.get(

"/my-courses",

verifyToken,

authorizeRoles("student"),

myCourses

);

module.exports = router;