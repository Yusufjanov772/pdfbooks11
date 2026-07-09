const { Router } = require("express");

const router = Router();

const {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
} = require("../controllers/book.controller");

const isAdmin = require("../middleware/isAdmin");
const upload = require("../middleware/upload");

router.post(
    "/create",
    isAdmin,
    upload.fields([
        {
            name: "cover",
            maxCount: 1,
        },
        {
            name: "pdf",
            maxCount: 1,
        },
    ]),
    createBook
);

router.get("/getAll", getBooks);

router.get("/getById/:id", getBookById);

router.put(
    "/update/:id",
    isAdmin,
    upload.fields([
        {
            name: "cover",
            maxCount: 1,
        },
        {
            name: "pdf",
            maxCount: 1,
        },
    ]),
    updateBook
);

router.delete(
    "/delete/:id",
    isAdmin,
    deleteBook
);

module.exports = router;