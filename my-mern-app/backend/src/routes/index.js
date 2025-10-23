import express from 'express';
import * as controllers from '../controllers/index.js';

const router = express.Router();

// helper: return real handler or a Not Implemented placeholder
const handler = (fn) =>
  typeof fn === 'function'
    ? fn
    : (req, res) => res.status(501).json({ error: 'Not implemented' });

// Auth routes
router.post('/auth/signup', handler(controllers.signup));
router.post('/auth/login', handler(controllers.login));

// User routes (use exported names from controllers)
router.get('/users', handler(controllers.getUsers));
router.get('/users/:id', handler(controllers.getUser));
router.post('/users', handler(controllers.createUser));
router.put('/users/:id', handler(controllers.updateUser));
router.delete('/users/:id', handler(controllers.deleteUser));

// Product routes (use exported names from controllers)
router.get('/products', handler(controllers.getProducts));
router.get('/products/:id', handler(controllers.getProduct));
router.post('/products', handler(controllers.createProduct));
router.put('/products/:id', handler(controllers.updateProduct));
router.delete('/products/:id', handler(controllers.deleteProduct));

export default router;