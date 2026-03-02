import { createTask, getTasksByUserId } from "#db/queries/tasks";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";
import express from "express"
const router = express.Router();
export default router;

router.use(requireUser)

// sends 400 if request body does not include title and done
router.post("/", 
  requireBody(["title", "done"]),
  async (req,res)=>{
    const {title, done} = req.body;
    // console.log(req.user.id, "<<~~~~~~~~~");
    const newTask = await createTask({title, done, userId: req.user.id});
    res.status(201).send(newTask);
});

router.get("/", async (req,res)=>{
  const tasks = await getTasksByUserId(req.user.id);
  res.send(tasks);
});