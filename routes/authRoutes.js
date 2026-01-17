const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController');
const { Auth } = require('../middlewares/authMiddleware');
const { roleMiddleware } = require('../middlewares/roleMiddleware');

router.post("/register", authController.Register);
router.post("/login", authController.Login);

router.get("/dashboard", Auth, authController.Dashboard);

router.get("/admin", Auth, roleMiddleware(("admin")), authController.admin);

module.exports = router;
