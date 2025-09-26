const Service = require("./serviceModel");

// Create
exports.createService = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }

    const images = req.files.map((file) => file.filename);
    const service = new Service({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      images,
    });

    await service.save();
    res.status(201).json({ message: "Service created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find();
    const updated = services.map((s) => ({
      ...s._doc,
      images: s.images.map(
        (img) => `${req.protocol}://${req.get("host")}/Images/${img}`
      ),
    }));
    res.json({ data: updated }); // ✅ matches Products API format
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateService = async (req, res) => {
  try {
    const updates = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
    };

    if (req.files && req.files.length > 0) {
      updates.images = req.files.map((file) => file.filename);
    }

    const service = await Service.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!service) return res.status(404).json({ error: "Service not found" });

    res.json({ message: "Service updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: "Service deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
