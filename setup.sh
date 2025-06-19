#!/bin/bash

# Semantic Search Q&A Chrome Extension setup script

echo "Setting up Semantic Search Q&A Chrome Extension..."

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

echo "Setup complete! To start working on the project:"
echo "1. For extension development: npm run start:extension"
echo "2. For backend development: npm run dev:worker"
echo "3. To build the extension for Chrome: npm run build:extension"
echo "4. To deploy the Cloudflare Worker: npm run deploy:worker"
