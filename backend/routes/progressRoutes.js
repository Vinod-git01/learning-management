const express = require("express");

const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const {
    completeLesson,
    getProgress
} = require("../controllers/progressController");

router.post(
    "/complete",
    verifyToken,
    authorizeRoles("student"),
    completeLesson
);

router.get(
    "/",
    verifyToken,
    authorizeRoles("student"),
    getProgress
);

module.exports = router;