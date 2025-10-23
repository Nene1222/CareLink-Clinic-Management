import express from 'express';
import dotenv from 'dotenv';
import * as Models from '../models/index.js';

dotenv.config();
const router = express.Router();
const Product = Models.Product || Models.product || null;

// sample route — modify as needed
router.get('/', (req, res) => {
  res.json({ message: 'Products endpoint (placeholder)' });
});

export const getProducts = async (req, res) => {
  if (!Product) return res.status(501).json({ error: 'Product model not available' });
  try {
    const items = await Product.find();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getProduct = async (req, res) => {
  if (!Product) return res.status(501).json({ error: 'Product model not available' });
  try {
    const item = await Product.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Product not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const createProduct = async (req, res) => {
  if (!Product) return res.status(501).json({ error: 'Product model not available' });
  try {
    const p = new Product(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message || 'Bad request' });
  }
};

export const updateProduct = async (req, res) => {
  if (!Product) return res.status(501).json({ error: 'Product model not available' });
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message || 'Bad request' });
  }
};

export const deleteProduct = async (req, res) => {
  if (!Product) return res.status(501).json({ error: 'Product model not available' });
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export default {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};