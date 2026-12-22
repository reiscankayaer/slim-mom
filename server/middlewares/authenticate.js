const HttpError = require('../helpers/http-error');

// TODO L3: check the Bearer token and set req.user. Until then every private route is closed.
const authenticate = (req, res, next) => {
  next(new HttpError(501, 'Authentication is not implemented yet'));
};

module.exports = authenticate;
