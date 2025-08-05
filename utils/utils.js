require('dotenv').config();

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const tokenGenerator = (user) => {
  const token = jwt.sign(
    { userId: user._id, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_LIFETIME }
  );

  return token;
};

const passwordHasher = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  return hashedPassword;
};

const passwordChecker = async (loginPassword, hashedPassword) => {
  const isMatch = await bcrypt.compare(loginPassword, hashedPassword);

  return isMatch;
};

module.exports = { tokenGenerator, passwordHasher, passwordChecker };
