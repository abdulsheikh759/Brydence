import express from "express"
import passport from "passport"

const router = express.Router()

// Google login
router.get("/google", passport.authenticate("google", {
  scope: ["profile", "email"],
}))

router.get(
  "/google/callback",
  passport.authenticate("google", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
)

// GitHub login
router.get("/github", passport.authenticate("github", {
  scope: ["user:email"],
}))

router.get(
  "/github/callback",
  passport.authenticate("github", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
)

export default router