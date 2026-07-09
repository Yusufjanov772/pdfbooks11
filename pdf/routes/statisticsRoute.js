const { Router } = require("express");

const router = Router();

const {
    getStatistics,
    getTopBooks,
} = require("../controllers/statistics.controller");

const telegramAuth = require("../middleware/telegramAuth");
const isAdmin = require("../middleware/isAdmin");

router.get(
    "/dashboard",
    telegramAuth,
    isAdmin,
    getStatistics
);

router.get(
    "/top-books",
    telegramAuth,
    isAdmin,
    getTopBooks
);

module.exports = router;