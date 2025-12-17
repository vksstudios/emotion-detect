# Face Scan 📸

**A privacy-first, in-browser emotion detector built with React & AI.**

![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg) ![React](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-7-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

Face Scan is a **neobrutalist** web application that uses your webcam to detect faces and emotions in real-time. It runs entirely in your browser using `@vladmandic/face-api`, meaning **no images are ever sent to a server**.

---

## ✨ Features

- **🔒 Privacy First**: All analysis happens locally on your device. Your face never leaves your browser.
- **🎭 Real-time Emotion Detection**: Instantly identifies happy, sad, angry, surprised, and other expressions.
- **💬 Wisdom Companion**: Automatically fetches a relevant quote based on your mood using the [Quotable API](https://github.com/lukePeavey/quotable).
- **🎨 Neobrutalist Design**: Bold colors, thick borders, and slick animations for a playful UI.
- **📁 Image Upload Support**: Don't have a webcam? Upload a photo to analyze it instantly.

---

## 🚀 Quick Start

You can run this project locally in just a few steps.

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/face-scan.git
   cd face-scan
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install client dependencies
   cd client
   npm install
   ```

3. **Start the application**
   ```bash
   # From the 'client' directory
   npm run dev
   ```
   
   The app will open at `http://localhost:5173`.

---

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/)
- **AI/ML**: [@vladmandic/face-api](https://github.com/vladmandic/face-api) (TensorFlow.js based)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📦 Deployment

This application is a static site, making it easy to deploy for free.

### Vercel / Netlify / GitHub Pages
Since the backend isn't required for the main functionality, you only need to deploy the `client` folder.

1. **Build Command**: `npm run build`
2. **Output Directory**: `dist`
3. **Root Directory**: `client`

*(Note: The `server` folder is included in this repo for experimental file-upload features but is **not** used by the live app.)*

---

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **Creative Commons Attribution-NonCommercial-ShareAlike 4.0** (CC BY-NC-SA 4.0) License.

**What this means:**
- ✅ **Personal Use**: You can use this for your own personal projects.
- ✅ **Modification**: You can modify and improve the code ("betterment").
- ❌ **No Business**: You **cannot** use this for commercial purposes or business.
- 🔄 **ShareAlike**: If you modify and distribute this, you must use the same license.

See `LICENSE` for more information.

---

*Made with ❤️ by VKS Studios*
