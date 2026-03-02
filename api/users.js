import express from "express"
const router = express.Router();
export default router;

import { createUser, getUserByUsernameAndPassword } from "#db/queries/users";
import { createToken } from "#utils/jwt";
import requireBody from "#middleware/requireBody";

router.post("/register", 
  async (req,res)=>{
    const {username,password} = req.body;
    console.log(username,password);
    
    const newUser = await createUser(username,password);
    const token = createToken({id: newUser.id});

    res.status(201).send(token);
});

router.post("/login", 
  requireBody(["username", "password"]),
  async (req,res)=>{
    const {username,password} = req.body;
    const user = await getUserByUsernameAndPassword(username,password); // find user
    if(!user) return res.status(401).send("Invalid username or password."); // validate user
    const token = createToken({id: user.id});
    console.log(token, "<~~~~~~~");

    res.status(200).send(token);
});