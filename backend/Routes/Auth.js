
import express from "express";
import passport from "passport";

const router = express.Router();

router.get("/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// ── Step 2: Google calls this URL after login ──────────────
// failureRedirect → where to go if login fails
router.get(
  "/google/callback", 
  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/login`,
  }),
  (req, res) => {
    // req.user is now available (set by passport)
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  } 
);


router.get("/facebook",
  passport.authenticate("facebook", { 
    scope: ["public_profile", "email"] 
  })
);

router.get("/facebook/callback",
  passport.authenticate("facebook",{
    failureRedirect: `${process.env.CLIENT_URL}/login`,   
  }), (req,res)=> {

    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  }
);
// ── Get current logged-in user ─────────────────────────────
// req.isAuthenticated() → passport method, returns true/false
router.get("/user", (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({ user: req.user });
  }
  res.json({ user: null });
});

// ── Logout ─────────────────────────────────────────────────
// req.logout() → passport method that clears the session
router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ error: "Logout failed" });
    res.json({ message: "Logged out" });
  });
});


export default router;