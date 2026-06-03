import express from "express";
const app = express();
const port = 3000;

app.post("/api/auth/register", (req, res) => {
  res.send("ini endpoint register");
});

app.post("/api/auth/login", (req, res) => {
  res.send("ini endpoint login");
});

app.listen(port, () => {
  console.log(`http://localhost:${port}/`);
});
