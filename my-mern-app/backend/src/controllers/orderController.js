// minimal default export used by controllers/index.js
export default {
  async createOrder(req, res) {
    res.status(501).json({ error: 'Order endpoints not implemented' });
  },
  async getOrders(req, res) {
    res.status(501).json({ error: 'Order endpoints not implemented' });
  },
  async getOrder(req, res) {
    res.status(501).json({ error: 'Order endpoints not implemented' });
  },
};