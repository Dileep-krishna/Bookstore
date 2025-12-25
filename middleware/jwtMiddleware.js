const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("=== Inside JWT Middleware ===");

  // 1. Check if authorization header exists
  const authHeader = req.headers.authorization;
  console.log("Authorization header:", authHeader);

  if (!authHeader) {
    console.error("Authorization header missing");
    return res.status(401).json({ message: "Authorization header missing" });
  }

  // 2. Extract token
  const tokenParts = authHeader.split(" ");
  console.log("Authorization header parts:", tokenParts);

  if (tokenParts.length !== 2) {
    console.error("Authorization header format invalid");
    return res.status(401).json({ message: "Authorization header format must be 'Bearer <token>'" });
  }

  const token = tokenParts[1];
  console.log("Extracted token:", token);

  if (!token) {
    console.error("Token missing after splitting authorization header");
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWTSecretKey);
    console.log("Decoded Token:", decoded);

    // 4. Attach user data to request
    req.user = decoded; // Attach entire decoded payload

    console.log("User attached to req object:", req.user);

    next();
  } catch (error) {
    console.error("JWT verification error:", error.message);
    return res.status(401).json({
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};

module.exports = jwtMiddleware;
