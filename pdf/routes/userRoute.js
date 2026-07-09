const { Router } = require("express");
const router = Router();

const {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    makeAdmin,
} = require("../controllers/user.controller");

const isAdmin = require("../middleware/isAdmin");

router.post("/create", createUser);

router.get("/getAll", isAdmin, getUsers);

router.get("/getById/:id", isAdmin, getUserById);

router.put("/update/:id", isAdmin, updateUser);

router.delete("/delete/:id", isAdmin, deleteUser);

router.patch("/makeAdmin/:id", isAdmin, makeAdmin);

module.exports = router;