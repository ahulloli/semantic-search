/**
 * Utility functions for text processing in the Semantic Search Q&A extension
 */

/**
 * Truncates text to a maximum length while trying to preserve complete sentences
 * @param text The text to truncate
 * @param maxLength The maximum length to truncate to
 * @returns The truncated text
 */
export const truncateText = (text: string, maxLength: number = 15000): string => {
  if (text.length <= maxLength) {
    return text;
  }

  // Try to find a sentence end within 100 characters of the maxLength
  const truncated = text.substring(0, maxLength);
  const lastSentenceEnd = Math.max(
    truncated.lastIndexOf('.'), 
    truncated.lastIndexOf('!'), 
    truncated.lastIndexOf('?')
  );

  if (lastSentenceEnd > maxLength - 100) {
    return text.substring(0, lastSentenceEnd + 1);
  }

  return truncated;
};

/**
 * Extracts the main content from HTML by removing boilerplate elements
 * @param html The HTML text to process
 * @returns Cleaned text content
 */
export const extractMainContent = (html: string): string => {
  // This is a simplified content extraction
  // For a real extension, consider using a more robust approach
  const tempElement = document.createElement('div');
  tempElement.innerHTML = html;
  
  // Remove scripts, styles, and other non-content elements
  const scripts = tempElement.querySelectorAll('script, style, nav, footer, header');
  scripts.forEach(el => el.remove());
  
  return tempElement.innerText;
};

/**
 * Detects the main language of the text
 * @param text The text to analyze
 * @returns ISO language code or 'en' as default
 */
export const detectLanguage = (text: string): string => {
  // This is a placeholder - in a real extension you might use 
  // a language detection library or API
  return 'en';
};
