const bcrypt = require('bcryptjs')
const JWT = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()

const Users = []

async function Register(request,response) {
    const { name, email, password, role } = request.body;
    
    const exists = Users.find(u => u.email === email);
  if (exists) {
    return response.status(400).json({ message: "User already exists" });
  }
  
  const hashedPassword = await bcrypt.hash(password, 10)

  const user = {
    id: Users.length + 1,
    name,
    email,
    password: hashedPassword,
    role: role || "user"
  };

  Users.push(user)

  response.status(201).json({
    message: "User registered successfully",
    user: { id: user.id, email: user.email, role: user.role }
  });

}

async function Login(request, response) {
    const {email, password} = request.body
    const user  = Users.find((u)=> u.email === email)
    if (!user) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

 const Payload = {id: user.id , role: user.role}
 const Jwt_Secrets = process.env.JWT_SECRET
 const expires = process.env.EXPRIES_IN

 const token = JWT.sign(Payload,Jwt_Secrets,{expiresIn:expires})
  
 response.status(201).json({ message: "User Create", data: { token } });

  response.status(201).json({ message: "User Create", data: { user } });


}

function Dashboard(request,response) {
    response.json({ message: `Welcome user ${req.user.id}` });
}

function admin(request,response) {
    response.json({ message: "Welcome Admin" });
}

module.exports = {Register,Login,Dashboard,admin}