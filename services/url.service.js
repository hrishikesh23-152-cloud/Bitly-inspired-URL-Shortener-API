
//  const [urls] = await db.insert(urlsTable)
//     .values({
//         code,
//         url,
//         user_Id:req.user.id
//     })
//     .returning({
//         id:urlsTable.id,
//         code:urlsTable.code,
//         url:urlsTable.url
//     })
const db = require('../db/index');
const {urlsTable} = require('../model/schema');

async function createShortUrl({code,url,userId}){
     const [urls] = await db.insert(urlsTable)
    .values({
        code,
        url,
        user_Id:userId
    })
    .returning({
        id:urlsTable.id,
        code:urlsTable.code,
        url:urlsTable.url
    })
    return urls;
}
module.exports = {createShortUrl}