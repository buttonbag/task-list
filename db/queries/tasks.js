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

export const getTaskById = async (taskId) => {
  try {
    // query insert into tasks
    const sql=`
    SELECT *
    FROM tasks
    WHERE id = $1
    `;
    
    // query the database
    const {rows: [task]} = await db.query(sql, [taskId]);
    
    // return task
    return task;
    
  } catch (err) {
    console.error("ERROR RETREIVING TASKS: ", err);
  }
}

export const updateTask = async ({title, done, taskId}) => {
  try {
    // query insert into tasks
    const sql=`
    UPDATE tasks
    SET title=$1, done=$2
    WHERE id = $3
    RETURNING *
    `;

    // query the database
    const {rows: [updatedTask]} = await db.query(sql, [title, done, taskId]);
    
    // return updatedTask
    return updatedTask;

  } catch (err) {
    console.error("ERROR UPDATING TASK: ", err);
  }
}

export const deleteTask = async (taskId) => {
  try {
    // query insert into tasks
    const sql=`
    DELETE 
    FROM tasks
    WHERE id = $1
    `;

    // query the database
    await db.query(sql, [taskId]);

  } catch (err) {
    console.error("ERROR DELETING TASK: ", err);
  }
}