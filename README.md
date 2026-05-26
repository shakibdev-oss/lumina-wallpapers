# Lumina Wallpaper App

A premium, dark-themed wallpaper web application built with React, Vite, Tailwind CSS, and Framer Motion.

## Features
- Expressive Premium Dark UI with glassmorphism effects
- Responsive layout (Mobile & Desktop)
- Built-in UI structure: Navbar, Hero, Categories, Trending, Mobile/Desktop sections
- Uses the Pexels API for fetching high-quality wallpapers

## Setup Instructions

Since this is a React application using Vite, you will need Node.js installed on your machine.

### 1. Install Node.js
If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/) or install it via Homebrew:
```bash
brew install node
```

### 2. Install Dependencies
Navigate to this project folder in your terminal and run:
```bash
npm install
```

### 3. Pexels API Key
To use real live data from Pexels, create a `.env` file in the root directory and add your Pexels API key:
```env
VITE_PEXELS_API_KEY=your_api_key_here
```
*(The app currently uses stunning fallback images if no API key is provided, so you can preview the UI immediately!)*

### 4. Run the Development Server
Start the Vite dev server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser to view the application!
