const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config()

PORT = process.env.PORT || 3000


app.get('/', (req, res) => {
  res.send('Welcome to the Home Page')
})

app.get('/login', (req, res) => {
  res.send('Login here')
})


app.get('/register', (req, res) => {
  res.send('Register here')
})

app.get('/home', (req, res) => {
  res.send('Home here')
})


app.get('/contact', (req, res) => {
  res.send('Contact here')
})


app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})