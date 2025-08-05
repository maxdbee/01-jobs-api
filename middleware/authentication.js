require('dotenv').config();

const jwt = require('jsonwebtoken');
const { customErrorBuilder } = require('../errors/custom-error');
const User = require('../models/User');

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer '))
    return next(customErrorBuilder('Invalid token!', 400));

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: payload.userId, name: payload.name };
    next();
  } catch (error) {
    return next(customErrorBuilder('Invalid Authentication!', 400));
  }
};

module.exports = auth;
