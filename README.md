# 🚀 SwiftSEO - Smart SEO Analyzer

<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <b>A full-stack tool that turns any website URL into a complete SEO report in seconds.</b><br>
  Score, Speed, Keywords, Fixes and History - everything in one dashboard.
</p>

<p align="center">
  <a href="#-live-demo">Demo</a> •
  <a href="#-why-swiftseo">Why SwiftSEO</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-usage-guide">Usage</a> •
  <a href="#-seo-scoring-system">Scoring</a> •
  <a href="#-api-reference">API</a> •
  <a href="#-troubleshooting">Troubleshooting</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

---

## 📸 Live Demo

Try with this example:

Input:
Website URL: https://www.w3schools.com
Keyword: learn html

Output:
SEO Score: 50 / 100
Page Speed: 45 / 100
Title: W3Schools Online Web Tutorials
Meta Description: Not Found
H1 Tags: 5 | H2 Tags: 16
Total Images: 28 | Images Without Alt: 22
Total Links: 314
Save Status: Successfully saved to MongoDB

---

## 💡 Why SwiftSEO

Most free SEO tools only show a number. SwiftSEO explains the reason behind that number, tells you what is broken, and saves every result so you can track improvement over time. It is built for students, freelancers, bloggers and small business owners who want fast, honest and actionable SEO feedback without paying for expensive tools.

---

## ✨ Key Features

### Real-Time Website Analysis
Paste any URL with a target keyword and get a full report instantly. The tool fetches the live HTML itself, so you never need to open the target site manually.

### Intelligent SEO Score
A 0 to 100 score calculated from Title, Meta Description, H1 structure and Image Alt Text. Each factor carries equal weight, making the result easy to understand.

### Page Speed Insight
Speed is fetched through Google PageSpeed Insights when a key is available. When the key is missing, SwiftSEO estimates speed from HTML size to keep the report complete.

### Keyword Idea Engine
You get 8+ related keyword ideas for every search. Datamuse API is tried first, and a built-in smart generator works as backup, so ideas never come back empty.

### Actionable Fix List
Instead of vague advice, you get clear tasks like add a Meta Description, keep only one H1 tag, or add Alt Text to 22 images.

### Search History With MongoDB
Every analysis is stored in MongoDB Atlas. The dashboard shows Recent Searches and Total Checks, updated automatically after each new analysis.

### Four Layer Fetch System
Large sites often block bots. To survive that, SwiftSEO tries Direct Fetch with real browser headers, then AllOrigins Proxy, then Codetabs Proxy, and finally an Estimated Report. This design guarantees a result every time.

### Clean Responsive Dashboard
A modern interface built with React and Tailwind CSS that works smoothly on desktop, tablet and mobile.

---

## 🛠️ Tech Stack

Frontend Layer:
- React.js with Vite for fast development
- Tailwind CSS for styling
- Axios for API calls

Backend Layer:
- Node.js runtime
- Express.js for routing
- Axios for fetching remote websites
- Cheerio for parsing HTML and extracting SEO tags
- CORS and dotenv for configuration

Data Layer:
- MongoDB Atlas as cloud database
- Mongoose for schema and models

Third Party Services:
- Google PageSpeed Insights API for speed
- Datamuse API for keyword ideas
- AllOrigins and Codetabs for proxy fallback

---

## 📁 Project Structure

SwiftSEO/
- backend/
    - server.js - API, SEO logic, fetch engine, scoring
    - package.json - Backend dependencies
    - .env - MONGO_URI, PAGESPEED_API_KEY, PORT
- frontend/
    - src / App.jsx - Dashboard UI and result display
    - src / main.jsx - React entry point
    - vite.config.js - Vite configuration
    - package.json - Frontend dependencies
- README.md - Project documentation

---

## ⚙️ Installation

### Requirements
- Node.js v18 or newer
- npm package manager
- Free MongoDB Atlas account
- Git installed on your machine

### Step 1 - Get The Code
git clone https://github.com/sjaseem_12/SwiftSEO.git
cd SwiftSEO

### Step 2 - Setup Backend
cd backend
npm install

Create a file named .env inside backend folder with these values:
MONGO_URI=your_mongodb_connection_string_here
PAGESPEED_API_KEY=your_google_pagespeed_api_key
PORT=5000

Start the backend:
node server.js

Successful start looks like this:
SwiftSEO - MongoDB Connected
SwiftSEO Backend is running on http://localhost:5000

Verify in browser:
http://localhost:5000/
Expected text: SwiftSEO Backend is Running

### Step 3 - Setup Frontend
Open a second terminal window:
cd frontend
npm install
npm run dev

Open this address:
http://localhost:5173/

---

## 🎯 Usage Guide

First, type a website address in the URL field.
Second, type your main keyword in the Keyword field.
Third, press the Check SEO button.
Fourth, read your score, speed, tags, keyword ideas and fixes.
Fifth, scroll down to see your search saved under Recent Searches.

Important tip: Do not type the words URL: or Keyword: inside the boxes. Only type the actual address and the actual keyword.

---

## 🧠 SEO Scoring System

SwiftSEO reads the HTML and awards points like this:

Title Evaluation - 25 Points
- Length between 30 and 60 characters earns full points
- Short, long or missing title earns partial points plus a fix tip

Meta Description Evaluation - 25 Points
- Present and longer than 50 characters earns full points
- Missing or too short earns partial points plus a fix tip

Heading Evaluation - 25 Points
- Exactly one H1 tag earns full points
- Zero or multiple H1 tags earn partial points plus a fix tip

Image Evaluation - 25 Points
- Every image with Alt Text earns full points
- Any image without Alt Text earns partial points plus a fix tip

Final total is always between 0 and 100.

---

## 🔌 API Reference

Endpoint 1 - Analyze Website
POST /api/analyze
Request body:
{
  "url": "https://www.w3schools.com",
  "keyword": "learn html"
}

Success response contains:
id, url, title, description, h1, h2, images, imagesNoAlt, links, seoScore, pageSpeed, keywordIdeas, fixes

Endpoint 2 - Recent Searches
GET /api/recent
Returns the latest 10 saved analyses, newest first.

Endpoint 3 - Total Count
GET /api/stats
Returns an object like { "total": 12 }

Endpoint 4 - Health Check
GET /
Returns a short message confirming the backend is alive.

---

## 🐛 Troubleshooting

Problem: Backend folder cannot be deleted during git pull.
Cause: node server.js is still running and Windows has locked the folder.
Fix: Type n in git prompt, stop backend with Ctrl + C, then run git pull again.

Problem: Dashboard shows Total Checks as 0.
Cause: Backend terminal was closed, so nothing could be saved.
Fix: Keep the backend terminal open while using the frontend.

Problem: Old result keeps showing after code change.
Cause: Browser is using cached JavaScript.
Fix: Hard refresh with Ctrl + Shift + R.

---

## 🔮 Roadmap

- Export report as PDF
- Compare two websites side by side
- Audit all pages of a site, not just homepage
- User accounts with JWT login
- Public deployment on Vercel and Render

---

## 🤝 Contributing

Contributions are welcome from everyone.

First, fork this repository.
Second, create a new branch for your feature.
Third, commit your work with a clear message.
Fourth, push your branch to your fork.
Fifth, open a Pull Request and describe your change.

---

## 📝 License

Released under the MIT License. You are free to use, modify and share this project with attribution.

---

## 👨‍💻 Author

Sheikh Jaseem
Full Stack Developer focused on HTML, CSS, JavaScript, React, Node.js and MongoDB.

GitHub: https://github.com/jaseemsheikh
Instagram: https://instagram.com/sjaseem_12
Portfolio: https://my-portfolio-project-manager2.vercel.app/

---

<p align="center">
  ⭐ If this project helped you, please give it a star. ⭐ <br>
  Crafted with dedication by Sheikh Jaseem
</p>
