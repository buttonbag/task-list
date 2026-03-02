import db from "#db/client";
import bcrypt from "bcrypt";

export const createUser = async(username, password) =>{
  try {
    // query insert into users
    const sql=`
    INSERT INTO users (username, password) 
    VALUES ($1, $2)
    RETURNING *
    `;

    // bcrypt hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // query the database
    const {rows: [newlyCreatedUser]} = await db.query(sql, [username, hashedPassword]);
    
    // return newlyCreatedUser
    return newlyCreatedUser;
    
  } catch (err) {
    console.error("ERROR CREATING USER: ", err);
    
  }

}

export const getUserByUsernameAndPassword = async(username, password) =>{
try {
  // query insert into users
  const sql=`
  SELECT * 
  FROM users
  WHERE username = $1
  `;
  
  // query the database
  const {rows: [user]} = await db.query(sql, [username]);
  if(!user) return null;
  
  // validate user
  const isValid = await bcrypt.compare(password, user.password);
  if(!isValid) return null;
  
  // return user
  return user;
  
  } catch (err) {
    console.error("ERROR FINDING USER: ", err);
  }

}

export const getUserById = async (id) => {
  const sql = `
  SELECT *
  FROM users
  WHERE id = $1
  `;

  const {rows: [user]} = await db.query(sql, [id]);
  return user;
}