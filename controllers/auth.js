require('dotenv').config();

const asyncWrapperMiddleWare = require('../middleware/async-wrapper');
const { customErrorBuilder } = require('../errors/custom-error');
const User = require('../models/User');
const {
  passwordHasher,
  tokenGenerator,
  passwordChecker,
} = require('../utils/utils');

const register = asyncWrapperMiddleWare(async (req, res, next) => {
  const { name, email, password } = req.body;

  //   Validate user input
  if (!name || !email || !password) {
    return next(
      customErrorBuilder(
        'Name, email and password fields must be provided!',
        400
      )
    );
  }

  //   Hash the password
  const hashedPassword = await passwordHasher(password);

  const validatedUser = {
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
  };

  const newUser = await User.create({ ...validatedUser });
  //   Generate a token for authourization
  const token = tokenGenerator(newUser);

  res.status(201).json({ user: { name: newUser.name }, token });
});

const login = asyncWrapperMiddleWare(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    next(
      customErrorBuilder('email and password fields must be provided!', 400)
    );
  }
  // Check email in db
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user)
    return next(
      customErrorBuilder('Invalid credentials. User not found!', 404)
    );
  // Verify Password
  const isMatch = await passwordChecker(password, user.password);
  if (!isMatch)
    return next(
      customErrorBuilder(
        'Invalid credentials. Incorrect email or password!',
        404
      )
    );
  //   Generate a token for authourization
  const token = tokenGenerator(user);

  res.status(200).json({ user: { name: user.name }, token });
});

module.exports = { register, login };
