const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination(req, file, cb) {

        cb(null, path.join(__dirname, "../uploads/materials"));

    },

    filename(req, file, cb) {

        cb(null, Date.now() + "-" + file.originalname);

    }

});

const fileFilter = (req, file, cb) => {

    if (file.mimetype === "application/pdf") {

        cb(null, true);

    } else {

        cb(new Error("Only PDF Allowed"));

    }

};

module.exports = multer({

    storage,
    fileFilter

});