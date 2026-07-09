const { Router } = require("express");

const router = Router();

const {
    saveReadingHistory,
    getReadingHistory,
    getUserReadingHistory,
    deleteReadingHistory,
} = require("../controllers/readingHistory.controller");

const telegramAuth = require("../middleware/telegramAuth");

router.post("/save", telegramAuth, saveReadingHistory);

router.get("/getAll", telegramAuth, getReadingHistory);

router.get("/getByUser/:userId", telegramAuth, getUserReadingHistory);

router.delete("/delete/:id", telegramAuth, deleteReadingHistory);

module.exports = router;