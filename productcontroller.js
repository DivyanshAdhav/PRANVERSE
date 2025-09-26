const productModel = require("./productmodel");

// Add new product
const addProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!req.files || req.files.length === 0) {
      return res.status(400).send({ error: "At least one image is required" });
    }

    const images = req.files.map((file) => file.filename);
    const product = new productModel({ name, description, price, images });
    await product.save();

    res.status(201).send({ message: "Product added successfully" });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// Get all products (include full image URLs)
const getProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    const updated = products.map((p) => ({
      ...p._doc,
      images: p.images.map((img) => `${req.protocol}://${req.get("host")}/Images/${img}`),
    }));
    res.send({ data: updated });
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch products" });
  }
};

// Get single product
const getProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).send({ error: "Product not found" });

    res.send({
      data: {
        ...product._doc,
        images: product.images.map((img) => `${req.protocol}://${req.get("host")}/${img}`),
      },
    });
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch product" });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const updateData = { name, description, price };

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file) => file.filename);
    }

    const product = await productModel.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!product) return res.status(404).send({ error: "Product not found" });

    res.send({ message: "Product updated successfully" });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).send({ error: "Product not found" });
    res.send({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).send({ error: "Failed to delete product" });
  }
};

module.exports = { addProduct, getProducts, getProductById, updateProduct, deleteProduct };
