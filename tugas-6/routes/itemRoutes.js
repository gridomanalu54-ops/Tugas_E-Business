const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// CREATE (POST)
router.post('/', async (req, res) => {
  try {
    const { name, price } = req.body;
    const newItem = new Item({ name, price });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET (All Items)
router.get('/', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;