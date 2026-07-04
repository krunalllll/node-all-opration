const express = require("express");
const { 
    getAllRecipes, 
    getMyRecipes, 
    getAddRecipeForm, 
    postAddRecipe, 
    getEditRecipeForm, 
    postEditRecipe, 
    deleteRecipe, 
    getRecipeDetails, 
    postComment 
} = require("../controller/recipeController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllRecipes);
router.get("/details/:id", getRecipeDetails);

router.get("/my-recipes", requireAuth, getMyRecipes);
router.get("/add", requireAuth, getAddRecipeForm);
router.post("/add", requireAuth, postAddRecipe);
router.get("/edit/:id", requireAuth, getEditRecipeForm);
router.post("/edit/:id", requireAuth, postEditRecipe);
router.get("/delete/:id", requireAuth, deleteRecipe);
router.post("/comment/:id", requireAuth, postComment);

module.exports = router;
