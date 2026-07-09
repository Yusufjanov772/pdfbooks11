const { ReadingHistory, User, Book } = require("../models");

const saveReadingHistory = async (req, res) => {
    try {
        const { user_id, book_id, last_page } = req.body;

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

        let history = await ReadingHistory.findOne({
            where: {
                user_id,
                book_id,
            },
        });

        if (!history) {
            history = await ReadingHistory.create({
                user_id,
                book_id,
                last_page,
            });
        } else {
            await history.update({
                last_page,
            });
        }

        res.status(200).json({
            success: true,
            message: "Reading history saved",
            data: history,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getReadingHistory = async (req, res) => {
    try {

        const histories = await ReadingHistory.findAll({
            include: [
                User,
                Book,
            ],
            order: [["updatedAt", "DESC"]],
        });

        res.status(200).json({
            success: true,
            count: histories.length,
            data: histories,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getUserReadingHistory = async (req, res) => {
    try {

        const histories = await ReadingHistory.findAll({
            where: {
                user_id: req.params.userId,
            },
            include: Book,
            order: [["updatedAt", "DESC"]],
        });

        res.status(200).json({
            success: true,
            count: histories.length,
            data: histories,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteReadingHistory = async (req, res) => {
    try {

        const history = await ReadingHistory.findByPk(req.params.id);

        if (!history) {
            return res.status(404).json({
                success: false,
                message: "Reading history not found",
            });
        }

        await history.destroy();

        res.status(200).json({
            success: true,
            message: "Reading history deleted",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    saveReadingHistory,
    getReadingHistory,
    getUserReadingHistory,
    deleteReadingHistory,
};