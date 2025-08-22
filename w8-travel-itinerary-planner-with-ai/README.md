<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Travel Itinerary Planner with AI

A modern, interactive travel planning web app powered by Google Gemini AI and Google Maps. Plan your perfect journey with AI-generated itineraries, interactive maps, and beautiful animations.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Features

- 🤖 **AI-Powered Planning**: Generate personalized itineraries using Google Gemini AI
- 🗺️ **Interactive Maps**: Visualize your journey with Google Maps integration
- ✨ **Beautiful Animations**: Smooth transitions, confetti effects, and micro-animations
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🌙 **Dark/Light Mode**: Toggle between themes
- 🎯 **Smart Recommendations**: AI suggests activities, dining, and attractions

## Prerequisites

- Node.js (v16 or higher)
- Google Gemini API key
- Google Maps API key

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

1. **Copy the environment template:**
   ```bash
   cp env.example .env
   ```

2. **Get your API keys:**

   **Google Gemini API Key:**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key to your `.env` file

   **Google Maps API Key:**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable the **Maps JavaScript API**
   - Create credentials (API key)
   - Copy the key to your `.env` file

3. **Update your `.env` file:**
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

### 3. Run the App

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Troubleshooting

### Map Loading Issues

If you see map loading errors:

1. **Check API Key**: Ensure your Google Maps API key is correct
2. **Enable API**: Make sure "Maps JavaScript API" is enabled in Google Cloud Console
3. **Billing**: Verify your Google Cloud project has billing enabled
4. **Permissions**: Check that your API key has the necessary permissions

### AI Generation Issues

If itinerary generation fails:

1. **Check Gemini API Key**: Ensure your Gemini API key is valid
2. **Quota**: Check your Gemini API usage limits
3. **Network**: Verify your internet connection

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Maps**: Google Maps JavaScript API
- **AI**: Google Gemini API
- **Animations**: CSS animations, requestAnimationFrame
- **Routing**: React Router DOM

## License

This project is open source and available under the MIT License.
