const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Book = sequelize.define("Book", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    author: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    description: {
        type: DataTypes.TEXT,
    },

    language: {
        type: DataTypes.STRING,
    },

    pages: {
        type: DataTypes.INTEGER,
    },

    cover_image: {
        type: DataTypes.STRING,
    },

    pdf_file: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    downloads: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },

    views: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
});

module.exports = Book;