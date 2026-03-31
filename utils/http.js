function badRequest(res, message, details) {
  return res.status(400).json(details ? { message, details } : { message });
}

function notFound(res, message = "Not found") {
  return res.status(404).json({ message });
}

function serverError(res, error) {
  return res.status(500).json({ message: "Internal server error", error: error?.message });
}

module.exports = { badRequest, notFound, serverError };

