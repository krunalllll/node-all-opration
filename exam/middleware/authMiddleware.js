const jwt = require("jsonwebtoken");
const SECRET_KEY = "recipe-exam-secret";

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        req.user = null;
        res.locals.user = null;
        return next();
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        res.locals.user = decoded;
        next();
    } catch (err) {
        req.user = null;
        res.locals.user = null;
        res.clearCookie("token");
        next();
    }
};

const requireAuth = (req, res, next) => {
    if (!req.user) {
        return res.redirect("/login");
    }
    next();
};

const requireRole = (role) => {
    return (req, res, next) => {
        if (!req.user || req.user.role !== role) {
            return res.status(403).send("Access Denied");
        }
        next();
    };
};

module.exports = {
    verifyToken,
    requireAuth,
    requireRole,
    SECRET_KEY
};
