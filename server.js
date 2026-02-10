const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const FILE = "posts.json";

app.use(express.json());
app.use(express.static("public"));

/* API: Get blogs */
app.get("/posts", (req, res) => {
  const data = fs.readFileSync(FILE);
  res.json(JSON.parse(data));
});

/* API: Add blog */
app.post("/posts", (req, res) => {
  const posts = JSON.parse(fs.readFileSync(FILE));
  posts.push(req.body);
  fs.writeFileSync(FILE, JSON.stringify(posts, null, 2));
  res.json({ message: "Post added" });
});

/* Default page */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () =>
  console.log(`Website running on http://localhost:${PORT}`)
);
