// const jwt = require("jsonwebtoken");

// const adminJwtMiddleware = (req, res, next) => {
//   console.log("Inside Admin JWT middleware");

//   const token = req.headers.authorization.split(" ")[1];
//   console.log(token);

//   try {
//     const jwtResponse = jwt.verify(token, process.env.JWTSecretKey);
//     console.log(jwtResponse);

//     if (jwtResponse.role !== "admin") {
//       res.status(403).json("Access denied: Not an admin");
//     } else {
//       req.payload = jwtResponse.userMail;
//       next();
//     }
//   } catch (error) {
//     res.status(501).json("Invalid token", error);
//   }
// };

// module.exports = adminJwtMiddleware;

const jwt = require("jsonwebtoken");

const jwtAdminMiddleware = (req, res, next) => {
  console.log("Inside jwtAdminMiddleware");
  const token = req.headers.authorization.split(" ")[1]
  console.log(token);

  try {
    const jwtResponse = jwt.verify(token, process.env.JWTSecretKey);
    console.log(jwtResponse);
    req.payload = jwtResponse.userMail;
    req.role = jwtResponse.role;
    if(jwtResponse.role == "admin"){
      next()
    }else{
      res.status(401).json("Unauthorized User")
    }
  } catch (error) {
    res.status(401).json("Invalid token", error);
  }
};

module.exports = jwtAdminMiddleware;

