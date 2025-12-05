// // 1. Import the 'http' module (Native to Node.js)
// const http = require('http');
// // 2. Create an HTTP server
// // 'req' = Request (What the frontend sent us)
// // 'res' = Response (What we send back)
// const server = http.createServer((req, res)=>{
//     //log whenever someone visits our server
//     console.log('someone visited our server!');
//     //write a response to send to the client
//     res.statusCode = 200; //200 means OK
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello, I am your backend server ');
// });
//  //3. Define a port(the Door) and host name for our server to run on
// const PORT = 3000;
// server.listen(PORT, ()=>{
//     console.log(`Server is running on http://localhost:${PORT}/`);
// })
// 1. Import Express
// const express = require('express');
// const app = express();

// 2. Define Routes (The Menu)
// "When someone GETs the homepage ('/'), do this..."
// app.get('/', (req, res) => {
//     res.send('Hello from Express! This is much easier.');
// });

// // "When someone GETs the /about page..."
// app.get('/about', (req, res) => {
//     res.json({ 
//         message: "I am a Full Stack Developer in training", 
//         skills: ["Frontend", "Backend", "Git"]
//     });
// });

// // 3. Start the Server
// const port = 3000;
// app.listen(port, () => {
//     console.log(`Express server running on http://localhost:${port}`);
// });
const express = require('express');
const app = express();
const port = 3000;

// === NEW STEP: Middleware ===
// This allows your server to read JSON data sent in the "body" of a request
app.use(express.json()); 


// The root route
app.get('/', (req, res) => {
  res.send('Hello World! Welcome to my E-commerce Backend.');
});

// Your About route
app.get('/about', (req, res) => {
  res.json({
    message: "I am a Full Stack Developer in training",
    skills: ["Frontend", "Backend", "Git"]
  });
});

// === NEW STEP: A POST route ===
// This simulates a User Login
app.post('/login', (req, res) => {
  const { username, password } = req.body; // We extract data sent by the user

  // Simple logic to check if data was received
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  // Send back a success message with the data received
  res.json({
    message: `Welcome back, ${username}!`,
    status: "Login Successful"
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});