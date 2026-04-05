// middleware/authMiddleware.js
/**
 * Simple role-based authorization middleware.
 * Expects the 'X-User-Role' header for mock authentication.
 * 
 * @param  {...string} allowedRoles - e.g. "admin", "analyst", "viewer"
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    // We are mocking authentication via request headers as requested.
    const userRole = req.header('X-User-Role');

    if (!userRole) {
      return res.status(401).json({ message: "Authentication required. Please provide X-User-Role header." });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: `Access denied. Requires one of: ${allowedRoles.join(', ')}` });
    }

    // Attach mock user object for downstream processing
    req.user = { role: userRole };
    next();
  };
}

module.exports = { authorize };
