import { createTask, deleteTask, getTaskById, getTasksByUserId, updateTask } from "#db/queries/tasks";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";
import express from "express"
const router = express.Router();
export default router;

router.use(requireUser)

router.post("/", 
  requireBody(["title", "done"]), // sends 400 if request body does not include title and done
  async (req,res)=>{
    const {title, done} = req.body;
    const newTask = await createTask({title, done, userId: req.user.id});
    res.status(201).send(newTask);
  }
);
  
  // sends array of all tasks owned by the logged-in user
  router.get("/", async (req,res)=>{
    const tasks = await getTasksByUserId(req.user.id);
    res.send(tasks);
  }
);

  
// take task id as param to find the specific task
router.param("id", async (req,res,next,taskId)=>{
  const task = await getTaskById(taskId);
  if (req.user.id !== task.user_id) 
    return res.status(403).send("Not authorized.");// sends 403 Forbidden if user does not own this task
  req.task = task
  next();
  }
);
  
// updates the specific task owned by the logged-in user
router.put("/:id", 
  requireBody(["title", "done"]),
  async (req,res)=>{
    const {title,done} = req.body;
    const updatedTask = await updateTask({title, done, taskId: req.task.id});
    res.status(200).send(updatedTask);
  }
);
  // sends 400 if request body does not include title and done
    
router.delete("/:id", async (req,res)=>{
  const task = await deleteTask(req.task.id);
  res.sendStatus(204);
});