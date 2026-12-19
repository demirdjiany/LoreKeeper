import jwt from "jsonwebtoken";

export default function authenticateToken(req, res, next) {
  //authorization header
  const authHeader = req.headers.authorization;

  //checks if the authorization header is valid
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  //seperating Bearer from the token
  const token = authHeader.split(" ")[1];

  //validating the token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
