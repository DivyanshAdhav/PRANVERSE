const express = require("express");
const router = express.Router();
const multer = require("multer");
// const { addCourse, getCourses, getCourseById, updateCourse } = require("./coursecontroller");
const { addCourse, getCourses, getCourseById, updateCourse, deleteCourse } = require("./coursecontroller");

// Setup multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Images"),
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/courses", upload.single("image"), addCourse);
router.get("/courses", getCourses);
router.get("/course/:id", getCourseById);
router.put("/updatecourse/:id", upload.single("image"), updateCourse);
router.delete("/deletecourse/:id", deleteCourse);

module.exports = router;

