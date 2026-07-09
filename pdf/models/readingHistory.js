const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const ReadingHistory = sequelize.define("ReadingHistory", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    book_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    last_page: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
    },
});

module.exports = ReadingHistory;