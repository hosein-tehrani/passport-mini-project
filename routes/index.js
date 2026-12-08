const { hashSync } = require("bcrypt");
const { userModel } = require("../model/user.model");
const { redirectIfAuth, checkAuthenticated } = require("../middleware");

const router = require("express").Router();
const initRoutes = (passport) => {
  router.get("/", (req, res) => {
    res.render("index", { title: "home" });
  });
  router.get("/login", redirectIfAuth, (req, res) => {
    res.render("login", { title: "login" });
  });
  router.get("/register", redirectIfAuth, (req, res) => {
    res.render("register", { title: "register" });
  });
  router.get("/profile", checkAuthenticated, (req, res) => {
    const user = req.user;
    res.render("profile", {
      title: "profile",
      user,
    });
  });
  router.get("/logout", checkAuthenticated, (req, res) => {
    req.logOut({ keepSessionInfo: false }, (err) => {
      if (err) console.log(err);
    });
    res.redirect("/login");
  });
  router.post("/register", redirectIfAuth, async (req, res, next) => {
    try {
      const { fullname: fullName, username, password } = req.body;
      const referrer = req?.header("referrer") ?? req?.headers?.referrer;
      const hashed = hashSync(password, 10);
      const isUser = await userModel.findOne({ username });
      if (isUser) {
        req.flash("error", "user already exists");
        res.redirect(referrer ?? "/register");
      }
      await userModel.create({
        fullName,
        username,
        password: hashed,
      });
      res.redirect("/login");
    } catch (error) {
      next(error);
    }
  });
  router.post(
    "/login",
    redirectIfAuth,
    passport.authenticate("local", {
      successRedirect: "/profile",
      failureRedirect: "/login",
      failureFlash: true,
    }),
    (req, res) => {
      res.redirect("/profile");
    },
  );
  return router;
};

module.exports = initRoutes;
