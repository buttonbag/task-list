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