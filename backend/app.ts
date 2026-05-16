import express, { type Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session"
import passport from "./src/config/passport.js";
import authRoutes from "./src/routes/auth.routes.js"



dotenv.config();

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
)
app.use(passport.initialize())
app.use(passport.session())

app.use("/auth", authRoutes)

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

export default app;