const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let blogs = [];


app.post("/blog", (req, res) => {
  const { title, category, description, content } = req.body;

  
  if (!title || !category || !description || !content) {
    return res.status(400).json({
      success: false,
      message: "All fields (title, category, description, content) are required.",
    });
  }

  const newBlog = {
    id: blogs.length + 1,
    title,
    category,
    description,
    content,
  };

  blogs.push(newBlog);

  res.status(201).json({
    success: true,
    message: "Blog created successfully!",
    data: newBlog,
  });
});


app.get("/blog/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogs.find((b) => b.id === blogId);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found.",
    });
  }

  res.status(200).json({
    success: true,
    data: blog,
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
