const { User } = require("../models");

const login = async (req, res) => {
    try {
        const {
            telegram_id,
            first_name,
            last_name,
            username,
        } = req.body;

        if (!telegram_id) {
            return res.status(400).json({
                success: false,
                message: "Telegram ID is required",
            });
        }

        let user = await User.findOne({
            where: {
                telegram_id,
            },
        });

        if (!user) {
            user = await User.create({
                telegram_id,
                first_name,
                last_name,
                username,
            });
        } else {
            await user.update({
                first_name,
                last_name,
                username,
            });
        }

        res.status(200).json({
            success: true,
            data: user,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    login,
};