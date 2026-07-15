require("dotenv").config();

const express = require("express");
const cors = require("cors");
const adminRoutes=require("./routes/adminRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes=require("./routes/lessonRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const progressRoutes = require("./routes/progressRoutes");
const studyMaterialRoutes = require("./routes/studyMaterialRoutes");

require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/courses", courseRoutes);
app.use("/uploads",express.static("uploads"));
app.use("/api/lessons",lessonRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/materials", studyMaterialRoutes);

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "LMS API Running"
    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});
//http://localhost:5000


