const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  createService,
  getServices,
  updateService,
  deleteService,
} = require("./serviceController");

// ✅ Multer storage (same as productRoute.js)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Images"), // store inside Images folder
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});
const upload = multer({ storage });

// ✅ Routes (parallel to products)
router.post("/service", upload.array("images", 5), createService);
router.get("/services", getServices);
router.put("/service/:id", upload.array("images", 5), updateService);
router.delete("/service/:id", deleteService);

module.exports = router;
