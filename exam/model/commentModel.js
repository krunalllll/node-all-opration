const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    recipeId: { type: mongoose.Schema.Types.ObjectId, ref: "recipe" },
    createdAt: { type: Date, default: Date.now }
});

const commentModel = mongoose.model("comment", commentSchema);
module.exports = commentModel;
