const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
    recipes: [{ type: mongoose.Schema.Types.ObjectId, ref: "recipe" }]
});

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;
