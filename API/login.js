const loginRouter = require('express').Router();
const { USERS } = require('./user-model');
const jwt = require('jsonwebtoken');
const SECRET_KEY = '1234567890abcdef'; // Test secret key

loginRouter.post('/login', (req, res) => {
  console.log('Login request received:', req.body);
  const { username, password } = req.body;
  const foundUser = USERS.find(
    user => {
      return user.username === username && user.password === password
    }
  );
  
  if (!foundUser) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Create token with role info
  const token = jwt.sign(
    { email: foundUser.email, role: foundUser.role },
    SECRET_KEY,
    { expiresIn: '1h' }
  );
  
  res.json({
    token,
    user: {
      username: foundUser.username,
      role: foundUser.role
    }
  });
});

module.exports = loginRouter;


