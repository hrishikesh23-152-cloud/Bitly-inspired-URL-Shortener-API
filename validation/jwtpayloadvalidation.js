const {z} = require('zod');

const jwtPayloadSchema = z.object({
    id:z.string(),
    email:z.string().email("Invalid email format")
})
module.exports = {jwtPayloadSchema}