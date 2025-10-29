const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.message.includes("not found")) {
    return res.status(404).json({ error: err.message, status: false });
  }

  if (
    err.message.includes("Invalid") ||
    err.message.includes("must be at least") ||
    err.message.includes("Status must be one of") ||
    err.message.includes("are required")
  ) {
    return res.status(400).json({ error: err.message, status: false });
  }

  if (err.message.includes("Failed to fetch ")) {
    return res.status(500).json({ error: err.message, status: false });
  }

  if (err.message.includes("Unauthorized")) {
    return res.status(401).json({ error: err.message, status: false });
  }

  res.status(500).json({ error: "Internal server error", status: false });
};

export default errorHandler;
