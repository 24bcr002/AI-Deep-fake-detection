# Veritas AI | Digital Forensics & Integrity Platform

Veritas AI is a premium, full-stack Content Verification Platform built with Next.js and MongoDB. It empowers users to detect AI-manipulated media and verify the authenticity of online information.

## 🚀 Features

- **Deepfake Detector**: Image and video manipulation analysis using simulated AI models.
- **Audio Forensics**: Voice cloning and synthesis detection with spectral visualization.
- **News Verifier**: URL/Text credibility scoring and political bias assessment.
- **Forensic History**: Persistent storage of all scans and reports.
- **User Ecosystem**: Secure authentication with NextAuth.js and personalized dashboards.
- **Expert Analytics**: Track manipulation rates and forensic impact updates.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, CSS Modules.
- **Backend**: Next.js API Routes (Route Handlers).
- **Database**: MongoDB (Mongoose ODM).
- **Security**: NextAuth.js, BCrypt.js.
- **Design**: Premium glassmorphism with custom neon tokens.

## ⚙️ Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Environment Variables**:
   Create a `.env.local` file:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_secret_string
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **Run Dev Server**:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `/app`: Main application routes and API handlers.
- `/components`: Shared React components (Sidebar, Header, Layout).
- `/lib`: Database connection utilities.
- `/models`: Mongoose schemas for Users, Scans, and Reports.

---
*Built for the future of digital forensics.*
