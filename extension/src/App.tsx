import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import AnswerDisplay from './components/AnswerDisplay';
import Settings from './components/Settings';
import History from './components/History';
import { extractCurrentPageContent, askQuestion } from './services/apiService';
import { saveToHistory } from './services/storageService';

const App: React.FC = () => {
  const [pageContent, setPageContent] = useState<string>('');
  const [pageUrl, setPageUrl] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'main' | 'settings' | 'history'>('main');

  useEffect(() => {
    // Extract content from the current page when extension opens
    const getPageContent = async () => {
      try {
        // Get the current tab's URL
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tabs[0]?.url) {
          setPageUrl(tabs[0].url);
        }

        const content = await extractCurrentPageContent();
        setPageContent(content);
      } catch (err) {
        setError('Failed to extract page content');
        console.error(err);
      }
    };
    
    getPageContent();
  }, []);

  const handleSearch = async (searchQuery: string) => {
    setQuestion(searchQuery);
    setLoading(true);
    setError(null);
    
    try {
      const response = await askQuestion(searchQuery, pageContent);
      setAnswer(response);
      
      // Save to history if we have a valid answer
      if (response && pageUrl) {
        await saveToHistory({
          question: searchQuery,
          answer: response,
          url: pageUrl
        });
      }
    } catch (err) {
      setError('Failed to get answer');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <div className="header-content">
          <h1>Semantic Search Q&A</h1>
          <div className="header-actions">
            <button 
              onClick={() => setView('history')} 
              className="icon-button"
              title="View search history"
            >
              📚
            </button>
            <button 
              onClick={() => setView('settings')} 
              className="icon-button"
              title="Settings"
            >
              ⚙️
            </button>
          </div>
        </div>
      </header>
      
      {view === 'main' ? (
        <main>
          <SearchBar onSearch={handleSearch} disabled={loading} />
          
          {loading && <div className="loading">Getting answer...</div>}
          
          {error && <div className="error">{error}</div>}
          
          {answer && !loading && (
            <AnswerDisplay question={question} answer={answer} />
          )}
        </main>
      ) : view === 'settings' ? (
        <Settings onClose={() => setView('main')} />
      ) : (
        <History onClose={() => setView('main')} />
      )}
      
      <footer>
        <p>Powered by GPT-4</p>
      </footer>
    </div>
  );
};

export default App;
