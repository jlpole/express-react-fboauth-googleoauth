import "dotenv/config";  
import express from "express";
import myLogger from '../Controllers/Middleware/Example.js';
import passport from "passport";
const app = express.Router();


app.use(myLogger);


app.get("/", (req, res) => {  
  res.send("Hello from Express ES Modules");
});

app.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);







export default app;