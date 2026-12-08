# 🛍️ Smart Mall AI Assistant

An AI-powered chatbot for shopping malls that helps visitors explore mall facilities, discover stores, find restaurants, check services, and get answers to their shopping-related questions.

## 🚀 Features

- **AI Chatbot:** Interactive chatbot powered by Google Gemini.
- **Store Discovery:** Helps visitors find shops and brands inside the mall.
- **Restaurant Information:** Provides information about dining options.
- **Mall Services:** Answers questions about facilities and visitor services.
- **Smart Responses:** Uses mall-specific data to provide relevant answers.
- **Responsive Interface:** Designed for desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **AI Integration:** Google Gemini API
- **Package Manager:** npm

## 📁 Project Structure

```text
event/
├── data/
│   └── mallData.js
├── public/
│   ├── index.html
│   ├── css/
│   └── js/
├── server.js
├── package.json
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/srushreddyseelam2452-droid/event.git
cd event
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
```

Replace `your_gemini_api_key` with your own Google Gemini API key.

### 4. Start the application

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:3000
```

## 🌐 Deployment

This project can be deployed using Render.

- **Runtime:** Node
- **Build Command:** `npm install`
- **Start Command:** `npm start`

Add these environment variables in Render:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`

Render automatically provides the `PORT` environment variable.

## 🔐 Security

- Keep your Gemini API key private.
- Never commit your `.env` file to GitHub.
- Store API keys securely in deployment environment variables.

## 🎯 Project Goal

To improve the shopping mall visitor experience through an AI-powered assistant that makes discovering stores, restaurants, facilities, and mall information easier and faster.

## 👨‍💻 Author

**Srush Reddy Seelam**

GitHub: [@srushreddyseelam2452-droid](https://github.com/srushreddyseelam2452-droid)

---

⭐ If you find this project interesting, consider giving it a star!
