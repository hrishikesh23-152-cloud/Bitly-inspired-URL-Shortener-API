const { integer, pgTable, varchar,timestamp,text,uuid } = require("drizzle-orm/pg-core");
 const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  firstName: varchar({ length: 255 }).notNull(),
  LastName: varchar({ length: 255 }),
  email: varchar({ length: 55 }).notNull().unique(),
  password:text().notNull(),
  salt:text().notNull(),
  createdAt:timestamp().defaultNow().notNull(),
  updatedAt:timestamp().$onUpdate(()=> new Date())
});

 const urlsTable = pgTable("urls",{
    id:uuid().primaryKey().defaultRandom(),
    code:varchar({length:10}).notNull().unique(),
    url:text().notNull(),
    user_Id:uuid().notNull().references(()=>usersTable.id),
    createdAt:timestamp().defaultNow().notNull(),
    updatedAt:timestamp().$onUpdate(()=> new Date())
 });
module.exports = {
    usersTable,
    urlsTable
}