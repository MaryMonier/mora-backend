import jwt from "jsonwebtoken";

const USERS = [
  { username: "admin", password: "1234",    role: "admin" },
  { username: "staff", password: "staff123", role: "staff" }
];

export const login = (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { role: user.role, username: user.username },
    process.env.JWT_SECRET
  );

  res.json({ token, role: user.role });
};