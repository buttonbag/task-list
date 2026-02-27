import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  // create 1 user with 3 tasks
  
  const user1 = await createUser({username: "user1", password: "1234"});
  for (let i = 1; i <= 3; i++) {
    await createTask({title:`write code ${i}`, done: false, userId: user1.id});
  }
}
