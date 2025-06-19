// Cloudflare Worker script for handling semantic search API requests

// Configure CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Handle OPTIONS request for CORS
const handleOptions = request => {
  return new Response(null, {
    headers: corsHeaders,
    status: 204,
  });
};

// Main handler function for incoming requests
async function handleRequest(request) {
  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return handleOptions(request);
  }

  // Only accept POST requests for /query endpoint
  if (request.method === 'POST' && new URL(request.url).pathname === '/query') {
    try {
      const requestData = await request.json();
      const { question, context } = requestData;
      
      if (!question || !context) {
        return new Response(
          JSON.stringify({ error: 'Question and context are required' }),
          {
            status: 400,
            headers: {
              'Content-Type': 'application/json',
              ...corsHeaders,
            },
          }
        );
      }

      // Call OpenAI API to get the answer
      const answer = await getAnswerFromOpenAI(question, context);
      
      return new Response(
        JSON.stringify({ 
          question, 
          answer 
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            ...corsHeaders,
          },
        }
      );
    } catch (error) {
      console.error('Error processing request:', error);
      
      return new Response(
        JSON.stringify({ error: 'Failed to process request' }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            ...corsHeaders,
          },
        }
      );
    }
  }

  // Handle unknown routes
  return new Response(
    JSON.stringify({ error: 'Not found' }),
    {
      status: 404,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
      },
    }
  );
}

// Function to call OpenAI API for answering questions
async function getAnswerFromOpenAI(question, context) {
  const apiKey = OPENAI_API_KEY; // Environment variable from Cloudflare
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that answers questions based on the provided context. If the answer cannot be found in the context, say that you don\'t know based on the given information.'
          },
          {
            role: 'user',
            content: `Context: ${context}\n\nQuestion: ${question}\n\nPlease answer the question based only on the context provided.`
          }
        ],
        temperature: 0.5,
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('OpenAI API error:', data);
      throw new Error(`OpenAI API error: ${data.error?.message || 'Unknown error'}`);
    }
    
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw new Error('Failed to get answer from OpenAI');
  }
}

// Event listener for incoming requests
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});
