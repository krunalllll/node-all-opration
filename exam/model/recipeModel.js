const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    ingredients: { type: String },
    instructions: { type: String },
    image: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "comment" }]
});

const recipeModel = mongoose.model("recipe", recipeSchema);
module.exports = recipeModel;
