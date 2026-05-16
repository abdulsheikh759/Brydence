import passport from "passport"
import { Strategy as GoogleStrategy, VerifyCallback } from "passport-google-oauth20"
import { Strategy as GitHubStrategy } from "passport-github2"
import { prisma } from "./prisma.js"

// Google
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: "/auth/google/callback",
    },
    async (_accessToken: string, _refreshToken: string, profile: any, done: VerifyCallback) => {
      const user = await prisma.user.upsert({
        where: { email: profile.emails?.[0].value! },
        update: {},
        create: {
          email: profile.emails?.[0].value!,
          name: profile.displayName,
          image: profile.photos?.[0].value,
          provider: "google",
          providerId: profile.id,
        },
      })

      done(null, user)
    }
  )
)

// GitHub
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
      callbackURL: "/auth/github/callback",
    },
    async (_accessToken: string, _refreshToken: string, profile: any, done: any) => {
      const user = await prisma.user.upsert({
        where: { email: profile.emails?.[0].value! },
        update: {},
        create: {
          email: profile.emails?.[0].value!,
          name: profile.displayName,
          image: profile.photos?.[0].value,
          provider: "github",
          providerId: profile.id,
        },
      })

      done(null, user)
    }
  )
)

export default passport