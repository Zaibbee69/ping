const { Router } = require("express")
const authRouter = Router()
const { getSignUp } = require("../controllers/authController")

authRouter.get("/signup", getSignUp)

module.exports = authRouter