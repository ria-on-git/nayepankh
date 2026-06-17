// routes/chat-groq.js
const router = require('express').Router();
const Groq = require('groq-sdk');

// Initialize Groq client
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// ─── Chat endpoint with Groq ────────────────────────────
router.post('/', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message required' });
    }

    console.log('💬 Groq chat request:', message);

    try {
        // The system prompt gives the AI its personality and context
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a helpful assistant for NayePankh Foundation, a student-led NGO.

                    IMPORTANT RULES:
                    - the user is already on the website (nayepankh.com).
                    - dont answer with "visit our website" or "go to our website" since they're already here.
                    - NEVER use Markdown formatting (no **, *, __, _, ~~ symbols).
                    - use plain text only.
                    - use emojis for visual appeal.
                    - use line breaks to seperate paragraphs.
                    - Provide clear, concise, and helpful answers.
                    - If asked about donations, mention 80G tax benefits.
                    - If asked about volunteering, explain the benefits and process.
                    - Be friendly and use emojis occasionally.
                    
                    IMPORTANT FACTS:
                    - NayePankh Foundation: Student-led NGO, UP Govt. registered, 80G & 12A certified
                    - Donations: 100% tax-exempt, no minimum amount
                    - Volunteer: Flexible hours (2-4 hrs/week), Certificate, LOR for top contributors
                    - Impact: 2 Lakh+ lives, 5+ cities, 500+ volunteers, 25+ projects
                    - Focus: Education, Health, Food, Emergency
                    - Contact: contact@nayepankh.com | +91 8318500748
                    - Website: https://nayepankh.com

                    Example of good response:
                    "💝 Thank you for your interest in donating! All donations are 80G tax-exempt. You can donate any amount starting from ₹10. Visit our donate page: https://nayepankh.com/donate.html"
                    `
                },
                {
                    role: "user",
                    content: message
                }
            ],
            model: "llama-3.3-70b-versatile", // You can also use "mixtral-8x7b-32768"
            temperature: 0.7,
            max_tokens: 500,
        });

        const reply = chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't process that.";

        console.log('🤖 Groq reply successful');
        res.json({ reply });

    } catch (error) {
        console.error('❌ Groq API error:', error);
        res.json({
            reply: 'I\'m having trouble right now. Please contact us at contact@nayepankh.com for assistance.'
        });
    }
});

module.exports = router;