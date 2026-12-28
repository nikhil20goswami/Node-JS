const express = require("express");
const {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser,
} = require("../controllers/user");

const router = express.Router();

// Base route '/' (Relative to /api/users)
router
    .route("/")
    .get(handleGetAllUsers)
    .post(handleCreateNewUser);

// Dynamic parameter route '/:id' (Relative to /api/users/:id)
router
    .route("/:id")
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById);

module.exports = router;