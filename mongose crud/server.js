const express = require("express");
const db = require("./config/db");
const User = require("./model/UserModel");

const app = express();

app.use(express.json());


// ================= CREATE USER =================
app.post("/users", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = new User({
      username,
      password,
    });

    const savedUser = await user.save();

    res.status(201).json(savedUser);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= GET ALL USERS =================
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();

    res.json(users);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= GET SINGLE USER =================
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= UPDATE USER =================
app.patch("/users/:id", async (req, res) => {
  try {
    const { username, password } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        username,
        password,
      },
      {
        new: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(updatedUser);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= DELETE USER =================
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "User deleted successfully",
      deletedUser,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= SERVER =================
app.listen(8203, () => {
  console.log("Server running on port 8203");
});