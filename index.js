const express = require("express");
const app = express();
const PORT = 4000;

// Middleware to parse URL-encoded and JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Simple error handler for invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON format" });
  }
  next();
});

const students = [
  { id: 1, name: "John Doe", age: 20 },
  { id: 2, name: "Jane Doe", age: 22 },
  { id: 3, name: "Bob Smith", age: 21 },
];

const tech = [
  { id: 1, name: "React", age: 20 },
  { id: 2, name: "Angular", age: 22 },
  { id: 3, name: "Vue", age: 21 },
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome 👌❤️");
});

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Register a new tech
app.post("/tech-register", (req, res) => {
  console.log("Request body:", req.body);

  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ error: "Name and age are required" });
  }

  const newTech = {
    id: tech.length + 1,
    name,
    age,
  };

  tech.push(newTech);
  res.status(201).json(newTech);
});

// Get all tech
app.get("/tech", (req, res) => {
  res.json(tech);
});

app.listen(PORT, () => {
  console.log(`App listening on http://localhost:${PORT}`);
});
