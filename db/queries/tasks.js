import db from "#db/client";

export const createTask = async ({title, done, userId}) => {
  try {
    // query insert into tasks
    const sql=`
    INSERT INTO tasks (title, done, user_id)
    VALUES ($1,$2,$3)
    RETURNING *
    `;

    // query the database
    const {rows: [newlyCreatedTask]} = await db.query(sql, [title, done, userId]);
    
    // return newlyCreatedTask
    return newlyCreatedTask;

  } catch (err) {
    console.error("ERROR CREATING TASK: ", err);
  }
}

export const getTasksByUserId = async (userId) => {
  try {
    // query insert into tasks
    const sql=`
    SELECT *
    FROM tasks
    WHERE user_id = $1
    `;

    // query the database
    const {rows: tasks} = await db.query(sql, [userId]);
    
    // return newlyCreatedTask
    return tasks;

  } catch (err) {
    console.error("ERROR RETREIVING TASKS: ", err);
  }
}