const recipeModel = require("../model/recipeModel");
const userModel = require("../model/userModel");
const commentModel = require("../model/commentModel");

const getAllRecipes = async (req, res) => {
    try {
        const recipes = await recipeModel.find().populate("userId");
        res.render("recipeList", { recipes });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error loading recipe list");
    }
};

const getMyRecipes = async (req, res) => {
    try {
        const recipes = await recipeModel.find({ userId: req.user.id }).populate("userId");
        res.render("myRecipes", { recipes });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error loading your recipes");
    }
};

const getAddRecipeForm = (req, res) => {
    res.render("recipeForm", { recipe: null, title: "Add New Recipe" });
};

const postAddRecipe = async (req, res) => {
    try {
        const { title, description, ingredients, instructions, image } = req.body;
        const newRecipe = new recipeModel({
            title,
            description,
            ingredients,
            instructions,
            image: image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
            userId: req.user.id
        });

        const savedRecipe = await newRecipe.save();

        await userModel.findByIdAndUpdate(req.user.id, {
            $push: { recipes: savedRecipe._id }
        });

        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error creating recipe");
    }
};

const getEditRecipeForm = async (req, res) => {
    try {
        const recipe = await recipeModel.findById(req.params.id);
        if (!recipe) {
            return res.status(404).send("Recipe not found");
        }

        if (recipe.userId.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).send("Unauthorized to edit this recipe");
        }

        res.render("recipeForm", { recipe, title: "Edit Recipe" });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error loading edit page");
    }
};

const postEditRecipe = async (req, res) => {
    try {
        const recipe = await recipeModel.findById(req.params.id);
        if (!recipe) {
            return res.status(404).send("Recipe not found");
        }

        if (recipe.userId.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).send("Unauthorized to edit this recipe");
        }

        const { title, description, ingredients, instructions, image } = req.body;
        await recipeModel.findByIdAndUpdate(req.params.id, {
            title,
            description,
            ingredients,
            instructions,
            image: image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop"
        });

        res.redirect("/recipes/my-recipes");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating recipe");
    }
};

const deleteRecipe = async (req, res) => {
    try {
        const recipe = await recipeModel.findById(req.params.id);
        if (!recipe) {
            return res.status(404).send("Recipe not found");
        }

        if (recipe.userId.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).send("Unauthorized to delete this recipe");
        }

        await recipeModel.findByIdAndDelete(req.params.id);

        await userModel.findByIdAndUpdate(recipe.userId, {
            $pull: { recipes: req.params.id }
        });

        await commentModel.deleteMany({ recipeId: req.params.id });

        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting recipe");
    }
};

const getRecipeDetails = async (req, res) => {
    try {
        const recipe = await recipeModel.findById(req.params.id)
            .populate("userId")
            .populate({
                path: "comments",
                populate: { path: "userId" }
            });

        if (!recipe) {
            return res.status(404).send("Recipe not found");
        }

        res.render("recipeItem", { recipe });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error loading recipe details page");
    }
};

const postComment = async (req, res) => {
    try {
        const { text } = req.body;
        const recipeId = req.params.id;

        const newComment = new commentModel({
            text,
            userId: req.user.id,
            recipeId
        });

        const savedComment = await newComment.save();

        await recipeModel.findByIdAndUpdate(recipeId, {
            $push: { comments: savedComment._id }
        });

        res.redirect(`/recipes/details/${recipeId}`);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error posting comment");
    }
};

module.exports = {
    getAllRecipes,
    getMyRecipes,
    getAddRecipeForm,
    postAddRecipe,
    getEditRecipeForm,
    postEditRecipe,
    deleteRecipe,
    getRecipeDetails,
    postComment
};
