const HttpError = require('../helpers/http-error');

// Usage: router.post('/', validateBody(schema), controller)
const validateBody = schema => (req, res, next) => {
  const { error, value } = schema.validate(req.body ?? {}, {
    abortEarly: false,
    errors: { wrap: { label: false } },
  });
  if (error) return next(new HttpError(400, error.message));

  req.body = value;
  next();
};

module.exports = validateBody;
