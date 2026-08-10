const express = require("express");

const router = express.Router();

const {
    addCourse,
    addCourseToStudent
} = require("../controllers/courseController");


router.post("/courses", addCourse);

router.post("/students/courses", addCourseToStudent);


module.exports = router;