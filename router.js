const express = require("express")
const { registerController, loginController, getAllUserAdminController, updateAdminProfileController } = require("./controller/userController")
const { addBookController, getHomeBookController, getAllBooksController, getABookController, getUserBooksController, deleteUserAddedBookController, getUserBroughtBookController, updateUserProfileController, getAllBooksAdminController, updateBookStatusAdminController } = require("./controller/bookController")

const jwtMiddleware = require("./middleware/jwtMiddleware")
const multerConfig = require("./middleware/imgMulterMiddleware")
const jwtAdminMiddleware = require("./middleware/jwtAdminMiddleware")

const router = express.Router()

// register
router.post("/register",registerController)

// login
router.post("/login",loginController)

// get home books
router.get("/home-books",getHomeBookController)

// ..........................users.........................


// Add books
router.post(
  "/add-book",
  jwtMiddleware,
  multerConfig.array("uploadImages", 3),
  addBookController
);


// get all books
router.get("/all-books",jwtMiddleware,getAllBooksController)

// view book
router.get("/view-book/:id",jwtMiddleware,getABookController)

// book status
router.get("/userbooks",jwtMiddleware,getUserBooksController)

// delete a user added book
router.delete("/delete-book/:id",deleteUserAddedBookController)

// get user brought books
router.get("/user-brought-book",jwtMiddleware,getUserBroughtBookController)

// update userprofile
router.put("/update-user-profile",jwtMiddleware,multerConfig.single("profile"),updateUserProfileController)

// ......................admin..........................

// get all books
router.get("/get-allbooks",getAllBooksAdminController)

// update approve
router.put("/update-book/:id",updateBookStatusAdminController)

// get all users
router.get("/get-allusers",jwtAdminMiddleware,getAllUserAdminController)

// update adminProfile
router.put("/update-admin-profile",jwtAdminMiddleware,multerConfig.single("profile"),updateAdminProfileController)

module.exports = router