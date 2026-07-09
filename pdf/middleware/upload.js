const multer = require("multer");
const path = require("path");
const fs = require("fs");

const coverPath = path.join(__dirname, "../uploads/covers");
const pdfPath = path.join(__dirname, "../uploads/pdfs");

if (!fs.existsSync(coverPath)) {
    fs.mkdirSync(coverPath, { recursive: true });
}

if (!fs.existsSync(pdfPath)) {
    fs.mkdirSync(pdfPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === "cover") {
            cb(null, coverPath);
        } else if (file.fieldname === "pdf") {
            cb(null, pdfPath);
        } else {
            cb(new Error("Invalid field name"), null);
        }
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname);

        cb(null, uniqueName);
    },
});

const fileFilter = (req, file, cb) => {
    if (file.fieldname === "cover") {
        const allowed = /jpg|jpeg|png|webp/;
        const ext = allowed.test(path.extname(file.originalname).toLowerCase());
        const mime = file.mimetype.startsWith("image/");

        if (ext && mime) {
            return cb(null, true);
        }

        return cb(new Error("Only image files are allowed."));
    }

    if (file.fieldname === "pdf") {
        if (file.mimetype === "application/pdf") {
            return cb(null, true);
        }

        return cb(new Error("Only PDF files are allowed."));
    }

    cb(new Error("Invalid upload field."));
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 100 * 1024 * 1024,
    },
});

module.exports = upload;