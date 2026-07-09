const { Favorite, Book, User } = require("../models");

const addFavorite = async (req, res) => {
    try {
        const { user_id, book_id } = req.body;

        const user = await User.findByPk(user_id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const book = await Book.findByPk(book_id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        const exists = await Favorite.findOne({
            where: {
                user_id,
                book_id,
            },
        });

        if (exists) {
            return res.status(400).json({
                success: false,
                message: "Book already added to favorites",
            });
        }

        const favorite = await Favorite.create({
            user_id,
            book_id,
        });

        res.status(201).json({
            success: true,
            message: "Book added to favorites",
            data: favorite,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getFavorites = async (req, res) => {
    try {

        const favorites = await Favorite.findAll({
            include: [
                User,
                Book,
            ],
            order: [["id", "DESC"]],
        });

        res.status(200).json({
            success: true,
            count: favorites.length,
            data: favorites,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteFavorite = async (req, res) => {
    try {

        const favorite = await Favorite.findByPk(req.params.id);

        if (!favorite) {
            return res.status(404).json({
                success: false,
                message: "Favorite not found",
            });
        }

        await favorite.destroy();

        res.status(200).json({
            success: true,
            message: "Favorite removed successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    addFavorite,
    getFavorites,
    deleteFavorite,
};