// server.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const app = express();
const loginRouter = require('./login');
const listingsRouter = require('./listings');

app.use(helmet());
app.use(cors({ origin: 'http://localhost:4200', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', loginRouter);
app.use('/api', listingsRouter);
 
app.listen(3000, () => console.log('Server running on port 3000'));
