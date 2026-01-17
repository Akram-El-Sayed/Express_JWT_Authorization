const JWT = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()

function Auth(request, response , next) {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
    return response.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  const Jwt_Secrets = process.env.JWT_SECRET

  try {
    const decoded = JWT.verify(token, Jwt_Secrets);
    request.user = decoded; // { id, role }
    next();
  } catch (err) {
    response.status(401).json({ message: "Invalid token" });
  }
}

module.exports = {Auth}