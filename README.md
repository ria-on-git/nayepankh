# NayePankh Foundation Website - Redesign

A modern, full-stack website for NayePankh Foundation, an Indian student-led NGO. Built with **Node.js, Express, PostgreSQL, and Groq AI** to deliver a seamless donation, volunteer management experience for the admin and allow users to navigate the website with ease.

- **Current Official Website:** [https://nayepankh.com](https://nayepankh.com)

---

## 🚀 Features

### 🎨 UI/UX Improvements
- I noticed that in a few places, important content was visible only after scrolling down.
  - for e.g: on the homepage itself, the name isnt clearly visible and the background image makes the content quite unreadable.
  - another e.g: i noticed that when we go to the donate page, it is only on the third scroll that the user finally reaches the actual donate button which takes away from the user experience. in addition to that, the founder's letter, though extremely heart-touching, appears as a long paragraph that users do not tend to entirely read.
  - therefore, i resorted to using a lighter background for the main page, clearly highlighting the name of the foundation clearly along with important tags for the certifications while for the donate page, i created a form that gives the user options for donation while specifying what that impact that donation has. i, also, shortened the founder's note to a much more concise paragrapgh that is more attention-friendly for users, neither taking up too much space nor time for them to read.
- continuing the attention-friendliness, i also noticed that the activities, the impacts of the foundation were specified in the form of large paragraphs on the main page, which makes it difficult for users to actually absorb the main points from.
  - so i divided the main page into sections, one of which is "ABOUT US" which has multiple focus cards that highlight the different activities undertaken by the foundation.
- another feature that i noticed when i first went through the website, was how there were tabs for media coverage and certificates that displayed awkwardly large images. While I can understand that it could be for better visibility, that is not efficient use of space.
  - instead, i made sections on the same page for everything including the certificates and media, where all images are displayed in a clear format, that the user can click on to zoom in, if they wish to see it more closely.
  - important sections are also mentioned in the navbar, making sure that they are still clearly visible and easily navigable through a click on the navbar. 
- i also integrated a light and a dark mode which is easily accesible through a floating button on the bottom right corner of the screen.
- the chatbot is also placed just above the mode toggle button which is clearly visible and easily accessible to the user.
- responsive across all devices with smooth animations that are not overstimulating.
  
### 🤖 AI-Powered Chatbot
- groq ai (llama=3.3-70b-versatile)is used which is extremely fast (500-700 tokens)
- it answers questions relevant to the foundation, in a friendly manner and based on facts about the foundation.
- i have also made sure it answers indirect but still relevant questions such as "what is the 80G certificate?" which is soemthing i did not know of before i read it on the website. in a test run, i asked it "what is my favourite animal?" from which it redirected me to the foundation's work towards animal welfare. so, it doesn't stray from the main topic but still engages the user and answers the question. 

### 🖥️ Backend Features
- JWT-based admin authentication with rate limiting
- i incorporated an admin dashboard that where any applications made, to join the foundation are reflected along with donations with its details.
- Cloudinary-powered image upload with base64 fallback allowing admins to upload pictures relevant to the activities done by the foundation (can be viewed by users, on the main page under the impacts gallery)
- NeonDB integration with SSL support
- well-structured api endpoints
- Rate Limiting prevents abuse on login endpoints

### 📊 Admin Dashboard
- **Gallery Management** — Upload, view, and delete images
- **Donation Analytics** — View total donations, amount collected, and monthly donors
- **Volunteer Applications** — Review and manage volunteer registrations
- **Auto-Refresh** — Real-time data updates every 30 seconds
- **Secure Login** — Admin-only access with JWT authentication

---

## 🛠️ Tech Stack

### Frontend
- **HTML**
- **CSS**
- **Vanilla JS**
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
- **Razorpay** — Payment gateway (placeholder) ```is used in the current website and can be integrated with this version```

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

## 🎯 Improvements Over Original Website

### UI/UX Improvements

| Aspect | Original | Improved |
|--------|----------|----------|
| **Content Visibility** | Content appeared after 3 scrolls | Content visible immediately above the fold |
| **Information Display** | Two long paragraphs | Bullet points with icons |
| **Certificates** | 3 certificates not fully visible, blue outline | Horizontal scroll + click-to-zoom lightbox |
| **Media Coverage** | Newspaper collage (unreadable) | Gallery layout with click-to-zoom |
| **Navigation** | Basic | Active link highlighting, mobile hamburger menu |
| **Dark Mode** | Not available | System-aware dark/light mode |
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

### Test Admin Dashboard

1. Go to `http://localhost:3000/admin`
2. Login: `admin@nayepankh.com` / `admin123`
3. Upload images, view donations, manage volunteers

---

## 🎯 Future Roadmap

- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email notifications for donors and volunteers
- [ ] Volunteer scheduling and task assignment
- [ ] Multi-language support


