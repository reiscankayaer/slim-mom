const jwt = require('jsonwebtoken');
const HttpError = require('../helpers/http-error');
const Session = require('../models/session');
const User = require('../models/user');

const readToken = token => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Not authorized');
  }
};

// Checks the Bearer token, then sets req.user and req.session for the next handlers.
const authenticate = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new HttpError(401, 'Not authorized');

  const { sub: userId, sessionId } = readToken(token);
  const [user, session] = await Promise.all([
    User.findById(userId),
    Session.findOne({ _id: sessionId, userId }),
  ]);
  // The session is deleted on logout, so an old token stops working at once.
  if (!user || !session) throw new HttpError(401, 'Not authorized');

  req.user = user;
  req.session = session;
  next();
};

module.exports = authenticate;
