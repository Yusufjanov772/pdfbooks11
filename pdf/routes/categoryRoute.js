const { Router } = require("express");
const router = Router();

const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/category.controller");

const isAdmin = require("../middleware/isAdmin");

router.post("/create", isAdmin, createCategory);

router.get("/getAll", getCategories);

router.get("/getById/:id", getCategoryById);

router.put("/update/:id", isAdmin, updateCategory);

router.delete("/delete/:id", isAdmin, deleteCategory);

module.exports = router;