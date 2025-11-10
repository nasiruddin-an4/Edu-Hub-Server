const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

// ==================== GET ====================
// GET all faculties
router.get("/all", async (req, res) => {
  try {
    const result = await Faculty.find({});
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch faculty", error: err });
  }
});

// GET single faculty by ID
router.get("/:id", async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch faculty", error: err });
  }
});

// ==================== POST ====================
// POST new faculty
router.post("/add", async (req, res) => {
  try {
    const data = {
      ...req.body,
      publications: req.body.publications
        ? req.body.publications.split(",").map((p) => p.trim())
        : [],
    };
    const faculty = new Faculty(data);
    const saved = await faculty.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Failed to add faculty", error: err });
  }
});

// ==================== DELETE ====================
// DELETE faculty by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Faculty.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Faculty not found" });
    res.json({ message: "Faculty deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete faculty", error: err });
  }
});

// ==================== PUT / UPDATE ====================
// UPDATE faculty by ID
router.put("/:id", async (req, res) => {
  try {
    const data = {
      ...req.body,
      publications: req.body.publications
        ? req.body.publications.split(",").map((p) => p.trim())
        : [],
    };

    const updated = await Faculty.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ message: "Faculty not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Failed to update faculty", error: err });
  }
});

module.exports = router;
