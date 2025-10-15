const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

app.use((req, res, next) => {
  // Logs every request
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

app.use((req, res, next) => {
  console.log('This middleware runs for every request');
  next();
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  console.log(id);
  res.send(`User ID is: ${id}`);
});

app.get('/search', (req, res) => {
  const query = req.query.term;
  res.send(`Search query is: ${query}`);
});

app.post('/echo', (req, res) => {
  res.json({ echoed: req.body });
});

app.get('/', (req, res) => {
  res.send('Hello from express!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

require('dotenv').config();

const express = require('express')
const app = express()
const port = process.env.PORT;

app.use(express.json());

app.use((req, res, next) => {
  // Logs every request
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

app.get('/search', (req, res, next) => {
  const id = req.query;
  console.log(id);
  res.send(id);
  next();
});

app.get("/", (req, res) => {
  res.send("hello");
})

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  console.log(id);
  res.send(`User ID is: ${id}`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
