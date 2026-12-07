const express = require('express');
var expressLayouts = require('express-ejs-layouts');
const { default: mongoose } = require('mongoose');
const { notFoundError, errorHandler } = require('./error-handling');
const app = express();
mongoose.connect("mongodb://localhost:27017/passport", {}).then(() => {
  console.log("connected to mongodb");
});

// Setup application
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
// set up view engine and layout
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('layout', './layout/main.ejs');
//Routers
app.use(notFoundError);
app.use(errorHandler);
const PORT = process.env.PORT || 3100;
// Set up express server
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});


