// Demo serverless endpoint for creating a payment
// Expects JSON { items: [{id,name,price,qty}], paymentMethod, currency }
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = req.body || {};
  const { items = [], paymentMethod = 'card', currency = 'EUR' } = body;

  // Calculate total
  const total = items.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);

  // In demo mode we simulate provider behaviour and return a fake checkout URL
  const txnId = `demo_txn_${Date.now()}`;
  const paymentUrl = `https://vercel-demo-pay.local/checkout?txn=${txnId}&method=${encodeURIComponent(paymentMethod)}`;

  // If a mobile money method is chosen, instruct that real API keys must be set
  const note = 'Ceci est une démonstration. Remplacez par une intégration réelle avec les API M-Pesa/Orange/Airtel.';

  return res.json({ success: true, txnId, total, currency, paymentMethod, paymentUrl, note });
};
