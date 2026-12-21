
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

// Blog model
const Blog = mongoose.model(
  "Blog",
  {
    title: String,
    content: String,
    like: Number
  },
  "bloglist"
);

// CREATE - POST
app.post("/add", async (req, res) => {
  try {
    const data = await Blog.create({
      ...req.body,
      like: 0
    });

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to add blog" });
  }
});

// READ - GET
app.get("/display", async (req, res) => {
  try {
    const data = await Blog.find();
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to fetch blogs" });
  }
});

// UPDATE - PUT
app.put("/update/:id", async (req, res) => {
  try {
    const data = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        content: req.body.content
      },
      { new: true, runValidators: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to update blog" });
  }
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
  try {
    const data = await Blog.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to delete blog" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
