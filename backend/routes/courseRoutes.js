const express = require("express");

const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const upload  = require("../middleware/imageUpload");

const {

createCourse,
getMyCourses,
updateCourse,
deleteCourse,
getAllCourses,
getCourse,

}=require("../controllers/courseController");


router.post(
"/",
verifyToken,
authorizeRoles("instructor"),
upload.single("thumbnail"),
createCourse
);

router.get(

"/my-courses",

verifyToken,

authorizeRoles("instructor"),

getMyCourses

);

router.put(

"/:id",

verifyToken,

authorizeRoles("instructor"),

updateCourse

);

router.delete(

"/:id",

verifyToken,

authorizeRoles("instructor"),

deleteCourse

);
router.get("/", getAllCourses);

router.get("/:id", getCourse);


module.exports=router;