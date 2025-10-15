// raw-server.js (No NPM needed!)
const http = require('http'); // Built-in module - like having a phone to receive calls

// Create our reception desk that handles visitors
const server = http.createServer((req, res) => {
  // req: Information about the visitor's request (what they want, which room they're looking for)
  // res: How we respond back to the visitor
  
  // If visitor asks for the main entrance using the correct method
  if (req.method === 'GET' && req.url === '/') {
    // Say "everything is OK" (200) and we're sending plain text
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    // Send our welcome message and end the conversation
    res.end('Hello from Raw Node.js!');
  } else {
    // If they're looking for a room that doesn't exist
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found :('); // Basic error message
  }
});

// Our reception desk location
const PORT = 3000;

// Start listening for visitors
server.listen(PORT, () => {
  console.log(`Raw server running on http://localhost:${PORT}`);
  console.log('Try visiting the above URL in your browser!');
});