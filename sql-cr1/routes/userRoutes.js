const express = require("express");

const router = express.Router();

const userController = require("../controller/userController");

router.post("/", userController.addData);
router.get("/", userController.getData);

module.exports = router;