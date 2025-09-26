const express = require("express");
const router = express.Router();
const multer = require("multer");
const { addProduct, getProducts, getProductById, updateProduct, deleteProduct } = require("./productcontroller");

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Images"),
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/products", upload.array("images", 5), addProduct); // up to 5 images
router.get("/products", getProducts);
router.get("/product/:id", getProductById);
router.put("/updateproduct/:id", upload.array("images", 5), updateProduct);
router.delete("/deleteproduct/:id", deleteProduct);

module.exports = router;
