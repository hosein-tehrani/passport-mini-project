function checkAuthenticated(req, res, next) {
  console.log("checkAuthenticated", req.isAuthenticated());
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
}
function redirectIfAuth(req, res, next) {
  console.log("redirectIfAuth", req.isAuthenticated());
  if (req.isAuthenticated()) return res.redirect("/profile");
  return next();
}
module.exports = {
  checkAuthenticated,
  redirectIfAuth,
};
