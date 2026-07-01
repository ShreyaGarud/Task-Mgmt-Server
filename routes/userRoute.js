const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getUserInfo,
  getAllUsers,
  totalNumberOfUsers,
  changePassword,
  deleteUser,
   updateUser,
} = require("../controllers/userController");

const {auth} = require('../middleware/auth')
const uploadImage = require('../middleware/multer')


router.post("/register",uploadImage.single('imgPath'),register);
router.post("/login", login);
router.get("/getuserInfo",auth, getUserInfo);
router.get("/getAllUsers",getAllUsers);
router.get("/totalNumberOfUsers",totalNumberOfUsers);
router.patch("/changePassword/:id", auth, changePassword);
router.delete("/deleteUser/:id", auth, deleteUser);
router.put("/updateUser/:id", auth, updateUser);



// router.put("/updateProfile", updateProfile);

module.exports = router;

// http://localhost:5004/user/register