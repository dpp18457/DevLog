const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let posts = [];

// GET all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// POST a new post
app.post("/posts", (req, res) => {
  const newPost = {
    title: req.body.title,
    body: req.body.body,
    category: req.body.category,
    time: new Date().toLocaleTimeString()
  };

  posts.push(newPost);
  res.json(newPost);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
    