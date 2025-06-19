import React from 'react';
import { markdownToHtml } from '../utils/markdownParser';

interface AnswerDisplayProps {
  question: string;
  answer: string;
}

const AnswerDisplay: React.FC<AnswerDisplayProps> = ({ question, answer }) => {
  // Convert answer markdown to HTML
  const answerHtml = markdownToHtml(answer);
  
  return (
    <div className="answer-container">
      <div className="question">
        <h3>Question:</h3>
        <p>{question}</p>
      </div>
      <div className="answer">
        <h3>Answer:</h3>
        <div 
          className="answer-content"
          dangerouslySetInnerHTML={{ __html: answerHtml }}
        />
      </div>
    </div>
  );
};

export default AnswerDisplay;
