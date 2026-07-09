const {
    User,
    Book,
    Favorite,
    ReadingHistory,
} = require("../models");

const getStatistics = async (req, res) => {
    try {
        const totalUsers = await User.count();

        const totalBooks = await Book.count();

        const totalFavorites = await Favorite.count();

        const totalReadingHistory = await ReadingHistory.count();

        const totalViews = await Book.sum("views") || 0;

        const totalDownloads = await Book.sum("downloads") || 0;

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalBooks,
                totalFavorites,
                totalReadingHistory,
                totalViews,
                totalDownloads,
            },
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getTopBooks = async (req, res) => {
    try {

        const books = await Book.findAll({
            order: [
                ["views", "DESC"],
            ],
            limit: 10,
        });

        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getStatistics,
    getTopBooks,
};