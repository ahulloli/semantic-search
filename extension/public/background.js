// Background script for the Chrome extension
// This runs in the background and handles events

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Semantic Search Q&A Extension installed');
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageContent') {
    // Forward the message to the content script of the active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'extractContent' }, (response) => {
          if (chrome.runtime.lastError) {
            sendResponse({ error: chrome.runtime.lastError.message });
          } else {
            sendResponse({ content: response?.content });
          }
        });
      } else {
        sendResponse({ error: 'No active tab found' });
      }
    });
    return true; // Indicates async response
  }
});
