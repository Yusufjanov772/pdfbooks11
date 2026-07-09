const User = require("./User");
const Admin = require("./Admin");
const Category = require("./Category");
const Book = require("./Book");
const Favorite = require("./Favorite");
const ReadingHistory = require("./ReadingHistory");
Category.hasMany(Book,{
    foreignKey:"category_id",
    as:"books"
});


Book.belongsTo(Category,{
    foreignKey:"category_id",
    as:"category"
});

// User ↔ Favorite
User.hasMany(Favorite, {
    foreignKey: "user_id",
    as: "favorites",
    onDelete: "CASCADE",
});

Favorite.belongsTo(User, {
    foreignKey: "user_id",
    as: "user",
});

Book.hasMany(Favorite, {
    foreignKey: "book_id",
    as: "favorites",
    onDelete: "CASCADE",
});

Favorite.belongsTo(Book, {
    foreignKey: "book_id",
    as: "book",
});

// User ↔ ReadingHistory
User.hasMany(ReadingHistory, {
    foreignKey: "user_id",
    as: "readingHistory",
    onDelete: "CASCADE",
});

ReadingHistory.belongsTo(User, {
    foreignKey: "user_id",
    as: "user",
});

// Book ↔ ReadingHistory
Book.hasMany(ReadingHistory, {
    foreignKey: "book_id",
    as: "readingHistory",
    onDelete: "CASCADE",
});

ReadingHistory.belongsTo(Book, {
    foreignKey: "book_id",
    as: "book",
});

module.exports = {
    User,
    Admin,
    Category,
    Book,
    Favorite,
    ReadingHistory,
};