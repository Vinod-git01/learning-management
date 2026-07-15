const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const {
    uploadMaterial,
    getMaterial
} = require("../controllers/studyMaterialController");

router.post(
    "/",
    verifyToken,
    authorizeRoles("instructor"),
    upload.single("pdf"),
    uploadMaterial
);

router.get(
    "/:lessonId",
    verifyToken,
    getMaterial
);

module.exports = router;