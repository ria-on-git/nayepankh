# NayePankh Foundation Website - Redesign

[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red.svg)](https://nayepankh.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, full-stack website for NayePankh Foundation — one of India's largest student-led NGOs. Built with **Node.js, Express, PostgreSQL, and Groq AI** to deliver a seamless donation and volunteer management experience.

## 🌐 Live Demo

- **Homepage:** [https://nayepankh.com](https://nayepankh.com)
- **Donate:** [https://nayepankh.com/donate](https://nayepankh.com/donate)
- **Admin Dashboard:** [https://nayepankh.com/admin](https://nayepankh.com/admin)

---

## 🚀 Features

### 🎨 UI/UX Improvements
- **Instant Content Visibility** — Content loads immediately above the fold (no 3-scroll delay)
- **Dark Mode** — System-aware dark/light theme with persistent preference
- **Responsive Design** — Fully responsive across all devices (mobile, tablet, desktop)
- **Scroll Animations** — Smooth reveal animations for engaging user experience
- **Animated Stats Counter** — Live counters for impact metrics
- **Lightbox Gallery** — Click-to-zoom for certificates and media coverage
- **Trust Badges** — 80G, 12A, and UP Govt. registration badges prominently displayed
- **Floating Action Buttons** — Chatbot & dark mode toggle with consistent sizing

### 🤖 AI-Powered Chatbot
- **Groq AI Integration** — Lightning-fast responses (500-700 tokens/sec)
- **Context-Aware** — Knows the user is already on the website (no "visit our website" responses)
- **Smart Fallback** — Rule-based responses when AI quota is exceeded
- **Related Topics** — Automatically suggests follow-up questions
- **No Markdown** — Clean, plain text responses with emojis

### 🖥️ Backend Features
- **Secure Authentication** — JWT-based admin authentication with rate limiting
- **Donation Tracking** — Record and manage donations with tax-exempt status (80G)
- **Volunteer Management** — Registration and admin dashboard for volunteer applications
- **Image Gallery** — Cloudinary-powered image upload with base64 fallback
- **PostgreSQL Database** — NeonDB integration with SSL support
- **RESTful API** — Clean, well-structured API endpoints
- **Rate Limiting** — Prevents abuse on login endpoints

### 📊 Admin Dashboard
- **Gallery Management** — Upload, view, and delete impact images
- **Donation Analytics** — View total donations, amount collected, and monthly donors
- **Volunteer Applications** — Review and manage volunteer registrations
- **Auto-Refresh** — Real-time data updates every 30 seconds
- **Secure Login** — Admin-only access with JWT authentication

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** — Semantic markup
- **CSS3** — Custom properties, flexbox, grid
- **JavaScript (ES6+)** — Vanilla JS with modules
- **Font Awesome** — Icon library
- **Google Fonts** — Inter & Playfair Display

### Backend
- **Node.js** — Runtime environment
- **Express.js** — Web framework
- **PostgreSQL** — Database (NeonDB)
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **Multer** — File upload handling
- **Cloudinary** — Image hosting (optional)

### AI & Integrations
- **Groq AI** — Chatbot responses (`llama-3.3-70b-versatile`)
- **Google Gemini** — Alternative AI provider (fallback)
- **Razorpay** — Payment gateway (placeholder)

---

## 📁 Project Structure

```
nayepankh/
├── css/
│   └── style.css                # Main styles with dark mode
├── js/
│   └── main.js                  # Frontend JavaScript
├── images/                      # Static assets
│   ├── logo.jpg
│   ├── hero-bg.png
│   └── donate-hero-bg.png
├── nayepankh-backend/           # Backend server
│   ├── server.js                # Express server
│   ├── db/
│   │   ├── index.js             # Database connection
│   │   └── schema.sql           # PostgreSQL schema
│   ├── routes/
│   │   ├── auth.js              # JWT authentication
│   │   ├── donations.js         # Donation routes
│   │   ├── volunteers.js        # Volunteer routes
│   │   ├── gallery.js           # Image gallery routes
│   │   └── chat.js              # AI chatbot routes
│   └── middleware/
│       └── auth.js              # Auth middleware
├── index.html                   # Homepage
├── donate.html                  # Donation page
├── admin.html                   # Admin dashboard
├── .env                         # Environment variables (not committed)
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- PostgreSQL (or NeonDB account)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ria-on-git/nayepankh.git
cd nayepankh

# 2. Install dependencies
cd nayepankh-backend
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# 4. Set up database
# Run schema.sql in your PostgreSQL database

# 5. Start the server
npm start

# 6. Open in browser
# http://localhost:3000
```

### Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# Database (NeonDB)
DATABASE_URL=postgresql://username:password@host/database

# JWT
JWT_SECRET=your-secret-key

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Groq AI
GROQ_API_KEY=your_groq_api_key

# Google Gemini (fallback)
GEMINI_API_KEY=your_gemini_api_key
```

---

## 🎯 Improvements Over Original Website

### UI/UX Improvements

| Aspect | Original | Improved |
|--------|----------|----------|
| **Content Visibility** | Content appeared after 3 scrolls | Content visible immediately above the fold |
| **Information Display** | Two long paragraphs | Bullet points with icons |
| **Certificates** | 3 certificates not fully visible, blue outline | Horizontal scroll + click-to-zoom lightbox |
| **Media Coverage** | Newspaper collage (unreadable) | Gallery layout with click-to-zoom |
| **Donate Page** | Donate button after photos, founder letter below | Donate button at top, collapsible founder letter |
| **Navigation** | Basic | Active link highlighting, mobile hamburger menu |
| **Dark Mode** | Not available | System-aware dark/light mode |
| **Animations** | Delayed content animations | Smooth scroll-reveal, animated counters |
| **Trust Signals** | Text only | Visual badges (80G, 12A, UP Govt.) |

### Frontend Improvements

| Aspect | Original | Improved |
|--------|----------|----------|
| **Performance** | Heavy animations delaying content | Optimized loading, lazy loading images |
| **Responsiveness** | Limited | Full responsive (mobile, tablet, desktop) |
| **Accessibility** | Basic | ARIA labels, semantic HTML, keyboard navigation |
| **User Feedback** | None | Toast notifications for actions |
| **Gallery** | Static images | Dynamic gallery from admin panel |
| **Volunteer Form** | Mock submission | Real API integration with validation |

### Backend Improvements

| Aspect | Original | Improved |
|--------|----------|----------|
| **Database** | None | PostgreSQL with NeonDB (serverless) |
| **Authentication** | None | JWT-based admin authentication |
| **Donation Tracking** | Mock | Real donation recording with 80G tax exemption |
| **Volunteer Management** | Mock | Real volunteer registration with admin dashboard |
| **Image Upload** | None | Cloudinary + base64 fallback |
| **API Structure** | None | RESTful API with proper error handling |
| **Security** | None | Rate limiting, password hashing, JWT |

### AI Features

| Aspect | Original | Improved |
|--------|----------|----------|
| **Chatbot** | None | AI-powered chatbot with Groq |
| **Speed** | N/A | 500-700 tokens/second (10x faster than standard) |
| **Context Awareness** | N/A | Knows user is on website (no "visit our website" responses) |
| **Fallback** | N/A | Rule-based responses when AI quota exceeded |
| **Related Topics** | N/A | Auto-suggests follow-up questions |

---

## 🧪 Testing

### Test API Endpoints

```bash
# Health check
curl http://localhost:3000/api/health

# Login (admin)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@nayepankh.com","password":"admin123"}'

# Get donations (requires token)
curl -X GET http://localhost:3000/api/donations \
  -H "Authorization: Bearer YOUR_TOKEN"

# Chatbot
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"How can I donate?"}'
```

### Test Admin Dashboard

1. Go to `http://localhost:3000/admin`
2. Login: `admin@nayepankh.com` / `admin123`
3. Upload images, view donations, manage volunteers

---

## 🎯 Future Roadmap

- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email notifications for donors and volunteers
- [ ] Volunteer scheduling and task assignment
- [ ] Donation receipts and 80G certificates
- [ ] Social media integration
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Prashant Shukla** — Founder, NayePankh Foundation
- **NayePankh Team** — For their vision and mission
- **All Volunteers** — Making a difference every day

---

## 📞 Contact

- **Email:** contact@nayepankh.com
- **Phone:** +91 8318500748
- **Website:** [https://nayepankh.com](https://nayepankh.com)
- **Instagram:** [@nayepankhfoundation](https://instagram.com/nayepankhfoundation)
- **LinkedIn:** [NayePankh](https://linkedin.com/company/nayepankh)

---

Made with ❤️ for a better India
```

---

## 🎨 **Bonus: Add a `.env.example` File**

Create this file for others to copy:

```env
# Server
PORT=3000
NODE_ENV=development

# Database (NeonDB)
DATABASE_URL=postgresql://username:password@host/database

# JWT
JWT_SECRET=your-secret-key-change-this

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Groq AI
GROQ_API_KEY=

# Google Gemini (fallback)
GEMINI_API_KEY=
```

---

## 📊 **README Comparison Table**

| Section | What It Covers |
|---------|----------------|
| **Features** | All UI/UX, AI, and backend features |
| **Tech Stack** | Complete list of technologies used |
| **Improvements** | Before/after comparison table |
| **API Testing** | Curl commands for testing |
| **Setup** | Step-by-step installation guide |
| **Roadmap** | Future features |

---

This README should make your project stand out for the internship! 🚀
