const router = require('express').Router();

const ORG_CONTEXT = `
You are a helpful assistant for NayePankh Foundation, one of India's largest student-led NGOs.
IMPORTANT: Only answer questions related to NayePankh Foundation. For anything else, politely redirect.

FACTS ABOUT NAYEPANKH FOUNDATION:
- Founded by Prashant Shukla
- Operates in Kanpur, Ghaziabad and several other cities
- UP Government registered NGO
- 80G and 12A certified (donations are 100% tax exempt)
- Focus areas: Education (free tutoring), Health (medical camps), Food (ration support), Emergency (disaster aid)
- 2+ lakh lives impacted
- 500+ active volunteers
- 25+ projects completed
- Contact: contact@nayepankh.com | +91 8318500748
- Website: nayepankh.com
`;

// ─── Chat endpoint ─────────────────────────────
router.post('/', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message required' });
  }

  try {
    // Check if Gemini API key is configured
    if (!process.env.GEMINI_API_KEY) {
      const fallbackReply = getFallbackReply(message);
      return res.json({ reply: fallbackReply });
    }

    // Call Google Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: `${ORG_CONTEXT}\n\nUser question: ${message}` }]
          }]
        })
      }
    );

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 
                  'I could not process that. Please contact us at contact@nayepankh.com';
    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err);
    res.json({ 
      reply: 'Our AI assistant is temporarily unavailable. Please contact us at contact@nayepankh.com' 
    });
  }
});

// ─── Fallback rule-based responses ────────────
function getFallbackReply(message) {
  const msg = message.toLowerCase();
  
  if (msg.includes('donate') || msg.includes('donation')) {
    return '🙏 Thank you for your interest in donating! All donations are 80G tax-exempt. Visit our donate page: https://nayepankh.com/donate.html';
  }
  if (msg.includes('volunteer') || msg.includes('join')) {
    return '🌟 We\'d love to have you! Fill out the volunteer form on our website or email contact@nayepankh.com. Flexible hours, real impact!';
  }
  if (msg.includes('contact') || msg.includes('email') || msg.includes('phone')) {
    return '📧 Email: contact@nayepankh.com\n📞 Phone: +91 8318500748';
  }
  if (msg.includes('about') || msg.includes('mission')) {
    return '🌱 NayePankh Foundation is a student-led NGO uplifting underprivileged communities through education, health, food, and emergency support.';
  }
  return '💙 Thank you for your interest in NayePankh Foundation! Please visit our website or email contact@nayepankh.com for more information.';
}

module.exports = router;