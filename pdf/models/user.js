const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    telegram_id: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },

    first_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    last_name: {
        type: DataTypes.STRING,
    },

    username: {
        type: DataTypes.STRING,
    },

    is_admin: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
});

module.exports = User;