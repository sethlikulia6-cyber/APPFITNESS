// Demo webhook receiver for payment providers
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  // In production, verify signatures and process events (payment succeeded, failed, subscription charged)
  console.log('Webhook event received:', req.body);
  return res.json({ received: true });
};
