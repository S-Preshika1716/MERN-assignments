const router=require("express").Router();const c=require("../controller/userController");const {protect,authorizeRoles}=require("../middleware/authMiddleware");
router.use(protect,authorizeRoles("ADMIN"));router.get("/",c.list);router.get("/:id/requests",c.requests);router.get("/:id",c.get);router.delete("/:id",c.remove);module.exports=router;
