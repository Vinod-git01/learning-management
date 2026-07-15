const express=require("express");

const router=express.Router();

const upload=require("../middleware/videoUpload");

const{

verifyToken

}=require("../middleware/authMiddleware");

const{

authorizeRoles

}=require("../middleware/roleMiddleware");

const{

createLesson,
getLessons,
deleteLesson

}=require("../controllers/lessonController");

router.post(

"/",

verifyToken,

authorizeRoles("instructor"),

upload.single("video_file"),

createLesson

);

router.get(

"/:courseId",

verifyToken,

getLessons

);

router.delete(

"/:id",

verifyToken,

authorizeRoles("instructor"),

deleteLesson

);

module.exports=router;