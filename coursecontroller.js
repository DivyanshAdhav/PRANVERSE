// // backend/coursecontroller.js
// const Course = require("./coursemodel");

// const addCourse = async (req, res) => {
//   const { title, description, price, img } = req.body;
//   try {
//     const newCourse = new Course({ title, description, price, img });
//     await newCourse.save();
//     res.status(201).json({ message: "Course added successfully" });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to add course" });
//   }
// };

// const getCourses = async (req, res) => {
//   try {
//     const courses = await Course.find();
//     res.status(200).json({ data: courses });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch courses" });
//   }
// };

// module.exports = { addCourse, getCourses };

// const courseModel = require('./coursemodel');

// // Add new course
// const addCourse = async (req, res) => {
//   try {
//     console.log("BODY:", req.body);
//     console.log("FILE:", req.file);

//     const { title, description, price } = req.body;
//     if (!title || !description || !price || !req.file?.filename) {
//       return res.status(400).send({ error: "All fields including image are required" });
//     }

//     const image = req.file.filename;
//     const course = new courseModel({ title, description, price, image });
//     await course.save();
//     res.status(201).send({ message: "Course added successfully" });
//   } catch (error) {
//     console.error("UPLOAD ERROR:", error);
//     res.status(500).send({ error: "Failed to add course" });
//   }
// };

// // Get all courses
// const getCourses = async (req, res) => {
//   try {
//     const courses = await courseModel.find();
//     res.send({ data: courses });
//   } catch (error) {
//     res.status(500).send({ error: "Failed to fetch courses" });
//   }
// };

// // Get single course by ID
// const getCourseById = async (req, res) => {
//   try {
//     const course = await courseModel.findById(req.params.id);
//     if (!course) return res.status(404).send({ error: "Course not found" });
//     res.send({ data: course });
//   } catch (error) {
//     res.status(500).send({ error: "Failed to fetch course" });
//   }
// };

// // Update course by ID
// const updateCourse = async (req, res) => {
//   try {
//     const { title, description, price } = req.body;
//     const updateData = { title, description, price };
//     if (req.file) updateData.image = req.file.filename;

//     const course = await courseModel.findByIdAndUpdate(req.params.id, updateData, { new: true });
//     if (!course) return res.status(404).send({ error: "Course not found" });
//     res.send({ message: "Course updated successfully", data: course });
//   } catch (error) {
//     res.status(400).send({ error: error.message });
//   }
// };

// module.exports = { addCourse, getCourses, getCourseById, updateCourse };

const courseModel = require('./coursemodel');

// Add new course
const addCourse = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    if (!req.file) {
      return res.status(400).send({ error: "Image file is required" });
    }

    const image = req.file.filename;
    const course = new courseModel({ title, description, price, image });
    await course.save();

    res.status(201).send({ message: "Course added successfully" });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// Get all courses (with full image URL)
const getCourses = async (req, res) => {
  try {
    const courses = await courseModel.find();
    const updatedCourses = courses.map(course => ({
      ...course._doc,
      image: `${req.protocol}://${req.get('host')}/Images/${course.image}`
    }));
    res.send({ data: updatedCourses });
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch courses" });
  }
};

// Get single course by ID (with full image URL)
const getCourseById = async (req, res) => {
  try {
    const course = await courseModel.findById(req.params.id);
    if (!course) return res.status(404).send({ error: "Course not found" });

    const updatedCourse = {
      ...course._doc,
      image: `${req.protocol}://${req.get('host')}/${course.image}`
    };
    res.send({ data: updatedCourse });
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch course" });
  }
};

// Update course by ID
const updateCourse = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    const updateData = { title, description, price };

    if (req.file) updateData.image = req.file.filename;

    const course = await courseModel.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!course) return res.status(404).send({ error: "Course not found" });

    const updatedCourse = {
      ...course._doc,
      image: `${req.protocol}://${req.get('host')}/${course.image}`
    };

    res.send({ message: "Course updated successfully", data: updatedCourse });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// Delete course by ID
const deleteCourse = async (req, res) => {
  try {
    const course = await courseModel.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).send({ error: "Course not found" });
    }
    res.send({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).send({ error: "Failed to delete course" });
  }
};


module.exports = { addCourse, getCourses, getCourseById, updateCourse, deleteCourse };