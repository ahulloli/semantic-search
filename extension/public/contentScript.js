// Content script that runs in the context of web pages
// This script can access the DOM of the current page

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractContent') {
    // Extract content from the current page
    const pageContent = document.body.innerText;
    // Limit content size to avoid extremely large payloads
    const truncatedContent = pageContent.substring(0, 15000);
    
    sendResponse({ content: truncatedContent });
  }
  return true;
});
