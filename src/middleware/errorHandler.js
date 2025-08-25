// (Optional) Example middleware file – not used directly here but kept for expansion
export default function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({ ok: false, error: err.message || "Server error" });
}