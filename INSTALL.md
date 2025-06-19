# Installation Guide: Semantic Search Q&A Chrome Extension

This guide will walk you through installing, building, and deploying both the Chrome extension frontend and the Cloudflare Workers backend.

## Prerequisites

- Node.js 16+ and npm installed
- A Cloudflare account (free tier works) for deploying the Worker
- An OpenAI API key

## Setup Steps

### 1. Install Dependencies

First, install all necessary dependencies for both the extension and backend:

```bash
# Run the setup script from the project root
chmod +x setup.sh
./setup.sh
```

Alternatively, you can install dependencies manually:

```bash
# Install root dependencies
npm install

# Install extension dependencies
cd extension
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Configure the Backend

1. Add your OpenAI API key as a secret to your Cloudflare Worker:

```bash
cd backend
npx wrangler secret put OPENAI_API_KEY
# When prompted, enter your OpenAI API key
```

2. Deploy the Cloudflare Worker:

```bash
npm run deploy
```

3. Note the URL of your deployed Worker (e.g., `https://semantic-search-api.yourusername.workers.dev`)

### 3. Configure the Extension

1. Update the extension's `.env` file with your Worker URL:

```bash
cd extension
```

Edit the `.env` file and update the `REACT_APP_API_URL` with your deployed Worker URL:

```
REACT_APP_API_URL=https://semantic-search-api.yourusername.workers.dev
INLINE_RUNTIME_CHUNK=false
```

### 4. Build the Extension

```bash
cd extension
npm run build:extension
```

This will create a `build` directory with the packaged extension.

### 5. Load the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" using the toggle in the top-right corner
3. Click "Load unpacked" and select the `extension/build` directory
4. The extension should now appear in your extensions list
5. Pin the extension to your toolbar for easy access

### 6. Using the Extension

1. Navigate to any webpage you want to ask questions about
2. Click the extension icon in your toolbar
3. Ask a question about the content on the page
4. The extension will extract the content, send it to your Cloudflare Worker, and display the answer

### 7. Packaging for Chrome Web Store (Optional)

If you want to package the extension for submission to the Chrome Web Store:

```bash
cd extension
npm run package
```

This will create a `dist/semantic-search-qa.zip` file that you can upload to the Chrome Web Store Developer Dashboard.

## Troubleshooting

- **API Connection Issues**: Ensure your Worker URL is correctly set in the extension's `.env` file and you've rebuilt the extension after making changes.
- **CORS Errors**: Make sure your Cloudflare Worker includes the proper CORS headers as specified in the backend code.
- **Chrome Extension Not Working**: Try refreshing the extension on the `chrome://extensions/` page or check the console logs for errors.
- **TypeScript Errors**: Make sure all type dependencies are properly installed.

## Development Workflow

1. Make changes to the extension code
2. Run `npm run build:extension` in the extension directory
3. Refresh the extension in Chrome's extension management page
4. Test your changes

For backend development:
1. Make changes to the Worker code
2. Run `npm run dev` in the backend directory for local testing
3. Deploy with `npm run deploy` when ready

## Security Notes

- Your OpenAI API key is stored securely as a Cloudflare Worker secret
- If users provide their own API key in the extension settings, it's stored in Chrome's local storage
- All communication with the OpenAI API happens through your secure Cloudflare Worker
