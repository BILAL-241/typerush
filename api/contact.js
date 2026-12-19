'use strict';

// Resolve the existing public contact mailbox only on request. The value is not in the repository.
const email = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
module.exports = function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const recipient = String(process.env.TYPERUSH_CONTACT_ADDRESS || '').trim();
  if (!recipient || recipient.length > 254 || !email.test(recipient)) {
    return res.status(503).json({ error: 'Contact is temporarily unavailable.' });
  }
  return res.status(200).json({ recipient });
};
