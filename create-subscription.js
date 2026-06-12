// Demo serverless endpoint for creating a subscription
// Expects JSON { customer: {name,email,phone}, plan: 'monthly'|'annual', paymentMethod }
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { customer = {}, plan = 'monthly', paymentMethod = 'mpesa' } = req.body || {};

  const subscriptionId = `demo_sub_${Date.now()}`;
  const checkoutUrl = `https://vercel-demo-pay.local/subscribe?sub=${subscriptionId}&plan=${plan}`;

  return res.json({ success: true, subscriptionId, plan, checkoutUrl, note: 'Démonstration : configurez une vraie passerelle pour la production.' });
};
