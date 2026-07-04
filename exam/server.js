const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const db = require("./config/db");
const { verifyToken } = require("./middleware/authMiddleware");

const authRoutes = require("./routes/authRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(verifyToken);

app.use("/", authRoutes);
app.use("/recipes", recipeRoutes);

app.get("/", (req, res) => {
    res.redirect("/recipes");
});

app.listen(8080, () => {
    console.log("Server running on port 8080");
});
