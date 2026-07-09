require("dotenv").config();
require("./models");

const express = require("express");
const cors = require("cors");
const path = require("path");

const { connectDB, sequelize } = require("./config/database");

const bookRoute = require("./routes/bookRoute");
const categoryRoute = require("./routes/categoryRoute");
const userRoute = require("./routes/userRoute");
const authRoute = require("./routes/authRoute");
const favoriteRoute = require("./routes/favoriteRoute");
const readingHistoryRoute = require("./routes/readingHistoryRoute");
const statisticsRoute = require("./routes/statisticsRoute");
const adminRoute = require("./routes/adminRoute");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.static(path.join(__dirname, "client")));

app.use("/api/books", bookRoute);

app.use("/api/categories", categoryRoute);

app.use("/api/users", userRoute);

app.use("/api/auth", authRoute);

app.use("/api/favorites", favoriteRoute);

app.use("/api/reading-history", readingHistoryRoute);

app.use("/api/statistics", statisticsRoute);

app.use("/api/admins", adminRoute);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "client", "index.html"));
});

app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "Telegram Library API is running"
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        await sequelize.sync({ alter: true });

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log(error);
    }
};

startServer();