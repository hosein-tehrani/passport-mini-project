const express = require("express");
const flash = require("express-flash");
const session = require("express-session");
var expressLayouts = require("express-ejs-layouts");
const allRoutes = require("./routes/index");
const { default: mongoose } = require("mongoose");
const { notFoundError, errorHandler } = require("./error-handling");
const { passportInit } = require("./passport.config");
const passport = require("passport");
const app = express();
mongoose.connect("mongodb://localhost:27017/passport", {}).then(() => {
  console.log("connected to mongodb");
});

// Setup application
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(flash());
// set up view engine and layout
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "./layout/main.ejs");
//setup session
app.use(
  session({
    secret: "some key",
    resave: false,
    saveUninitialized: false,
  }),
);
//setup passport
passportInit(passport)
app.use(passport.initialize());
app.use(passport.session());
//Routers
app.use(allRoutes(passport));
app.use(notFoundError);
app.use(errorHandler);
const PORT = process.env.PORT || 3100;
// Set up express server
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
