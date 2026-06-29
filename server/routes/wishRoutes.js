const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const Wish = require("../models/Wish");

router.get("/", async (req, res) => {
  try {
    const wishes = await Wish.find().sort({
      createdAt: -1,
    });

    res.json(wishes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, message, avatar } = req.body;

    const wish = await Wish.create({
      wishId: uuidv4(),
      name,
      message,
      avatar,
    });

    res.status(201).json(wish);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/admin/all", async (req, res) => {
  try {
    const wishes = await Wish.find().sort({
      createdAt: -1,
    });

    res.json(wishes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/:wishId", async (req, res) => {
  try {
    const wish = await Wish.findOne({
      wishId: req.params.wishId,
    });

    if (!wish) {
      return res.status(404).json({
        message: "Wish not found",
      });
    }

    res.json(wish);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});



module.exports = router;