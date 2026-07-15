const express = require("express");

const router = express.Router();

const {

verifyToken

}=require("../middleware/authMiddleware");

const {

authorizeRoles

}=require("../middleware/roleMiddleware");

const {
getDashboard,
getStudents,
getInstructors

}=require("../controllers/adminController");

router.get(

"/students",

verifyToken,

authorizeRoles("admin"),

getStudents

);

router.get(

"/instructors",

verifyToken,

authorizeRoles("admin"),

getInstructors

);
router.get(

    "/dashboard",

    verifyToken,

    authorizeRoles("admin"),

    getDashboard

);

module.exports=router;