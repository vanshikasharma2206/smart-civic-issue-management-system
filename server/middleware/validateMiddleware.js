const { validationResult } = require("express-validator");

const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error(errors.array()[0].msg);
    err.statusCode = 400;
    return next(err);
  }
  return next();
};

module.exports = validate;
