const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { ACCESS_TOKEN_LIFETIME_SECONDS, PASSWORD_SALT_ROUNDS } = require('../helpers/constants');
const HttpError = require('../helpers/http-error');
const Session = require('../models/session');
const User = require('../models/user');

const MONGO_DUPLICATE_KEY = 11000;

const toPublicUser = ({ id, name, email }) => ({ id, name, email });

const hashToken = token => crypto.createHash('sha256').update(token).digest('hex');

const createAccessToken = session =>
  jwt.sign({ sessionId: session.id }, process.env.JWT_SECRET, {
    subject: String(session.userId),
    expiresIn: ACCESS_TOKEN_LIFETIME_SECONDS,
  });

const register = async (req, res) => {
  const { name, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);

  try {
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json({ user: toPublicUser(user) });
  } catch (error) {
    if (error.code === MONGO_DUPLICATE_KEY) throw new HttpError(409, 'Email is already in use');
    throw error;
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  const isPasswordCorrect = user && (await bcrypt.compare(password, user.passwordHash));
  // Same message for both cases, so it does not reveal which one is wrong.
  if (!isPasswordCorrect) throw new HttpError(401, 'Email or password is wrong');

  const refreshToken = crypto.randomBytes(32).toString('hex');
  const session = await Session.create({
    userId: user.id,
    refreshTokenHash: hashToken(refreshToken),
  });
  res.json({ accessToken: createAccessToken(session), refreshToken, user: toPublicUser(user) });
};

const refresh = async (req, res) => {
  const session = await Session.findOne({ refreshTokenHash: hashToken(req.body.refreshToken) });
  if (!session) throw new HttpError(401, 'Not authorized');
  res.json({ accessToken: createAccessToken(session) });
};

const logout = async (req, res) => {
  await req.session.deleteOne();
  res.sendStatus(204);
};

module.exports = { register, login, refresh, logout };
