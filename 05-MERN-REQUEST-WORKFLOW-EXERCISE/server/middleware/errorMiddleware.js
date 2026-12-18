function errorMiddleware(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors = Array.isArray(err.errors) ? err.errors : undefined;

  if (err.name === "ValidationError") {
    status = 400; message = "Validation failed";
    errors = Object.values(err.errors).map(item => item.message);
  } else if (err.code === 11000) {
    status = 409; message = "Email already exists";
  } else if (err.name === "CastError") {
    status = 400;
    message = req.originalUrl.includes("/requests") ? "Invalid request id" : "Invalid user id";
  } else if (err.name === "JsonWebTokenError") {
    status = 401; message = "Invalid token";
  } else if (err.name === "TokenExpiredError") {
    status = 401; message = "Token expired, please login again";
  } else if (!err.statusCode) {
    status = 500; message = "Internal server error";
  }

  const body = { success: false, message };
  if (errors) body.errors = errors;
  res.status(status).json(body);
}
module.exports = errorMiddleware;
