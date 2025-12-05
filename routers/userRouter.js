const { route } = require("../app");
const { getAllusers, creatUser, updateUser, deleteUser } = require("../controllers/usersController");


const router = require("express").Router();


router.get("/", getAllusers);
router.post("/", creatUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;