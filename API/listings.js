const listingRouter = require('express').Router();
const jwt = require('jsonwebtoken');
const SECRET_KEY = '1234567890abcdef'; // Test secret key

// Middleware to verify token
function verifyToken(req, res, next) {
 
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1]; // Bearer <token>
  if (!token) {
    return res.status(401).json({ message: 'Invalid token format' });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Token is invalid or expired' });
    }
    req.user = decoded; // store decoded payload
    next();
  });
}

// Protected endpoint
listingRouter.get('/listings', verifyToken, (req, res) => {
  const mockItems = [
    { id: "1", name: "Item One", description: "Description for item one" },
    { id: "2", name: "Item Two", description: "Description for item two" },
    { id: "3", name: "Item Three", description: "Description for item three" }
  ];

  res.json(mockItems);
});

module.exports = listingRouter;