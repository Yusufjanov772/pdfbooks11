const { Router } = require("express");

const router = Router();

const {
    addFavorite,
    getFavorites,
    deleteFavorite,
} = require("../controllers/favorite.controller");

const telegramAuth = require("../middleware/telegramAuth");

router.post("/add", telegramAuth, addFavorite);

router.get("/getAll", telegramAuth, getFavorites);

router.delete("/delete/:id", telegramAuth, deleteFavorite);

module.exports = router;