const { ValidationError } = require("yup");

module.exports.validationErrorHandlers = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(422).send({ message: err.errors[0] });
  }
  nest(err);
};

module.exports.errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    retutn;
  }
  res.status(500).send({ message: "Server error" });
};
