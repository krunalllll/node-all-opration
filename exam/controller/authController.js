const userModel = require("../model/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { SECRET_KEY } = require("../middleware/authMiddleware");

const getRegister = (req, res) => {
    res.render("register", { error: null });
};

const postRegister = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        const existingUser = await userModel.findOne({ username });
        if (existingUser) {
            return res.render("register", { error: "Username already exists!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new userModel({
            username,
            password: hashedPassword,
            role: role || "user"
        });

        await newUser.save();
        res.redirect("/login");
    } catch (err) {
        console.log(err);
        res.render("register", { error: "Error registering user" });
    }
};

const getLogin = (req, res) => {
    res.render("login", { error: null });
};

const postLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await userModel.findOne({ username });
        if (!user) {
            return res.render("login", { error: "Invalid username or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render("login", { error: "Invalid username or password" });
        }

        const payload = {
            id: user._id,
            username: user.username,
            role: user.role
        };
        const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1d" });

        res.cookie("token", token, { httpOnly: true });
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.render("login", { error: "An error occurred during login" });
    }
};

const logout = (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
};

module.exports = {
    getRegister,
    postRegister,
    getLogin,
    postLogin,
    logout
};
