/**
 * Simple utility functions to render markdown
 * This is a lightweight solution for the Chrome extension
 */

/**
 * Converts markdown text to HTML
 * @param markdownText The markdown text to convert
 * @returns HTML string
 */
export function markdownToHtml(markdownText: string): string {
  let html = markdownText;

  // Headers
  html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Code blocks
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Lists
  html = html.replace(/^\s*\d+\.\s+(.*$)/gm, '<li>$1</li>');
  html = html.replace(/^\s*[\*\-]\s+(.*$)/gm, '<li>$1</li>');

  // Replace multiple consecutive list items with a list
  html = html.replace(/<li>([\s\S]*?)<\/li>/g, (match) => {
    return '<ul>' + match + '</ul>';
  });

  // Fix nested lists
  html = html.replace(/<\/ul>\s*<ul>/g, '');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // Line breaks
  html = html.replace(/\n/g, '<br>');

  return html;
}
