const db = require('../db/index');
const { usersTable} = require('../model/schema');
const {eq} = require('drizzle-orm');
async function getUserByEmail(email){
     const [exitingUser] = await db
    .select({
        id:usersTable.id,
        salt:usersTable.salt,
        password:usersTable.password,
        email:usersTable.email
    })
    .from(usersTable)
    .where(eq(usersTable.email,email));

    if(exitingUser){
       return {exists:true,message:"User already exists", user: exitingUser};
    }
    return {exists:false};
}
module.exports = {getUserByEmail}