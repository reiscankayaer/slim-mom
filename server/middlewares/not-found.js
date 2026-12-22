const HttpError = require('../helpers/http-error');

const notFound = (req, res, next) => {
  next(new HttpError(404, 'Not found'));
};

module.exports = notFound;
