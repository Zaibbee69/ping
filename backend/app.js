require('dotenv').config();
const path = require("node:path");
const express = require('express');
const passport = require("passport")


// Routers
const authRouter = require("./routes/authRoutes")

// Middleware
const globalErrorHandler = require("./middlewares/globalErrorHandler")

// App Setup
const app = express();
const PORT = process.env.PORT;

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(passport.initialize())
require("./middlewares/passportMiddleware")(passport)


// Routes
app.use("/auth", authRouter)

app.use(globalErrorHandler)


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
