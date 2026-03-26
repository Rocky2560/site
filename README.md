# Pioneer Oven - Take & Bake Pizza

This is a Next.js application for Pioneer Oven, a rustic take-and-bake pizza shop located in Cripple Creek, CO.

## Local Development Setup

To run this project on your local machine, follow these steps:

### 1. Prerequisites
- **Node.js**: Ensure you have Node.js 18 or later installed.
- **NPM**: This project uses NPM for package management.

### 2. Install Dependencies
In the root directory of the project, run:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory. To enable the AI-powered contact form and other Genkit features, you'll need to add your Google AI API key:
```env
GOOGLE_GENAI_API_KEY=your_api_key_here
```
*Note: You can obtain an API key for free from [Google AI Studio](https://aistudio.google.com/).*

### 4. Running the App
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:9002` (or the port specified in the console).

### 5. AI Developer Tools (Optional)
If you want to use the Genkit Developer UI to inspect or test the AI flows:
```bash
npm run genkit:dev
```

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Database & Auth**: Firebase (Firestore & Authentication)
- **AI Engine**: Genkit with Google Gemini 2.5 Flash
- **Icons**: Lucide React

## Project Structure
- `src/app`: Next.js pages and layouts.
- `src/components`: Reusable UI components (including ShadCN).
- `src/ai`: Genkit AI flows and configurations.
- `src/firebase`: Firebase client initialization and custom hooks.
- `src/lib`: Utility functions and placeholder data.# site
