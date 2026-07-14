import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import {Strategy as FacebookStrategy} from "passport-facebook"
import { pool } from "./db.js";

export const configurePassport = () => {

  // ── STEP 1: GoogleStrategy ─────────────────────────────
  // Nahitabo ni pagka-redirect sa Google ug naka-login na
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/auth/google/callback",
      },

      // Gi-call ni passport after ma-authenticate sa Google
      // accessToken  → temporary key para sa Google APIs
      // refreshToken → para ma-renew ang accessToken
      // profile      → user data gikan sa Google
      // done         → callback nga gi-provide sa passport
      async (accessToken, refreshToken, profile, done) => {
        try {

          // ── STEP 2: Check kung naa na sa database ──────
          const [rows] = await pool.query(
            "SELECT * FROM users WHERE google_id = ?",
            [profile.id]
          );
          //  pool.query → nag-query sa MySQL
          //  [rows]     → destructure — array sa results
          //  WHERE google_id = ? → para dili duplicate

          if (rows.length > 0) {
            // ── STEP 3A: Existing user ─────────────────
            // Naa na sa database — return existing user
            return done(null, rows[0]);
            //           ↑       ↑
            //         no error  existing user → sa session
          } else {
            // ── STEP 3B: Bag-ong user ──────────────────
            // Wala pa sa database — i-insert
            const [result] = await pool.query(
              `INSERT INTO users 
               (google_id, name, email, photo) 
               VALUES (?, ?, ?, ?)`,
              [
                profile.id,                    // Google ID
                profile.displayName,           // Full name
                profile.emails[0].value,       // Primary email
                profile.photos[0].value,       // Profile photo
              ]
            );
            // result.insertId → ang auto_increment ID
            // sa bag-ong inserted row

            return done(null, {
              id: result.insertId, // ← DB id (dili Google id)
              google_id: profile.id,
              name: profile.displayName,
              email: profile.emails[0].value,
              photo: profile.photos[0].value,
            });
          }
        } catch (err) {
          // ── STEP 3C: Database error ────────────────────
          return done(err, false);
          //            ↑     ↑
          //          error  no user
        }
      }
    )
  );



   passport.use(new FacebookStrategy({  
    clientID: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: "http://localhost:5000/auth/facebook/callback",
    profileFields: ["id", "displayName", "emails", "photos"],
  },async (accessToken, refreshToken, profile, done) => {
  try {
    // ── Safe access — null check ──────────────────────
    const email = profile.emails?.[0]?.value || null;
    const photo = profile.photos?.[0]?.value || null;
    const name = profile.displayName || "Facebook User";

    const [rows] = await pool.query(
      "SELECT * FROM users WHERE facebook_id = ?",
      [profile.id]
    );

    if (rows.length > 0) {
      return done(null, rows[0]);
    } else {
      const [result] = await pool.query(
        `INSERT INTO users (facebook_id, name, email, photo) VALUES (?, ?, ?, ?)`,
        [profile.id, name, email, photo]  // ← safe values
      );
      return done(null, {
        id: result.insertId,
        facebook_id: profile.id,
        name,
        email,
        photo,
      });
    }
  } catch (err) {
    return done(err, false);
  }
}
    )
  );
    
  









  // ── STEP 4: serializeUser ──────────────────────────────
  // Nahitabo ni pagkahuman sa GoogleStrategy
  // Unsa ang I-SAVE sa session?
  passport.serializeUser((user, done) => {
    done(null, user.id);
    //           ↑
    //    DB id lang ang i-save sa session
    //    (dili entire object — mas efficient)
    //    Result: req.session.passport.user = 1
  });

  // ── STEP 5: deserializeUser ────────────────────────────
  // Nahitabo ni sa MATAG REQUEST after login
  // Gi-convert ang session ID → actual user object
  passport.deserializeUser(async (id, done) => {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM users WHERE id = ?",
        [id]
        //  ↑ ang id gikan sa serializeUser (user.id)
      );
      done(null, rows[0]);
      //           ↑
      //    gi-set ni as req.user sa matag request ✅
    } catch (err) {
      done(err, false);
    }
  });
};