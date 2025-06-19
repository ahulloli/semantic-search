import axios from 'axios';

// The base URL for our Cloudflare Worker API
const API_URL = process.env.REACT_APP_API_URL || 'https://semantic-search-api.your-worker.workers.dev';

// Extract content from the current active tab
export const extractCurrentPageContent = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) {
        reject('No active tab found');
        return;
      }

      chrome.scripting.executeScript(
        {
          target: { tabId: tabs[0].id },
          func: () => {
            // Extract main content from the page
            const bodyText = document.body.innerText;
            // Limit content size to avoid extremely large payloads
            return bodyText.substring(0, 15000);
          },
        },
        (results) => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError);
            return;
          }
          
          if (!results || results.length === 0) {
            reject('No content found');
            return;
          }
          
          resolve(results[0].result as string);
        }
      );
    });
  });
};

// Send question and context to the backend and get AI-generated answer
export const askQuestion = async (question: string, context: string): Promise<string> => {
  try {
    const response = await axios.post(`${API_URL}/query`, {
      question,
      context,
    });
    
    return response.data.answer;
  } catch (error) {
    console.error('Error asking question:', error);
    throw new Error('Failed to get answer from AI service');
  }
};
