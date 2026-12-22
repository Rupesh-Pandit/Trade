const {Signup, Login} = require("../Controllers/AuthController");
const {Logout} = require("../Controllers/Logout");
const { verifyUser} = require("../Middleware/AuthMiddleware");
const {VerifyLogin} = require("../Controllers/VerifyLogin");

const router = require("express").Router();

router.post("/signup", Signup);
router.post("/login", Login);

router.get("/verify", verifyUser, VerifyLogin);
router.post("/logout",Logout );

module.exports = router;
