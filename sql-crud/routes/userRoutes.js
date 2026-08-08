const express = require("express");

const router = express.Router();

const userController = require("../controller/userController");

router.post("/", userController.addData);
router.put("/:id", userController.updateData);
router.delete("/:id", userController.deleteData);

module.exports = router;