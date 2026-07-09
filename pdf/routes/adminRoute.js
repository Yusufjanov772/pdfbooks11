const router=require("express").Router();

const {
addAdmin,
removeAdmin,
getAdmins
}=require("../controllers/admin.controller");


const isAdmin=require("../middleware/isAdmin");



router.get(
"/all",
isAdmin,
getAdmins
);



router.post(
"/add",
isAdmin,
addAdmin
);



router.delete(
"/delete/:id",
isAdmin,
removeAdmin
);



module.exports=router;