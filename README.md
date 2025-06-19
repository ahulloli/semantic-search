# Semantic Search Q&A Chrome Extension

A Chrome extension that uses GPT-4 to answer questions based on the current webpage's content.

## Features

- Extract text content from active webpages
- Ask questions about the content using natural language
- Get AI-powered answers using OpenAI's GPT-4 model
- Clean, modern UI built with React and Tailwind CSS
- Secure backend powered by Cloudflare Workers

## Project Structure

- `/extension`: Chrome extension frontend (React)
- `/backend`: Cloudflare Worker backend API for OpenAI integration

## Setup Instructions

### Frontend (Chrome Extension)

1. Navigate to the extension directory:
   ```
   cd extension
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Build the extension:
   ```
   npm run build
   ```

4. Load the extension in Chrome:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `build` folder

### Backend (Cloudflare Worker)

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install Wrangler (Cloudflare Workers CLI):
   ```
   npm install -g wrangler
   ```

3. Login to your Cloudflare account:
   ```
   wrangler login
   ```

4. Set your OpenAI API key as a secret:
   ```
   wrangler secret put OPENAI_API_KEY
   ```

5. Deploy the Worker:
   ```
   wrangler deploy
   ```

6. Update the API_URL in `extension/src/services/apiService.ts` to your Worker's URL.

## Development

- For extension development:
  ```
  cd extension
  npm start
  ```

- For backend development (local testing):
  ```
  cd backend
  wrangler dev
  ```

## Security Notes

- The OpenAI API key is stored securely as a Cloudflare Worker secret
- All API requests use HTTPS
- CORS is properly configured for security

## License

MIT
