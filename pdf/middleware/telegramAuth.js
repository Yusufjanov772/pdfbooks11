const { User } = require("../models");

const telegramAuth = async (req, res, next) => {
    try {

        const telegram_id = req.headers["telegram-id"];

        if (!telegram_id) {
            return res.status(401).json({
                success: false,
                message: "Telegram ID is required",
            });
        }

        const user = await User.findOne({
            where: {
                telegram_id,
            },
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        req.user = user;

        next();

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = telegramAuth;