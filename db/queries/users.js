import db from "#db/client";

export const createUser = async({username, password}) =>{
  try {
    // query insert into users
    const sql=`
    INSERT INTO users (username, password) 
    VALUES ($1, $2)
    RETURNING *
    `;
    // query the database
    const {rows: [newlyCreatedUser]} = await db.query(sql, [username, password]);
    
    // return newlyCreatedUser
    return newlyCreatedUser;
  } catch (err) {
    console.error("ERROR CREATING USER: ", err);
    
  }

}